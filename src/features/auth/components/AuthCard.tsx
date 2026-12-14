import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '@/components/brand/BrandLogo'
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
    <div className="mx-auto w-full max-w-md px-4 py-10 sm:py-12">
      <div className="mb-6 flex justify-center">
        <Link to="/" className="rounded-xl transition-opacity hover:opacity-90">
          <BrandLogo className="h-14 w-auto sm:h-16" />
        </Link>
      </div>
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
