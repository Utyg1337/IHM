/** Ключи кэша TanStack Query. Держим в одном месте, чтобы не расходились. */
import type { TaskDifficulty } from '@/types/db'

export type TaskSearchKey = {
  query: string
  taskNumber: number | null
  topicSlug: string | null
  difficulty: TaskDifficulty | null
  page: number
  pageSize: number
}

export const queryKeys = {
  profile: (userId: string) => ['profile', userId] as const,
  userSettings: (userId: string) => ['user-settings', userId] as const,
  userRoles: (userId: string) => ['user-roles', userId] as const,
  topics: () => ['topics'] as const,
  taskSearch: (filters: TaskSearchKey) => ['tasks', filters] as const,
  task: (slug: string) => ['task', slug] as const,
  theorySections: () => ['theory-sections'] as const,
  theorySection: (slug: string) => ['theory-section', slug] as const,
  theoryArticle: (sectionSlug: string, articleSlug: string) =>
    ['theory-article', sectionSlug, articleSlug] as const,
  practiceSession: (sessionId: string) => ['practice-session', sessionId] as const,
  practiceStats: () => ['practice-stats'] as const,
  practiceSessions: () => ['practice-sessions'] as const,
  blitzMatch: (matchId: string) => ['blitz-match', matchId] as const,
  blitzMatches: () => ['blitz-matches'] as const,
  blitzQueue: () => ['blitz-queue'] as const,
  statisticsOverview: () => ['statistics-overview'] as const,
  statisticsTaskNumbers: () => ['statistics-task-numbers'] as const,
  achievements: () => ['achievements'] as const,
}
