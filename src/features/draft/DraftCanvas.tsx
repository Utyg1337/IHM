import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  Check,
  Eraser,
  Pencil,
  Redo2,
  RotateCcw,
  Trash2,
  Undo2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import {
  clearDraft,
  hasDraft,
  loadDraft,
  saveDraft,
  type DraftPoint,
  type DraftStroke,
  type DraftTool,
} from './draft-storage'

const COLORS = [
  { value: '#eaf1ff', label: 'Белый' },
  { value: '#4fd8ff', label: 'Голубой' },
  { value: '#b18cff', label: 'Фиолетовый' },
  { value: '#4ade80', label: 'Зелёный' },
  { value: '#fbbf24', label: 'Жёлтый' },
  { value: '#fb7185', label: 'Розовый' },
]

type HistoryState = {
  strokes: DraftStroke[]
  redo: DraftStroke[]
}

type SaveState = 'idle' | 'saved' | 'error'

function drawStroke(
  context: CanvasRenderingContext2D,
  stroke: DraftStroke,
  width: number,
  height: number,
) {
  const points = stroke.points
  if (points.length === 0) return

  const lineWidth = stroke.tool === 'eraser' ? stroke.width * 3.5 : stroke.width

  context.save()
  context.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over'
  context.strokeStyle = stroke.color
  context.fillStyle = stroke.color
  context.lineWidth = lineWidth
  context.lineCap = 'round'
  context.lineJoin = 'round'

  if (points.length === 1) {
    const point = points[0]
    context.beginPath()
    context.arc(point.x * width, point.y * height, lineWidth / 2, 0, Math.PI * 2)
    context.fill()
    context.restore()
    return
  }

  context.beginPath()
  context.moveTo(points[0].x * width, points[0].y * height)

  for (let index = 1; index < points.length - 1; index += 1) {
    const current = points[index]
    const next = points[index + 1]
    const midX = ((current.x + next.x) / 2) * width
    const midY = ((current.y + next.y) / 2) * height
    context.quadraticCurveTo(current.x * width, current.y * height, midX, midY)
  }

  const last = points[points.length - 1]
  context.lineTo(last.x * width, last.y * height)
  context.stroke()
  context.restore()
}

function drawSegment(
  context: CanvasRenderingContext2D,
  stroke: DraftStroke,
  width: number,
  height: number,
) {
  const points = stroke.points
  if (points.length === 0) return
  const last = points[points.length - 1]

  context.save()
  context.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over'
  context.strokeStyle = stroke.color
  context.fillStyle = stroke.color
  const lineWidth = stroke.tool === 'eraser' ? stroke.width * 3.5 : stroke.width
  context.lineWidth = lineWidth
  context.lineCap = 'round'
  context.lineJoin = 'round'
  context.beginPath()

  if (points.length === 1) {
    context.arc(last.x * width, last.y * height, lineWidth / 2, 0, Math.PI * 2)
    context.fill()
  } else {
    const previous = points[points.length - 2]
    context.moveTo(previous.x * width, previous.y * height)
    context.lineTo(last.x * width, last.y * height)
    context.stroke()
  }

  context.restore()
}

/** Обёртка с ключом задачи: при смене задания редактор монтируется заново. */
export function DraftCanvas({ taskKey }: { taskKey: string }) {
  return <DraftCanvasEditor key={taskKey} taskKey={taskKey} />
}

