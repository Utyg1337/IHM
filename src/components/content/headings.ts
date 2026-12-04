export type TocItem = {
  id: string
  text: string
  level: 2 | 3
}

function stripInlineMarkdown(value: string): string {
  return value
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`~]/g, '')
    .replace(/\$([^$]+)\$/g, '$1')
    .trim()
}

/**
 * Повторяет базовое поведение rehype-slug/github-slugger для кириллицы:
 * нижний регистр, удаление пунктуации, пробелы → дефисы, суффиксы для дублей.
 */
export function slugifyHeading(text: string): string {
  return stripInlineMarkdown(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
}

export function extractHeadings(markdown: string): TocItem[] {
  const withoutCode = markdown.replace(/```[\s\S]*?```/g, '')
  const headings: TocItem[] = []
  const seen = new Map<string, number>()

  for (const line of withoutCode.split('\n')) {
    const match = line.match(/^(#{2,3})\s+(.+)$/)
    if (!match) continue

    const text = stripInlineMarkdown(match[2])
    const baseId = slugifyHeading(text)
    if (!baseId) continue

    const count = seen.get(baseId) ?? 0
    seen.set(baseId, count + 1)
    const id = count === 0 ? baseId : `${baseId}-${count}`

    headings.push({
      id,
      text,
      level: match[1].length as 2 | 3,
    })
  }

  return headings
}
