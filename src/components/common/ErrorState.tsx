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
  description = 'Проверьте подключение к интернету и попробуйте ещё раз.',
  onRetry,
  children,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="text-destructive flex flex-col items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm dark:border-red-900/40 dark:bg-red-950/30"
    >
      <div className="flex items-center gap-2">
        <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
        <p className="font-medium">{title}</p>
      </div>
      <p className="text-foreground/80">{description}</p>
      {children}
      {onRetry ? (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Повторить
        </Button>
      ) : null}
    </div>
  )
}
