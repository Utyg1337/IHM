import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { getEnv } from './env'
import type { Database } from '@/types/database.types'

let client: SupabaseClient<Database> | null = null

/**
 * Единственный экземпляр клиента Supabase.
 * Создаётся лениво, чтобы страницы без обращений к БД открывались даже
 * при незаполненном .env.local.
 */
export function getSupabase(): SupabaseClient<Database> {
  if (client) return client

  const env = getEnv()

  client = createClient<Database>(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      flowType: 'pkce',
      detectSessionInUrl: true,
      persistSession: true,
      autoRefreshToken: true,
      storageKey: 'ege-math-auth',
    },
  })

  return client
}
