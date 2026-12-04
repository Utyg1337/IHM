import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { useQueryClient } from '@tanstack/react-query'
import { AuthContext, type AuthContextValue, type AuthStatus } from './auth-context'
import {
  getCurrentSession,
  onAuthStateChange,
  signOut as signOutRequest,
} from '@/services/auth.service'

/**
 * Источник состояния авторизации на клиенте.
 * Статус `loading` держится до завершения восстановления сессии,
 * иначе защищённые маршруты успевали бы редиректить на /login.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [status, setStatus] = useState<AuthStatus>('loading')
  const queryClient = useQueryClient()

  useEffect(() => {
    let active = true

    const applySession = (next: Session | null) => {
      if (!active) return
      setSession(next)
      setStatus(next ? 'authenticated' : 'anonymous')
    }

    getCurrentSession()
      .then(applySession)
      .catch((error: unknown) => {
        console.error('Не удалось восстановить сессию Supabase', error)
        if (active) {
          setSession(null)
          setStatus('anonymous')
        }
      })

    const unsubscribe = onAuthStateChange((next) => {
      applySession(next)
      if (!next) queryClient.clear()
    })

    return () => {
      active = false
      unsubscribe()
    }
  }, [queryClient])

  const signOut = useCallback(async () => {
    await signOutRequest()
    queryClient.clear()
  }, [queryClient])

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      session,
      user: session?.user ?? null,
      signOut,
    }),
    [status, session, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
