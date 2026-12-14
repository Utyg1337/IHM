import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-[linear-gradient(135deg,#7c9cff_0%,#9074ff_100%)] text-primary-foreground shadow-[0_12px_32px_-14px_rgba(98,124,255,0.85)] hover:brightness-110 active:brightness-95',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-white/5',
        outline:
          'border border-white/15 bg-white/[0.035] text-foreground hover:border-primary/40 hover:bg-white/[0.075]',
        ghost: 'text-foreground/90 hover:bg-white/[0.07] hover:text-foreground',
        destructive:
          'bg-destructive text-destructive-foreground shadow-[0_12px_30px_-16px_rgba(242,84,125,0.8)] hover:brightness-110',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-4 py-2',
        sm: 'h-9 rounded-lg px-3',
        lg: 'h-12 rounded-xl px-6 text-base',
        icon: 'size-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
}
