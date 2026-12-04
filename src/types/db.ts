import type { Database } from './database.types'

/**
 * Псевдонимы для часто используемых типов схемы.
 * Живут отдельно от `database.types.ts`, потому что тот файл генерируется.
 */

type PublicTables = Database['public']['Tables']

export type AppRole = Database['public']['Enums']['app_role']
export type TaskDifficulty = Database['public']['Enums']['task_difficulty']
export type TaskAnswerType = Database['public']['Enums']['task_answer_type']
export type PracticeStatus = Database['public']['Enums']['practice_status']
export type BlitzMatchKind = Database['public']['Enums']['blitz_match_kind']
export type BlitzMatchStatus = Database['public']['Enums']['blitz_match_status']

export type ProfileRow = PublicTables['profiles']['Row']
export type ProfileUpdate = PublicTables['profiles']['Update']
export type UserSettingsRow = PublicTables['user_settings']['Row']
export type UserRoleRow = PublicTables['user_roles']['Row']

export type TopicRow = PublicTables['topics']['Row']
export type TaskRow = PublicTables['tasks']['Row']
export type TaskTopicRow = PublicTables['task_topics']['Row']
export type TheorySectionRow = PublicTables['theory_sections']['Row']
export type TheoryArticleRow = PublicTables['theory_articles']['Row']
