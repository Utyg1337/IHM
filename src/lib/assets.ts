const ABSOLUTE_URL = /^(?:https?:)?\/\//i

/**
 * Приводит путь к изображению к URL, рабочему и локально, и на GitHub Pages.
 * Абсолютные URL и data-URL возвращаются без изменений.
 */
export function resolveAssetUrl(
  url: string | null | undefined,
  base: string = import.meta.env.BASE_URL,
): string | null {
  if (!url) return null
  if (ABSOLUTE_URL.test(url) || url.startsWith('data:')) return url

  const normalizedBase = base.replace(/\/+$/, '')
  const normalizedPath = url.replace(/^\/+/, '')
  return `${normalizedBase}/${normalizedPath}`
}
