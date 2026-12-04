import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { PageSkeleton } from '@/components/common/Skeletons'
import { AuthCard, FieldError } from '@/features/auth/components/AuthCard'
import {
  newPasswordSchema,
  resetRequestSchema,
  type NewPasswordValues,
  type ResetRequestValues,
} from '@/features/auth/validation'
import { useAuth } from '@/features/auth/auth-context'
import { requestPasswordReset, updatePassword } from '@/services/auth.service'
import { toAppError } from '@/services/errors'

export default function ResetPasswordPage() {
  const { status, user } = useAuth()

  if (status === 'loading') return <PageSkeleton />

  if (user) return <NewPasswordForm />

  return <RequestResetForm />
}

function RequestResetForm() {
  const [sentTo, setSentTo] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ResetRequestValues>({
    resolver: zodResolver(resetRequestSchema),
    defaultValues: { email: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await requestPasswordReset(values.email)
      setSentTo(values.email)
    } catch (error) {
      setError('root', { message: toAppError(error).message })
    }
  })

  if (sentTo) {
    return (
      <AuthCard
        title="Проверьте почту"
        description="Если аккаунт с таким e-mail существует, мы отправили ссылку для сброса пароля."
        footer={
          <Link to="/login" className="text-primary font-medium hover:underline">
            Вернуться ко входу
          </Link>
        }
      >
        <p className="text-sm">
          Письмо отправлено на <span className="font-medium">{sentTo}</span>. Ссылка действует
          ограниченное время.
        </p>
      </AuthCard>
    )
  }

  return (
    <AuthCard
      title="Восстановление пароля"
      description="Укажите e-mail, на который зарегистрирован аккаунт."
      footer={
        <Link to="/login" className="text-primary font-medium hover:underline">
          Вернуться ко входу
        </Link>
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

        <FieldError message={errors.root?.message} />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Отправляем…' : 'Отправить ссылку'}
        </Button>
      </form>
    </AuthCard>
  )
}

function NewPasswordForm() {
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { password: '', confirmPassword: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await updatePassword(values.password)
      toast.success('Пароль обновлён')
      navigate('/profile', { replace: true })
    } catch (error) {
      setError('root', { message: toAppError(error).message })
    }
  })

  return (
    <AuthCard title="Новый пароль" description="Придумайте новый пароль для своего аккаунта.">
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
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
          {isSubmitting ? 'Сохраняем…' : 'Сохранить пароль'}
        </Button>
      </form>
    </AuthCard>
  )
}
