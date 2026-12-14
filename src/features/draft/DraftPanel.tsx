import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Pencil, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { DraftCanvas } from './DraftCanvas'

type DraftPanelProps = {
  /** Стабильный ключ задачи: slug задания. */
  taskKey: string
  title: string
  description?: string
  buttonLabel?: string
  variant?: 'default' | 'outline' | 'secondary' | 'ghost'
  className?: string
}

/**
 * Кнопка «Черновик» + выдвижная панель.
 * На компьютере — справа, на телефоне — полноэкранное модальное окно.
 */
export function DraftPanel({
  taskKey,
  title,
  description,
  buttonLabel = 'Черновик',
  variant = 'outline',
  className,
}: DraftPanelProps) {
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const titleId = `draft-title-${taskKey.replace(/[^a-zA-Z0-9_-]/g, '-')}`

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <Button
        type="button"
        variant={variant}
        className={className}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Pencil aria-hidden="true" />
        {buttonLabel}
      </Button>

      {open
        ? createPortal(
            <div className="fixed inset-0 z-[70]">
              <button
                type="button"
                className="absolute inset-0 bg-[#02050f]/80 backdrop-blur-sm"
                aria-label="Закрыть черновик"
                tabIndex={-1}
                onClick={() => setOpen(false)}
              />
              <aside
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className={cn(
                  'draft-panel absolute inset-0 flex flex-col bg-[#080f22] shadow-[0_0_120px_-20px_rgba(45,80,190,0.55)]',
                  'md:inset-y-0 md:right-0 md:left-auto md:w-[min(560px,52vw)] md:border-l md:border-white/10',
                )}
              >
                <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4">
                  <div className="min-w-0 space-y-1">
                    <h2 id={titleId} className="truncate text-base font-semibold">
                      {title}
                    </h2>
                    <p className="text-muted-foreground text-xs">
                      {description ?? 'Рисуйте, стирайте и возвращайте действия.'}
                    </p>
                  </div>
                  <Button
                    ref={closeButtonRef}
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-9 shrink-0"
                    aria-label="Закрыть черновик"
                    onClick={() => setOpen(false)}
                  >
                    <X aria-hidden="true" />
                  </Button>
                </div>

                <div className="flex min-h-0 flex-1 flex-col p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-5">
                  <DraftCanvas taskKey={taskKey} />
                </div>
              </aside>
            </div>,
            document.body,
          )
        : null}
    </>
  )
}
