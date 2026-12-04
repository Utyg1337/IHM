import { describe, expect, it } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('объединяет классы', () => {
    expect(cn('px-2', 'py-1')).toBe('px-2 py-1')
  })

  it('убирает конфликтующие классы Tailwind', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })

  it('игнорирует ложные значения', () => {
    expect(cn('text-sm', false, undefined, null)).toBe('text-sm')
  })
})
