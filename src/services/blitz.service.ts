import { getSupabase } from '@/lib/supabase'
import { toAppError } from './errors'
import type {
  BlitzActiveRound,
  BlitzAnswerResult,
  BlitzAnswerView,
  BlitzFinishedRound,
  BlitzMatch,
  BlitzMatchResult,
  BlitzMatchSummary,
  BlitzPlayer,
  BlitzRoom,
  BlitzTask,
} from '@/types/api'
import type { BlitzMatchKind, BlitzMatchStatus, TaskAnswerType, TaskDifficulty } from '@/types/db'

const MATCH_KINDS: BlitzMatchKind[] = ['quick', 'private']
const MATCH_STATUSES: BlitzMatchStatus[] = ['waiting', 'active', 'completed', 'cancelled']
const DIFFICULTIES: TaskDifficulty[] = ['basic', 'advanced', 'expert']
const ANSWER_TYPES: TaskAnswerType[] = ['integer', 'decimal', 'fraction', 'text']
const RESULTS: BlitzMatchResult[] = ['win', 'loss', 'draw', 'in_progress']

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

function asKind(value: unknown): BlitzMatchKind {
  return MATCH_KINDS.find((item) => item === value) ?? 'quick'
}

function asStatus(value: unknown): BlitzMatchStatus {
  return MATCH_STATUSES.find((item) => item === value) ?? 'waiting'
}

function asDifficulty(value: unknown): TaskDifficulty {
  return DIFFICULTIES.find((item) => item === value) ?? 'basic'
}

function asAnswerType(value: unknown): TaskAnswerType {
  return ANSWER_TYPES.find((item) => item === value) ?? 'text'
}

function asResult(value: unknown): BlitzMatchResult {
  return RESULTS.find((item) => item === value) ?? 'in_progress'
}

function parseAnswer(value: unknown): BlitzAnswerView | null {
  if (!isRecord(value)) return null

  return {
    answer: asString(value.answer) ?? '',
    isCorrect: asBoolean(value.isCorrect),
    points: asNumber(value.points),
  }
}

function parseTask(value: unknown): BlitzTask | null {
  if (!isRecord(value)) return null

  const slug = asString(value.slug)
  const statementMd = asString(value.statementMd)
  if (!slug || statementMd === null) return null

  return {
    slug,
    taskNumber: asNumber(value.taskNumber),
    category: asString(value.category),
    difficulty: asDifficulty(value.difficulty),
    statementMd,
    answerType: asAnswerType(value.answerType),
    imageUrl: asString(value.imageUrl),
    source: asString(value.source),
  }
}

function parseActiveRound(value: unknown): BlitzActiveRound | null {
  if (!isRecord(value)) return null

  const task = parseTask(value.task)
  if (!task) return null

  return {
    number: asNumber(value.number),
    task,
    startedAt: asString(value.startedAt),
    endsAt: asString(value.endsAt),
    myAnswer: parseAnswer(value.myAnswer),
  }
}

function parseFinishedRound(value: unknown): BlitzFinishedRound | null {
  if (!isRecord(value)) return null

  return {
    number: asNumber(value.number),
    taskNumber: asNumber(value.taskNumber),
    statementMd: asString(value.statementMd) ?? '',
    correctAnswer: asString(value.correctAnswer),
    solutionMd: asString(value.solutionMd),
    myAnswer: parseAnswer(value.myAnswer),
    opponentAnswer: parseAnswer(value.opponentAnswer),
    myPoints: asNumber(value.myPoints),
    opponentPoints: asNumber(value.opponentPoints),
  }
}

function parsePlayers(value: unknown): BlitzPlayer[] {
  if (!Array.isArray(value)) return []

  return value.flatMap((item) => {
    if (!isRecord(item)) return []
    const userId = asString(item.userId)
    const username = asString(item.username)
    if (!userId || !username) return []

    return [
      {
        userId,
        username,
        displayName: asString(item.displayName),
        position: asNumber(item.position),
        score: asNumber(item.score),
        correctCount: asNumber(item.correctCount),
        answeredCount: asNumber(item.answeredCount),
        currentStreak: asNumber(item.currentStreak),
        isMe: asBoolean(item.isMe),
        online: asBoolean(item.online),
      },
    ]
  })
}

