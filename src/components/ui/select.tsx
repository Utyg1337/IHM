import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Select({ className, ...props }: ComponentProps<'select'>) {
  return (
    <select
      className={cn(
        'border-input bg-white/[0.035] focus-visible:border-ring/70 focus-visible:ring-ring/25 flex h-11 w-full rounded-lg border px-3 py-2 text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50',
        '[&>option]:bg-[#0d1730] [&>option]:text-foreground',
        className,
      )}
      {...props}
    />
  )
}
