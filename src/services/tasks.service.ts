import { getSupabase } from '@/lib/supabase'
import { toAppError } from './errors'
import type {
  AnswerCheckResult,
  TaskDetails,
  TaskListItem,
  TaskSearchResult,
  TaskTopic,
} from '@/types/api'
import type { TaskDifficulty } from '@/types/db'

export type TaskFilters = {
  query?: string
  taskNumber?: number | null
  topicSlug?: string | null
  difficulty?: TaskDifficulty | null
  page?: number
  pageSize?: number
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function parseTopics(value: unknown): TaskTopic[] {
  if (!Array.isArray(value)) return []

  return value.flatMap((item) => {
    if (!isRecord(item)) return []
    const slug = item.slug
    const title = item.title
    if (typeof slug !== 'string' || typeof title !== 'string') return []
    return [{ slug, title, isPrimary: item.isPrimary === true }]
  })
}

export async function searchTasks(filters: TaskFilters = {}): Promise<TaskSearchResult> {
  const page = filters.page ?? 1
  const pageSize = filters.pageSize ?? 12

  const { data, error } = await getSupabase().rpc('search_tasks', {
    p_query: filters.query?.trim() || undefined,
    p_task_number: filters.taskNumber ?? undefined,
    p_topic_slug: filters.topicSlug ?? undefined,
    p_difficulty: filters.difficulty ?? undefined,
    p_page: page,
    p_page_size: pageSize,
  })

  if (error) throw toAppError(error)

  const rows = data ?? []
  const items: TaskListItem[] = rows.map((row) => ({
    id: row.id,
    slug: row.slug,
    taskNumber: row.task_number,
    difficulty: row.difficulty,
    statementMd: row.statement_md,
    imageUrl: row.image_url,
    source: row.source,
    topics: parseTopics(row.topics),
  }))

  return { items, total: rows[0]?.total_count ?? 0 }
}

export async function fetchTaskBySlug(slug: string): Promise<TaskDetails | null> {
  const { data, error } = await getSupabase()
    .from('tasks')
    .select('id, slug, task_number, difficulty, statement_md, answer_type, image_url, source')
    .eq('slug', slug)
    .eq('is_published', true)
    .maybeSingle()

  if (error) throw toAppError(error)
  if (!data) return null

  const topicsQuery = await getSupabase()
    .from('task_topics')
    .select('is_primary, topics ( slug, title )')
    .eq('task_id', data.id)

  if (topicsQuery.error) throw toAppError(topicsQuery.error)

  const topics: TaskTopic[] = (topicsQuery.data ?? [])
    .flatMap((row) => {
      if (!row.topics) return []
      return [{ slug: row.topics.slug, title: row.topics.title, isPrimary: row.is_primary }]
    })
    .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.title.localeCompare(b.title, 'ru'))

  return {
    id: data.id,
    slug: data.slug,
    taskNumber: data.task_number,
    difficulty: data.difficulty,
    statementMd: data.statement_md,
    answerType: data.answer_type,
    imageUrl: data.image_url,
    source: data.source,
    topics,
  }
}

export async function revealTaskAnswer(
  taskId: string,
  wrongAttempts: number,
): Promise<string | null> {
  const { data, error } = await getSupabase().rpc('reveal_task_answer', {
    p_task_id: taskId,
    p_wrong_attempts: wrongAttempts,
  })

  if (error) throw toAppError(error)

  if (!isRecord(data)) return null
  return typeof data.correct_answer === 'string' ? data.correct_answer : null
}

export async function checkTaskAnswer(taskId: string, answer: string): Promise<AnswerCheckResult> {
  const { data, error } = await getSupabase().rpc('check_task_answer', {
    task_id: taskId,
    answer,
  })

  if (error) throw toAppError(error)

  if (!isRecord(data)) {
    return { isCorrect: false, solutionMd: null, correctAnswer: null }
  }

  return {
    isCorrect: data.is_correct === true,
    solutionMd: typeof data.solution_md === 'string' ? data.solution_md : null,
    correctAnswer:
      typeof data.correct_answer === 'string' ? data.correct_answer : null,
  }
}
