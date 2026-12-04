import { getSupabase } from '@/lib/supabase'
import { toAppError } from './errors'
import type {
  PracticeAnswerResult,
  PracticeSession,
  PracticeSessionSummary,
  PracticeStats,
  PracticeTask,
} from '@/types/api'
import type { PracticeStatus, TaskAnswerType, TaskDifficulty } from '@/types/db'

export type PracticeFilters = {
  taskNumber?: number | null
  topicSlug?: string | null
  difficulty?: TaskDifficulty | null
  size?: number
}

const PRACTICE_STATUSES: PracticeStatus[] = ['active', 'completed', 'abandoned']
const DIFFICULTIES: TaskDifficulty[] = ['basic', 'advanced', 'expert']
const ANSWER_TYPES: TaskAnswerType[] = ['integer', 'decimal', 'fraction', 'text']

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function asString(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function asBoolean(value: unknown): boolean {
  return value === true
}

function asDifficulty(value: unknown): TaskDifficulty {
  return DIFFICULTIES.find((item) => item === value) ?? 'basic'
}

function asAnswerType(value: unknown): TaskAnswerType {
  return ANSWER_TYPES.find((item) => item === value) ?? 'text'
}

function asStatus(value: unknown): PracticeStatus {
  return PRACTICE_STATUSES.find((item) => item === value) ?? 'active'
}

function parsePracticeTask(value: unknown): PracticeTask | null {
  if (!isRecord(value)) return null

  const taskId = asString(value.taskId)
  const slug = asString(value.slug)
  const statementMd = asString(value.statementMd)
  if (!taskId || !slug || statementMd === null) return null

  return {
    position: asNumber(value.position),
    taskId,
    slug,
    taskNumber: asNumber(value.taskNumber),
    difficulty: asDifficulty(value.difficulty),
    statementMd,
    answerType: asAnswerType(value.answerType),
    imageUrl: asString(value.imageUrl),
    source: asString(value.source),
    isCorrect: asBoolean(value.isCorrect),
    attempts: asNumber(value.attempts),
    solutionMd: asString(value.solutionMd),
    correctAnswer: asString(value.correctAnswer),
  }
}

function parsePracticeSession(value: unknown): PracticeSession | null {
  if (!isRecord(value)) return null

  const id = asString(value.id)
  if (!id) return null

  const tasks = Array.isArray(value.tasks)
    ? value.tasks.flatMap((item) => {
        const task = parsePracticeTask(item)
        return task ? [task] : []
      })
    : []

  return {
    id,
    status: asStatus(value.status),
    taskCount: asNumber(value.taskCount),
    solvedCount: asNumber(value.solvedCount),
    createdAt: asString(value.createdAt) ?? '',
    completedAt: asString(value.completedAt),
    tasks,
  }
}

function parseAnswerResult(value: unknown): PracticeAnswerResult {
  const record = isRecord(value) ? value : {}

  return {
    isCorrect: asBoolean(record.isCorrect),
    alreadySolved: asBoolean(record.alreadySolved),
    solutionMd: asString(record.solutionMd),
    correctAnswer: asString(record.correctAnswer),
    solvedCount: asNumber(record.solvedCount),
    taskCount: asNumber(record.taskCount),
    sessionCompleted: asBoolean(record.sessionCompleted),
  }
}

/** Создаёт тренировочную сессию и возвращает её идентификатор. */
export async function startPracticeSession(filters: PracticeFilters = {}): Promise<string> {
  const { data, error } = await getSupabase().rpc('start_practice_session', {
    p_task_number: filters.taskNumber ?? undefined,
    p_topic_slug: filters.topicSlug ?? undefined,
    p_difficulty: filters.difficulty ?? undefined,
    p_size: filters.size ?? 10,
  })

  if (error) throw toAppError(error)
  if (typeof data !== 'string') throw toAppError(new Error('Сессия не создана'))

  return data
}

export async function fetchPracticeSession(sessionId: string): Promise<PracticeSession | null> {
  const { data, error } = await getSupabase().rpc('get_practice_session', {
    p_session_id: sessionId,
  })

  if (error) throw toAppError(error)
  return parsePracticeSession(data)
}

export async function submitPracticeAnswer(
  sessionId: string,
  taskId: string,
  answer: string,
): Promise<PracticeAnswerResult> {
  const { data, error } = await getSupabase().rpc('submit_practice_answer', {
    p_session_id: sessionId,
    p_task_id: taskId,
    p_answer: answer,
  })

  if (error) throw toAppError(error)
  return parseAnswerResult(data)
}

export async function finishPracticeSession(sessionId: string): Promise<void> {
  const { error } = await getSupabase().rpc('finish_practice_session', {
    p_session_id: sessionId,
  })

  if (error) throw toAppError(error)
}

export async function fetchPracticeStats(): Promise<PracticeStats> {
  const { data, error } = await getSupabase().rpc('get_my_practice_stats')

  if (error) throw toAppError(error)

  const record = isRecord(data) ? data : {}

  return {
    attempts: asNumber(record.attempts),
    correctAttempts: asNumber(record.correctAttempts),
    solvedTasks: asNumber(record.solvedTasks),
    sessions: asNumber(record.sessions),
    completedSessions: asNumber(record.completedSessions),
  }
}

export async function fetchPracticeSessions(limit = 5): Promise<PracticeSessionSummary[]> {
  const { data, error } = await getSupabase().rpc('get_my_practice_sessions', {
    p_limit: limit,
  })

  if (error) throw toAppError(error)

  return (data ?? []).map((row) => ({
    id: row.id,
    status: row.status,
    taskCount: row.task_count,
    solvedCount: row.solved_count,
    createdAt: row.created_at,
    completedAt: row.completed_at ?? null,
  }))
}
