import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { PageSkeleton } from '@/components/common/Skeletons'
import { useAuth } from '../auth-context'

type RedirectState = { from?: string } | null

/** Страницы входа и регистрации недоступны уже авторизованным. */
export function GuestOnlyRoute() {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'loading') return <PageSkeleton />

  if (status === 'authenticated') {
    const from = (location.state as RedirectState)?.from
    return <Navigate to={from && from !== '/login' ? from : '/'} replace />
  }

  return <Outlet />
}