function DraftCanvasEditor({ taskKey }: { taskKey: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const activeStrokeRef = useRef<DraftStroke | null>(null)
  const strokesRef = useRef<DraftStroke[]>([])
  const [history, setHistory] = useState<HistoryState>(() => ({
    strokes: loadDraft(taskKey),
    redo: [],
  }))
  const [tool, setTool] = useState<DraftTool>('pen')
  const [color, setColor] = useState(COLORS[0].value)
  const [width, setWidth] = useState(4)
  const [saveState, setSaveState] = useState<SaveState>('idle')

  const redraw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const ratio = window.devicePixelRatio || 1
    const widthPx = canvas.clientWidth
    const heightPx = canvas.clientHeight

    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    context.clearRect(0, 0, widthPx, heightPx)

    for (const stroke of strokesRef.current) {
      drawStroke(context, stroke, widthPx, heightPx)
    }
  }, [])

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ratio = window.devicePixelRatio || 1
    const widthPx = Math.max(1, canvas.clientWidth)
    const heightPx = Math.max(1, canvas.clientHeight)
    const nextWidth = Math.round(widthPx * ratio)
    const nextHeight = Math.round(heightPx * ratio)

    if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
      canvas.width = nextWidth
      canvas.height = nextHeight
    }
    redraw()
  }, [redraw])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    resizeCanvas()
    const observer = new ResizeObserver(resizeCanvas)
    observer.observe(canvas)
    window.addEventListener('resize', resizeCanvas)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [resizeCanvas])

  // Перерисовываем холст при каждом изменении истории штрихов.
  useEffect(() => {
    strokesRef.current = history.strokes
    window.requestAnimationFrame(redraw)
  }, [history, redraw])

  const persist = useCallback(
    (strokes: DraftStroke[]) => {
      setSaveState(saveDraft(taskKey, strokes) ? 'saved' : 'error')
    },
    [taskKey],
  )

  const applyHistory = useCallback((next: HistoryState) => {
    setHistory(next)
  }, [])

  const pointFromEvent = (event: ReactPointerEvent<HTMLCanvasElement>): DraftPoint | null => {
    const canvas = canvasRef.current
    if (!canvas) return null
    const rect = canvas.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) return null
    return {
      x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
    }
  }

  const handlePointerDown = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const point = pointFromEvent(event)
    if (!point) return

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    const stroke: DraftStroke = {
      tool,
      color,
      width,
      points: [point],
    }
    activeStrokeRef.current = stroke

    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (canvas && context) {
      const ratio = window.devicePixelRatio || 1
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      drawSegment(context, stroke, canvas.clientWidth, canvas.clientHeight)
    }
  }

  const handlePointerMove = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const stroke = activeStrokeRef.current
    if (!stroke) return
    const point = pointFromEvent(event)
    if (!point) return

    const last = stroke.points[stroke.points.length - 1]
    if (Math.hypot(point.x - last.x, point.y - last.y) < 0.0015) return

    event.preventDefault()
    stroke.points.push(point)

    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (canvas && context) {
      const ratio = window.devicePixelRatio || 1
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      drawSegment(context, stroke, canvas.clientWidth, canvas.clientHeight)
    }
  }

  const finishStroke = (event: ReactPointerEvent<HTMLCanvasElement>) => {
    const stroke = activeStrokeRef.current
    if (!stroke) return
    activeStrokeRef.current = null
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }

    const next = { strokes: [...history.strokes, stroke], redo: [] }
    applyHistory(next)
    persist(next.strokes)
  }

  const handleUndo = useCallback(() => {
    if (history.strokes.length === 0) return
    const last = history.strokes[history.strokes.length - 1]
    const next = {
      strokes: history.strokes.slice(0, -1),
      redo: [last, ...history.redo],
    }
    applyHistory(next)
    persist(next.strokes)
  }, [applyHistory, history.redo, history.strokes, persist])

  const handleRedo = useCallback(() => {
    if (history.redo.length === 0) return
    const [first, ...rest] = history.redo
    const next = { strokes: [...history.strokes, first], redo: rest }
    applyHistory(next)
    persist(next.strokes)
  }, [applyHistory, history.redo, history.strokes, persist])

  const handleClear = () => {
    if (!hasDraft(history.strokes)) return
    if (!window.confirm('Очистить черновик этой задачи? Действие нельзя отменить.')) return

    clearDraft(taskKey)
    applyHistory({ strokes: [], redo: [] })
    setSaveState('saved')
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return
      const target = event.target as HTMLElement | null
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return

      if (event.key.toLowerCase() === 'z' && !event.shiftKey) {
        event.preventDefault()
        handleUndo()
      } else if (
        (event.key.toLowerCase() === 'z' && event.shiftKey) ||
        event.key.toLowerCase() === 'y'
      ) {
        event.preventDefault()
        handleRedo()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleRedo, handleUndo])

  const isEmpty = !hasDraft(history.strokes)

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.035] p-1">
          <button
            type="button"
            onClick={() => setTool('pen')}
            aria-pressed={tool === 'pen'}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
              tool === 'pen'
                ? 'bg-primary/20 text-primary'
                : 'text-muted-foreground hover:bg-white/[0.06] hover:text-foreground',
            )}
          >
            <Pencil className="size-3.5" aria-hidden="true" />
            Перо
          </button>
          <button
            type="button"
            onClick={() => setTool('eraser')}
            aria-pressed={tool === 'eraser'}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors',
              tool === 'eraser'
                ? 'bg-primary/20 text-primary'
                : 'text-muted-foreground hover:bg-white/[0.06] hover:text-foreground',
            )}
          >
            <Eraser className="size-3.5" aria-hidden="true" />
            Ластик
          </button>
        </div>

        <div className="flex items-center gap-1.5" role="group" aria-label="Цвет пера">
          {COLORS.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => {
                setColor(item.value)
                setTool('pen')
              }}
              aria-label={item.label}
              aria-pressed={color === item.value && tool === 'pen'}
              className={cn(
                'size-6 rounded-full border transition-transform hover:scale-110',
                color === item.value && tool === 'pen'
                  ? 'border-white/80 ring-2 ring-white/20'
                  : 'border-white/20',
              )}
              style={{ backgroundColor: item.value }}
            />
          ))}
        </div>

        <div className="ml-auto flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9"
            aria-label="Отменить последнее действие"
            title="Отменить (Ctrl+Z)"
            disabled={history.strokes.length === 0}
            onClick={handleUndo}
          >
            <Undo2 aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9"
            aria-label="Вернуть отменённое действие"
            title="Вернуть (Ctrl+Shift+Z)"
            disabled={history.redo.length === 0}
            onClick={handleRedo}
          >
            <Redo2 aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-9"
            aria-label="Очистить черновик"
            title="Очистить черновик"
            disabled={isEmpty}
            onClick={handleClear}
          >
            <Trash2 aria-hidden="true" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <label className="text-muted-foreground flex flex-1 items-center gap-2 text-xs">
          <span className="shrink-0">Толщина</span>
          <input
            type="range"
            min={1}
            max={16}
            step={1}
            value={width}
            onChange={(event) => setWidth(Number(event.target.value))}
            className="accent-primary h-1.5 w-full cursor-pointer"
            aria-label="Толщина линии"
          />
          <span className="w-5 shrink-0 text-right tabular-nums">{width}</span>
        </label>
        <span
          className={cn(
            'flex items-center gap-1 text-xs',
            saveState === 'error' ? 'text-red-300' : 'text-muted-foreground',
          )}
          aria-live="polite"
        >
          {saveState === 'saved' ? <Check className="size-3.5" aria-hidden="true" /> : null}
          {saveState === 'saved'
            ? 'Сохранено'
            : saveState === 'error'
              ? 'Не сохранилось'
              : 'Автосохранение'}
        </span>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[linear-gradient(180deg,#0b142b,#080f20)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,170,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,170,255,0.07) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(124,156,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(124,156,255,0.14) 1px, transparent 1px)',
            backgroundSize: '140px 140px',
          }}
          aria-hidden="true"
        />
        {isEmpty ? (
          <div className="text-muted-foreground pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 text-center text-xs">
            <RotateCcw className="size-6 opacity-40" aria-hidden="true" />
            <p className="font-medium">Рисуйте мышью или пальцем</p>
            <p className="opacity-70">Записи сохранятся автоматически</p>
          </div>
        ) : null}
        <canvas
          ref={canvasRef}
          className="draft-canvas absolute inset-0 h-full w-full"
          aria-label="Интерактивный черновик"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
        />
      </div>

      <p className="text-muted-foreground text-[11px] leading-relaxed">
        Черновик отдельный для каждой задачи. Ctrl+Z — отменить, Ctrl+Shift+Z — вернуть.
      </p>
    </div>
  )
}
