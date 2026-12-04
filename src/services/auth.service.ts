import type { Session } from '@supabase/supabase-js'
import { getSupabase } from '@/lib/supabase'
import { AppError, toAppError } from './errors'

export type SignUpInput = {
  email: string
  password: string
  username: string
}

export type SignUpResult = {
  /** true, если включено подтверждение e-mail и сессия ещё не создана. */
  needsEmailConfirmation: boolean
}

/**
 * Абсолютный адрес внутри приложения: учитывает base path GitHub Pages
 * (`/IHM/`) и используется в ссылках Supabase Auth.
 */
export function buildAppUrl(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${window.location.origin}${base}${path}`
}

export async function signUp({ email, password, username }: SignUpInput): Promise<SignUpResult> {
  const { data, error } = await getSupabase().auth.signUp({
    email,
    password,
    options: {
      data: { username },
      emailRedirectTo: buildAppUrl('/auth/callback'),
    },
  })

  if (error) throw toAppError(error)

  // Supabase не сообщает об ошибке, если e-mail уже занят (защита от перебора),
  // а возвращает пользователя без identities.
  if (data.user && data.user.identities?.length === 0) {
    throw new AppError('Пользователь с таким e-mail уже зарегистрирован.')
  }

  return { needsEmailConfirmation: !data.session }
}

export async function signIn(email: string, password: string): Promise<Session> {
  const { data, error } = await getSupabase().auth.signInWithPassword({ email, password })
  if (error) throw toAppError(error)
  return data.session
}

export async function signOut(): Promise<void> {
  const { error } = await getSupabase().auth.signOut()
  if (error) throw toAppError(error)
}

export async function requestPasswordReset(email: string): Promise<void> {
  const { error } = await getSupabase().auth.resetPasswordForEmail(email, {
    redirectTo: buildAppUrl('/reset-password'),
  })
  if (error) throw toAppError(error)
}

export async function updatePassword(password: string): Promise<void> {
  const { error } = await getSupabase().auth.updateUser({ password })
  if (error) throw toAppError(error)
}

export async function getCurrentSession(): Promise<Session | null> {
  const { data, error } = await getSupabase().auth.getSession()
  if (error) throw toAppError(error)
  return data.session
}

/** Подписка на изменения авторизации. Возвращает функцию отписки. */
export function onAuthStateChange(listener: (session: Session | null) => void): () => void {
  const { data } = getSupabase().auth.onAuthStateChange((_event, session) => {
    listener(session)
  })

  return () => data.subscription.unsubscribe()
}
