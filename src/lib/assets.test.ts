import { describe, expect, it } from 'vitest'
import { resolveAssetUrl } from './assets'

describe('resolveAssetUrl', () => {
  it('возвращает null для пустого значения', () => {
    expect(resolveAssetUrl(null)).toBeNull()
    expect(resolveAssetUrl(undefined)).toBeNull()
    expect(resolveAssetUrl('')).toBeNull()
  })

  it('оставляет абсолютные URL без изменений', () => {
    expect(resolveAssetUrl('https://example.com/image.svg', '/IHM/')).toBe(
      'https://example.com/image.svg',
    )
    expect(resolveAssetUrl('//cdn.example.com/image.svg', '/IHM/')).toBe(
      '//cdn.example.com/image.svg',
    )
  })

  it('оставляет data-URL без изменений', () => {
    expect(resolveAssetUrl('data:image/svg+xml;base64,abc', '/IHM/')).toBe(
      'data:image/svg+xml;base64,abc',
    )
  })

  it('добавляет базовый путь к локальному файлу', () => {
    expect(resolveAssetUrl('/images/tasks/cube.svg', '/IHM/')).toBe(
      '/IHM/images/tasks/cube.svg',
    )
    expect(resolveAssetUrl('images/tasks/cube.svg', '/IHM/')).toBe(
      '/IHM/images/tasks/cube.svg',
    )
  })

  it('корректно работает с корневым базовым путём', () => {
    expect(resolveAssetUrl('/images/tasks/cube.svg', '/')).toBe(
      '/images/tasks/cube.svg',
    )
  })
})
