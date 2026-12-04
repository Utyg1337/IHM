import { useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { PageSkeleton } from '@/components/common/Skeletons'
import { ErrorState } from '@/components/common/ErrorState'
import { AuthCard } from '@/features/auth/components/AuthCard'
import { useAuth } from '@/features/auth/auth-context'

/**
 * Точка возврата после перехода по ссылке из письма.
 * Обмен кода на сессию выполняет supabase-js (detectSessionInUrl),
 * страница только дожидается результата.
 */
export default function AuthCallbackPage() {
  const { status } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const errorDescription = searchParams.get('error_description') ?? searchParams.get('error')

  useEffect(() => {
    if (status === 'authenticated' && !errorDescription) {
      navigate('/', { replace: true })
    }
  }, [status, errorDescription, navigate])

  if (status === 'loading') return <PageSkeleton />

  if (errorDescription) {
    return (
      <div className="mx-auto w-full max-w-md px-4 py-12">
        <ErrorState
          title="Не удалось подтвердить вход"
          description="Ссылка недействительна или устарела. Запросите новую на странице восстановления пароля."
        >
          <Link to="/login" className="text-primary text-sm font-medium hover:underline">
            Перейти ко входу
          </Link>
        </ErrorState>
      </div>
    )
  }

  return (
    <AuthCard
      title="Подтверждение входа"
      description="Проверяем ссылку и восстанавливаем сессию."
      footer={
        <Link to="/login" className="text-primary font-medium hover:underline">
          Перейти ко входу
        </Link>
      }
    >
      <p className="text-sm">
        Если ссылка уже использована, войдите заново — сессия сохранится между визитами.
      </p>
    </AuthCard>
  )
}
