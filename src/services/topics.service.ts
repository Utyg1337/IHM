import { getSupabase } from '@/lib/supabase'
import { toAppError } from './errors'
import type { Topic } from '@/types/api'

export async function fetchTopics(): Promise<Topic[]> {
  const { data, error } = await getSupabase()
    .from('topics')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('title', { ascending: true })

  if (error) throw toAppError(error)

  const byId = new Map(data.map((row) => [row.id, row]))

  return data.map((row) => ({
    id: row.id,
    slug: row.slug,
    title: row.title,
    description: row.description,
    examTaskNumbers: row.exam_task_numbers,
    sortOrder: row.sort_order,
    parentSlug: row.parent_id ? (byId.get(row.parent_id)?.slug ?? null) : null,
  }))
}
