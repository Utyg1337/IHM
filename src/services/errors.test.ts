import { describe, expect, it } from 'vitest'
import { AppError, toAppError } from './errors'

describe('toAppError', () => {
  it('переводит ошибку авторизации Supabase', () => {
    const error = toAppError({ code: 'invalid_credentials', message: 'Invalid login credentials' })
    expect(error.message).toBe('Неверный e-mail или пароль.')
    expect(error.code).toBe('invalid_credentials')
  })

  it('переводит ошибку уникальности PostgREST', () => {
    expect(toAppError({ code: '23505', message: 'duplicate key value' }).message).toBe(
      'Такое значение уже занято.',
    )
  })

  it('распознаёт отсутствие сети', () => {
    expect(toAppError({ status: 0, message: 'Failed to fetch' }).code).toBe('network_error')
  })

  it('возвращает исходный AppError без изменений', () => {
    const original = new AppError('Проверка')
    expect(toAppError(original)).toBe(original)
  })

  it('использует общее сообщение для неизвестной ошибки', () => {
    expect(toAppError({ message: 'boom' }).message).toBe(
      'Не удалось выполнить запрос. Попробуйте ещё раз.',
    )
  })

  it('не показывает пользователю исходный текст неизвестной ошибки', () => {
    expect(toAppError(new Error('TypeError: x is undefined')).message).not.toContain('undefined')
  })
})
