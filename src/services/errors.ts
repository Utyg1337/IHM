/**
 * Приведение ошибок Supabase к понятным пользователю сообщениям.
 * Технические подробности остаются в `cause` и попадают в консоль.
 */

export class AppError extends Error {
  readonly code?: string

  constructor(message: string, code?: string, options?: { cause?: unknown }) {
    super(message, options)
    this.name = 'AppError'
    this.code = code
  }
}

const AUTH_MESSAGES: Record<string, string> = {
  invalid_credentials: 'Неверный e-mail или пароль.',
  email_not_confirmed: 'Подтвердите e-mail: перейдите по ссылке из письма.',
  email_exists: 'Пользователь с таким e-mail уже зарегистрирован.',
  user_already_exists: 'Пользователь с таким e-mail уже зарегистрирован.',
  weak_password: 'Пароль слишком простой. Используйте не менее 8 символов.',
  same_password: 'Новый пароль совпадает с текущим.',
  over_email_send_rate_limit: 'Письмо уже отправлено. Повторите попытку через минуту.',
  over_request_rate_limit: 'Слишком много попыток. Попробуйте позже.',
  signup_disabled: 'Регистрация временно отключена.',
  email_provider_disabled: 'Вход по e-mail временно отключён.',
  otp_expired: 'Ссылка недействительна или устарела. Запросите новую.',
  flow_state_not_found: 'Ссылка уже использована. Запросите новую.',
  flow_state_expired: 'Ссылка недействительна или устарела. Запросите новую.',
  validation_failed: 'Проверьте правильность заполнения полей.',
  email_address_invalid:
    'Почтовый сервис не принимает этот адрес. Используйте другой e-mail (например, Gmail или Яндекс).',
  email_address_not_authorized: 'Отправка писем на этот адрес запрещена настройками проекта.',
  session_not_found: 'Сессия истекла. Войдите заново.',
  reauthentication_needed: 'Для этого действия нужно войти заново.',
}

const POSTGREST_MESSAGES: Record<string, string> = {
  '23505': 'Такое значение уже занято.',
  '23503': 'Связанная запись не найдена.',
  '42501': 'Недостаточно прав для этого действия.',
  PGRST116: 'Запись не найдена.',
}

type SupabaseLikeError = {
  message: string
  code?: string
  status?: number
}

function isSupabaseLikeError(error: unknown): error is SupabaseLikeError {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    typeof (error as { message: unknown }).message === 'string'
  )
}

function isNetworkFailure(error: SupabaseLikeError): boolean {
  return error.status === 0 || /failed to fetch|network ?request failed|load failed/i.test(error.message)
}

/** Преобразует любую ошибку в AppError с русским текстом. */
export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error

  if (error instanceof TypeError) {
    return new AppError('Нет связи с сервером. Проверьте интернет-соединение.', 'network_error', {
      cause: error,
    })
  }

  if (isSupabaseLikeError(error)) {
    if (isNetworkFailure(error)) {
      return new AppError('Нет связи с сервером. Проверьте интернет-соединение.', 'network_error', {
        cause: error,
      })
    }

    const code = error.code ?? ''
    const message =
      AUTH_MESSAGES[code] ??
      POSTGREST_MESSAGES[code] ??
      'Не удалось выполнить запрос. Попробуйте ещё раз.'

    return new AppError(message, code || undefined, { cause: error })
  }

  return new AppError('Неизвестная ошибка. Попробуйте ещё раз.', undefined, { cause: error })
}
