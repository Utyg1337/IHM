import { z } from 'zod'

const envSchema = z.object({
  // В панели Supabase URL часто копируют вместе с путём (`/rest/v1/`),
  // поэтому оставляем только origin — клиент сам добавит нужный путь.
  VITE_SUPABASE_URL: z
    .string()
    .trim()
    .url('VITE_SUPABASE_URL должен быть корректным URL проекта Supabase')
    .transform((value) => new URL(value).origin),
  VITE_SUPABASE_PUBLISHABLE_KEY: z
    .string()
    .trim()
    .min(1, 'VITE_SUPABASE_PUBLISHABLE_KEY не задан'),
})

export type AppEnv = z.infer<typeof envSchema>

let cached: AppEnv | null = null

/**
 * Проверяет публичные переменные окружения при первом обращении.
 * Вызывается из lib/supabase.ts, поэтому страницы без работы с БД
 * открываются даже без настроенного .env.local.
 */
export function getEnv(): AppEnv {
  if (cached) return cached

  const parsed = envSchema.safeParse(import.meta.env)

  if (!parsed.success) {
    const details = parsed.error.issues.map((issue) => `- ${issue.message}`).join('\n')
    throw new Error(
      `Не настроены переменные окружения приложения.\n${details}\n` +
        'Скопируйте .env.example в .env.local и заполните значения из панели Supabase.',
    )
  }

  cached = parsed.data
  return cached
}
