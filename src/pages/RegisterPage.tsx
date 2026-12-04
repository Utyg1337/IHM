import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { MailCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AuthCard, FieldError } from '@/features/auth/components/AuthCard'
import { registerSchema, type RegisterValues } from '@/features/auth/validation'
import { signUp } from '@/services/auth.service'
import { toAppError } from '@/services/errors'
import { isUsernameAvailable } from '@/services/profile.service'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [pendingEmail, setPendingEmail] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { email: '', username: '', password: '', confirmPassword: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      const available = await isUsernameAvailable(values.username)
      if (!available) {
        setError('username', { message: 'Этот логин уже занят' })
        return
      }

      const result = await signUp({
        email: values.email,
        password: values.password,
        username: values.username,
      })

      if (result.needsEmailConfirmation) {
        setPendingEmail(values.email)
        return
      }

      navigate('/profile', { replace: true })
    } catch (error) {
      setError('root', { message: toAppError(error).message })
    }
  })

  if (pendingEmail) {
    return (
      <AuthCard
        title="Подтвердите e-mail"
        description="Мы отправили письмо со ссылкой для подтверждения аккаунта."
        footer={
          <Link to="/login" className="text-primary font-medium hover:underline">
            Перейти ко входу
          </Link>
        }
      >
        <div className="flex items-start gap-3 rounded-lg border bg-muted/40 p-4 text-sm">
          <MailCheck className="text-primary mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-medium">{pendingEmail}</p>
            <p className="text-muted-foreground">
              Перейдите по ссылке из письма. Если письма нет, проверьте папку «Спам».
            </p>
          </div>
        </div>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Регистрация"
      description="Создайте аккаунт, чтобы отслеживать прогресс и соревноваться в Блице."
      footer={
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-muted-foreground">Уже есть аккаунт?</span>
          <Link to="/login" className="text-primary font-medium hover:underline">
            Войти
          </Link>
        </div>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            {...register('email')}
          />
          <FieldError message={errors.email?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Логин</Label>
          <Input
            id="username"
            autoComplete="username"
            placeholder="ivan_petrov"
            aria-invalid={Boolean(errors.username)}
            {...register('username')}
          />
          <p className="text-muted-foreground text-xs">
            Латиница, цифры и подчёркивание, от 3 до 32 символов. Виден другим ученикам.
          </p>
          <FieldError message={errors.username?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Пароль</Label>
          <Input
            id="password"
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.password)}
            {...register('password')}
          />
          <FieldError message={errors.password?.message} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Повторите пароль</Label>
          <Input
            id="confirmPassword"
            type="password"
            autoComplete="new-password"
            aria-invalid={Boolean(errors.confirmPassword)}
            {...register('confirmPassword')}
          />
          <FieldError message={errors.confirmPassword?.message} />
        </div>

        <FieldError message={errors.root?.message} />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Создаём аккаунт…' : 'Зарегистрироваться'}
        </Button>
      </form>
    </AuthCard>
  )
}
