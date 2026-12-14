/** Типы и localStorage-хранилище черновиков. Черновик привязан к задаче. */

export type DraftTool = 'pen' | 'eraser'

export type DraftPoint = {
  /** Нормализованная координата 0..1 по ширине холста. */
  x: number
  /** Нормализованная координата 0..1 по высоте холста. */
  y: number
}

export type DraftStroke = {
  tool: DraftTool
  color: string
  width: number
  points: DraftPoint[]
}

type DraftDocument = {
  version: 1
  updatedAt: number
  strokes: DraftStroke[]
}

export const DRAFT_STORAGE_PREFIX = 'ege:draft:v1:'
const COLOR_PATTERN = /^#[0-9a-f]{6}$/i
const MAX_POINTS_PER_STROKE = 5000
const MAX_STROKES = 600

export function draftStorageKey(taskKey: string): string {
  return `${DRAFT_STORAGE_PREFIX}${taskKey}`
}

function getStorage(): Storage | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

function clampPoint(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value)) return null
  return Math.min(1, Math.max(0, value))
}

/** Приводит произвольные данные из хранилища к безопасному списку штрихов. */
export function normalizeDraft(raw: unknown): DraftStroke[] {
  if (!raw || typeof raw !== 'object') return []
  const strokes = (raw as { strokes?: unknown }).strokes
  if (!Array.isArray(strokes)) return []

  const result: DraftStroke[] = []

  for (const rawStroke of strokes.slice(0, MAX_STROKES)) {
    if (!rawStroke || typeof rawStroke !== 'object') continue
    const stroke = rawStroke as Record<string, unknown>
    const tool = stroke.tool === 'eraser' ? 'eraser' : 'pen'
    const color =
      typeof stroke.color === 'string' && COLOR_PATTERN.test(stroke.color)
        ? stroke.color
        : '#eaf1ff'
    const width =
      typeof stroke.width === 'number' && Number.isFinite(stroke.width)
        ? Math.min(40, Math.max(1, stroke.width))
        : 3
    if (!Array.isArray(stroke.points)) continue

    const points: DraftPoint[] = []
    for (const rawPoint of stroke.points.slice(0, MAX_POINTS_PER_STROKE)) {
      if (!rawPoint || typeof rawPoint !== 'object') continue
      const point = rawPoint as Record<string, unknown>
      const x = clampPoint(point.x)
      const y = clampPoint(point.y)
      if (x === null || y === null) continue
      points.push({ x, y })
    }

    if (points.length === 0) continue
    result.push({ tool, color, width, points })
  }

  return result
}

export function loadDraft(taskKey: string): DraftStroke[] {
  const storage = getStorage()
  if (!storage) return []

  try {
    const raw = storage.getItem(draftStorageKey(taskKey))
    if (!raw) return []
    return normalizeDraft(JSON.parse(raw))
  } catch {
    return []
  }
}

export function saveDraft(taskKey: string, strokes: DraftStroke[]): boolean {
  const storage = getStorage()
  if (!storage) return false

  const document: DraftDocument = {
    version: 1,
    updatedAt: Date.now(),
    strokes,
  }

  try {
    storage.setItem(draftStorageKey(taskKey), JSON.stringify(document))
    return true
  } catch {
    return false
  }
}

export function clearDraft(taskKey: string): void {
  const storage = getStorage()
  if (!storage) return
  try {
    storage.removeItem(draftStorageKey(taskKey))
  } catch {
    // Хранилище недоступно — очищать нечего.
  }
}

export function hasDraft(strokes: DraftStroke[]): boolean {
  return strokes.some((stroke) => stroke.points.length > 0)
}
