import type { AppRole, TaskAnswerType, TaskDifficulty } from './db'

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
