import { getSupabase } from '@/lib/supabase'
import { toAppError } from './errors'
import type {
  Achievement,
  StatisticsOverview,
  TaskNumberStat,
} from '@/types/api'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function asNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

function asString(value: unknown): string | null {
  return typeof value === 'string' ? value : null
}

function asBoolean(value: unknown): boolean {
  return value === true
}

/** Сводная статистика пользователя. */
export async function fetchStatisticsOverview(): Promise<StatisticsOverview> {
  const { data, error } = await getSupabase().rpc('get_my_statistics')

  if (error) throw toAppError(error)

  const record = isRecord(data) ? data : {}

  return {
    solvedTasks: asNumber(record.solvedTasks),
    attempts: asNumber(record.attempts),
    correctAttempts: asNumber(record.correctAttempts),
    accuracy: asNumber(record.accuracy),
    practiceSessions: asNumber(record.practiceSessions),
    completedSessions: asNumber(record.completedSessions),
    blitzMatches: asNumber(record.blitzMatches),
    blitzWins: asNumber(record.blitzWins),
    blitzLosses: asNumber(record.blitzLosses),
    blitzDraws: asNumber(record.blitzDraws),
    blitzAnswered: asNumber(record.blitzAnswered),
    blitzCorrect: asNumber(record.blitzCorrect),
    activeDays: asNumber(record.activeDays),
  }
}

/** Точность по номерам заданий ЕГЭ. */
export async function fetchTaskNumberStats(): Promise<TaskNumberStat[]> {
  const { data, error } = await getSupabase().rpc('get_my_task_number_stats')

  if (error) throw toAppError(error)

  return (data ?? []).map((row) => ({
    taskNumber: row.task_number,
    attempts: row.attempts,
    correctAttempts: row.correct_attempts,
    solvedTasks: row.solved_tasks,
    accuracy: row.accuracy,
  }))
}

/** Достижения и прогресс до них. */
export async function fetchAchievements(): Promise<Achievement[]> {
  const { data, error } = await getSupabase().rpc('get_my_achievements')

  if (error) throw toAppError(error)

  return (data ?? []).map((row) => {
    const code = asString(row.code)
    const title = asString(row.title)
    if (!code || !title) return null

    return {
      code,
      title,
      description: asString(row.description) ?? '',
      progress: asNumber(row.progress),
      target: Math.max(1, asNumber(row.target, 1)),
      earned: asBoolean(row.earned),
    }
  }).filter((item): item is Achievement => item !== null)
}
