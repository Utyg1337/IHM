import { Link, useLocation, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { AuthCard, FieldError } from '@/features/auth/components/AuthCard'
import { loginSchema, type LoginValues } from '@/features/auth/validation'
import { signIn } from '@/services/auth.service'
import { toAppError } from '@/services/errors'

type RedirectState = { from?: string } | null

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as RedirectState)?.from ?? '/'

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await signIn(values.email, values.password)
      navigate(from, { replace: true })
    } catch (error) {
      setError('root', { message: toAppError(error).message })
    }
  })

  return (
    <AuthCard
      title="Вход"
      description="Войдите, чтобы сохранять прогресс, статистику и участвовать в Блице."
      footer={
        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-muted-foreground">Нет аккаунта?</span>
          <Link to="/register" className="text-primary font-medium hover:underline">
            Зарегистрироваться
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
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Пароль</Label>
            <Link
              to="/reset-password"
              className="text-muted-foreground hover:text-foreground text-sm"
            >
              Забыли пароль?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            {...register('password')}
          />
          <FieldError message={errors.password?.message} />
        </div>

        <FieldError message={errors.root?.message} />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Входим…' : 'Войти'}
        </Button>
      </form>
    </AuthCard>
  )
}
