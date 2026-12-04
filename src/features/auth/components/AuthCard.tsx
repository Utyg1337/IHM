import type { ReactNode } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
} from '@/components/ui/card'

type AuthCardProps = {
  title: string
  description?: string
  children: ReactNode
  footer?: ReactNode
}

/** Единая рамка для страниц входа, регистрации и восстановления пароля. */
export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-12">
      <Card>
        <CardHeader className="space-y-1.5">
          <h1 className="text-2xl leading-none font-semibold tracking-tight">{title}</h1>
          {description ? <CardDescription>{description}</CardDescription> : null}
        </CardHeader>
        <CardContent className="space-y-5">{children}</CardContent>
        {footer ? <CardFooter className="border-t pt-4 text-sm">{footer}</CardFooter> : null}
      </Card>
    </div>
  )
}

/** Сообщение об ошибке поля или формы. */
export function FieldError({ message }: { message?: string }) {
  if (!message) return null

  return (
    <p role="alert" className="text-destructive text-sm">
      {message}
    </p>
  )
}
