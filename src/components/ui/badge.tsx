import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'border-primary/30 bg-primary/12 text-primary',
        secondary: 'border-white/10 bg-white/[0.055] text-secondary-foreground',
        outline: 'border-white/15 bg-transparent text-foreground/85',
        success: 'border-emerald-400/30 bg-emerald-400/12 text-emerald-300',
        warning: 'border-amber-400/30 bg-amber-400/12 text-amber-300',
        danger: 'border-red-400/30 bg-red-400/12 text-red-300',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants>

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
