import { describe, expect, it } from 'vitest'
import { draftStorageKey, hasDraft, normalizeDraft } from './draft-storage'

describe('draft-storage', () => {
  it('строит отдельный ключ для каждой задачи', () => {
    expect(draftStorageKey('task-a')).toBe('ege:draft:v1:task-a')
    expect(draftStorageKey('task-b')).toBe('ege:draft:v1:task-b')
    expect(draftStorageKey('task-a')).not.toBe(draftStorageKey('task-b'))
  })

  it('отбрасывает повреждённые данные', () => {
    expect(normalizeDraft(null)).toEqual([])
    expect(normalizeDraft('broken')).toEqual([])
    expect(normalizeDraft({ strokes: 'broken' })).toEqual([])
    expect(normalizeDraft({ strokes: [{ points: [] }] })).toEqual([])
  })

  it('нормализует координаты и параметры штриха', () => {
    const strokes = normalizeDraft({
      strokes: [
        {
          tool: 'pen',
          color: '#4FD8FF',
          width: 999,
          points: [
            { x: -1, y: 2 },
            { x: 0.5, y: 0.25 },
          ],
        },
        {
          tool: 'eraser',
          color: 'not-a-color',
          width: 0,
          points: [{ x: 0.1, y: 0.2 }],
        },
      ],
    })

    expect(strokes).toHaveLength(2)
    expect(strokes[0]).toMatchObject({ tool: 'pen', color: '#4FD8FF', width: 40 })
    expect(strokes[0].points).toEqual([
      { x: 0, y: 1 },
      { x: 0.5, y: 0.25 },
    ])
    expect(strokes[1]).toMatchObject({ tool: 'eraser', color: '#eaf1ff', width: 1 })
  })

  it('определяет непустой черновик', () => {
    expect(hasDraft([])).toBe(false)
    expect(
      hasDraft([{ tool: 'pen', color: '#eaf1ff', width: 3, points: [{ x: 0, y: 0 }] }]),
    ).toBe(true)
  })
})
