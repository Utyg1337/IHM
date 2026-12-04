import { describe, expect, it } from 'vitest'
import { extractHeadings, slugifyHeading } from './headings'

describe('slugifyHeading', () => {
  it('делает кириллический slug без пунктуации', () => {
    expect(slugifyHeading('Что такое процент?')).toBe('что-такое-процент')
  })

  it('убирает markdown-разметку ссылок', () => {
    expect(slugifyHeading('[Практика](https://example.com) и формулы')).toBe(
      'практика-и-формулы',
    )
  })
})

describe('extractHeadings', () => {
  it('берёт только h2/h3 и пропускает блоки кода', () => {
    const markdown = [
      '# Заголовок',
      '## Первый раздел',
      '```',
      '## Не заголовок',
      '```',
      '### Подраздел',
    ].join('\n')

    expect(extractHeadings(markdown)).toEqual([
      { id: 'первый-раздел', text: 'Первый раздел', level: 2 },
      { id: 'подраздел', text: 'Подраздел', level: 3 },
    ])
  })

  it('добавляет суффиксы повторяющимся заголовкам', () => {
    expect(extractHeadings('## Пример\n## Пример')).toEqual([
      { id: 'пример', text: 'Пример', level: 2 },
      { id: 'пример-1', text: 'Пример', level: 2 },
    ])
  })
})
