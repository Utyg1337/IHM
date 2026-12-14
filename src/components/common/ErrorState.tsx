import type { ReactNode } from 'react'
import { AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

type ErrorStateProps = {
  title?: string
  description?: string
  onRetry?: () => void
  children?: ReactNode
}

export function ErrorState({
  title = 'Не удалось загрузить данные',
  description = 'Попробуйте обновить страницу или повторить действие чуть позже.',
  onRetry,
  children,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-start gap-3 rounded-xl border border-red-400/25 bg-red-500/[0.08] p-4 text-sm text-red-200"
    >
      <div className="flex items-center gap-2">
        <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
        <p className="font-medium">{title}</p>
      </div>
      <p className="text-red-100/75">{description}</p>
      {children}
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Попробовать снова
        </Button>
      ) : null}
    </div>
  )
}
