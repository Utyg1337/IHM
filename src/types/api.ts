import type {
  AppRole,
  BlitzMatchKind,
  BlitzMatchStatus,
  PracticeStatus,
  TaskAnswerType,
  TaskDifficulty,
} from './db'

/** Данные профиля в том виде, в котором их использует интерфейс. */
export type Profile = {
  id: string
  username: string
  displayName: string | null
  avatarUrl: string | null
  grade: number | null
  createdAt: string
}

export type ThemeMode = 'light' | 'dark' | 'system'

export type UserSettings = {
  theme: ThemeMode
  blitzSound: boolean
  emailNotifications: boolean
}

/** Данные, которые пользователь может изменить в своём профиле. */
export type ProfileInput = {
  username: string
  displayName: string | null
  grade: number | null
}

export type UserRole = AppRole

export type Topic = {
  id: string
  slug: string
  title: string
  description: string | null
  examTaskNumbers: number[]
  sortOrder: number
  parentSlug: string | null
}

export type TaskTopic = {
  slug: string
  title: string
  isPrimary: boolean
}

export type TaskListItem = {
  id: string
  slug: string
  taskNumber: number
  difficulty: TaskDifficulty
  statementMd: string
  imageUrl: string | null
  source: string | null
  topics: TaskTopic[]
}

export type TaskSearchResult = {
  items: TaskListItem[]
  total: number
}

export type TaskDetails = TaskListItem & {
  answerType: TaskAnswerType
}

export type AnswerCheckResult = {
  isCorrect: boolean
  solutionMd: string | null
  correctAnswer: string | null
}

/** Задание внутри тренировочной сессии. Решение приходит только после верного ответа. */
export type PracticeTask = {
  position: number
  taskId: string
  slug: string
  taskNumber: number
  difficulty: TaskDifficulty
  statementMd: string
  answerType: TaskAnswerType
  imageUrl: string | null
  source: string | null
  isCorrect: boolean
  attempts: number
  solutionMd: string | null
  correctAnswer: string | null
}

export type PracticeSession = {
  id: string
  status: PracticeStatus
  taskCount: number
  solvedCount: number
  createdAt: string
  completedAt: string | null
  tasks: PracticeTask[]
}

export type PracticeAnswerResult = {
  isCorrect: boolean
  alreadySolved: boolean
  solutionMd: string | null
  correctAnswer: string | null
  solvedCount: number
  taskCount: number
  sessionCompleted: boolean
}

export type PracticeStats = {
  attempts: number
  correctAttempts: number
  solvedTasks: number
  sessions: number
  completedSessions: number
}

export type PracticeSessionSummary = {
  id: string
  status: PracticeStatus
  taskCount: number
  solvedCount: number
  createdAt: string
  completedAt: string | null
}

/** Задание, которое видит игрок в активном раунде Blitz. */
export type BlitzTask = {
  slug: string
  taskNumber: number
  category: string | null
  difficulty: TaskDifficulty
  statementMd: string
  answerType: TaskAnswerType
  imageUrl: string | null
  source: string | null
}

export type BlitzAnswerView = {
  answer: string
  isCorrect: boolean
  points: number
}

export type BlitzPlayer = {
  userId: string
  username: string
  displayName: string | null
  position: number
  score: number
  correctCount: number
  answeredCount: number
  currentStreak: number
  isMe: boolean
  online: boolean
}

export type BlitzActiveRound = {
  number: number
  task: BlitzTask
  startedAt: string | null
  endsAt: string | null
  myAnswer: BlitzAnswerView | null
}

export type BlitzFinishedRound = {
  number: number
  taskNumber: number
  statementMd: string
  correctAnswer: string | null
  solutionMd: string | null
  myAnswer: BlitzAnswerView | null
  opponentAnswer: BlitzAnswerView | null
  myPoints: number
  opponentPoints: number
}

export type BlitzMatch = {
  id: string
  kind: BlitzMatchKind
  status: BlitzMatchStatus
  code: string | null
  roundCount: number
  roundSeconds: number
  currentRound: number
  createdAt: string
  startedAt: string | null
  completedAt: string | null
  myUserId: string
  isHost: boolean
  canStart: boolean
  players: BlitzPlayer[]
  activeRound: BlitzActiveRound | null
  lastRound: BlitzFinishedRound | null
}

export type BlitzRoom = {
  matchId: string
  code: string | null
}

export type BlitzAnswerResult = {
  isCorrect: boolean
  points: number
  totalScore: number
  correctCount: number
}

export type StatisticsOverview = {
  solvedTasks: number
  attempts: number
  correctAttempts: number
  accuracy: number
  practiceSessions: number
  completedSessions: number
  blitzMatches: number
  blitzWins: number
  blitzLosses: number
  blitzDraws: number
  blitzAnswered: number
  blitzCorrect: number
  activeDays: number
}

export type TaskNumberStat = {
  taskNumber: number
  attempts: number
  correctAttempts: number
  solvedTasks: number
  accuracy: number
}

export type Achievement = {
  code: string
  title: string
  description: string
  progress: number
  target: number
  earned: boolean
}

export type BlitzMatchResult = 'win' | 'loss' | 'draw' | 'in_progress'

export type BlitzMatchSummary = {
  id: string
  kind: BlitzMatchKind
  status: BlitzMatchStatus
  playedAt: string
  myScore: number
  opponentScore: number
  opponentName: string
  result: BlitzMatchResult
}

export type TheorySection = {
  id: string
  slug: string
  title: string
  description: string | null
  sortOrder: number
}

export type TheoryArticleSummary = {
  id: string
  slug: string
  title: string
  description: string | null
  sortOrder: number
  sectionSlug: string
  sectionTitle: string
}

export type TheorySectionWithArticles = TheorySection & {
  articles: TheoryArticleSummary[]
}

export type TheoryArticleDetails = {
  section: TheorySection
  article: TheoryArticleSummary & {
    contentMd: string
    relatedTopicSlugs: string[]
  }
}