function parseMatch(value: unknown): BlitzMatch | null {
  if (!isRecord(value)) return null

  const id = asString(value.id)
  const myUserId = asString(value.myUserId)
  if (!id || !myUserId) return null

  return {
    id,
    kind: asKind(value.kind),
    status: asStatus(value.status),
    code: asString(value.code),
    roundCount: asNumber(value.roundCount),
    roundSeconds: asNumber(value.roundSeconds),
    currentRound: asNumber(value.currentRound),
    createdAt: asString(value.createdAt) ?? '',
    startedAt: asString(value.startedAt),
    completedAt: asString(value.completedAt),
    myUserId,
    isHost: asBoolean(value.isHost),
    canStart: asBoolean(value.canStart),
    players: parsePlayers(value.players),
    activeRound: parseActiveRound(value.activeRound),
    lastRound: parseFinishedRound(value.lastRound),
  }
}

/** Ищет соперника в очереди. Возвращает id матча или null. */
export async function enterBlitzQueue(): Promise<string | null> {
  const { data, error } = await getSupabase().rpc('enter_blitz_queue')

  if (error) throw toAppError(error)
  return typeof data === 'string' ? data : null
}

export async function leaveBlitzQueue(): Promise<void> {
  const { error } = await getSupabase().rpc('leave_blitz_queue')
  if (error) throw toAppError(error)
}

export async function createBlitzRoom(): Promise<BlitzRoom> {
  const { data, error } = await getSupabase().rpc('create_blitz_room')

  if (error) throw toAppError(error)
  if (!isRecord(data)) throw toAppError(new Error('Комната не создана'))

  const matchId = asString(data.matchId)
  if (!matchId) throw toAppError(new Error('Комната не создана'))

  return { matchId, code: asString(data.code) }
}

export async function joinBlitzRoom(code: string): Promise<string> {
  const { data, error } = await getSupabase().rpc('join_blitz_room', { p_code: code })

  if (error) throw toAppError(error)
  if (typeof data !== 'string') throw toAppError(new Error('Комната не найдена'))

  return data
}

export async function fetchBlitzMatch(matchId: string): Promise<BlitzMatch | null> {
  const { data, error } = await getSupabase().rpc('get_blitz_match', {
    p_match_id: matchId,
  })

  if (error) throw toAppError(error)
  return parseMatch(data)
}

export async function startBlitzMatch(matchId: string): Promise<void> {
  const { error } = await getSupabase().rpc('start_blitz_match', { p_match_id: matchId })
  if (error) throw toAppError(error)
}

export async function cancelBlitzMatch(matchId: string): Promise<void> {
  const { error } = await getSupabase().rpc('cancel_blitz_match', { p_match_id: matchId })
  if (error) throw toAppError(error)
}

export async function submitBlitzAnswer(
  matchId: string,
  answer: string,
): Promise<BlitzAnswerResult> {
  const { data, error } = await getSupabase().rpc('submit_blitz_answer', {
    p_match_id: matchId,
    p_answer: answer,
  })

  if (error) throw toAppError(error)

  const record = isRecord(data) ? data : {}

  return {
    isCorrect: asBoolean(record.isCorrect),
    points: asNumber(record.points),
    totalScore: asNumber(record.totalScore),
    correctCount: asNumber(record.correctCount),
  }
}

export async function fetchMyBlitzMatches(limit = 5): Promise<BlitzMatchSummary[]> {
  const { data, error } = await getSupabase().rpc('get_my_blitz_matches', {
    p_limit: limit,
  })

  if (error) throw toAppError(error)

  return (data ?? []).map((row) => ({
    id: row.id,
    kind: asKind(row.kind),
    status: asStatus(row.status),
    playedAt: row.played_at,
    myScore: row.my_score,
    opponentScore: row.opponent_score,
    opponentName: row.opponent_name,
    result: asResult(row.result),
  }))
}
