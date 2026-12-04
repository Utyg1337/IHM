import type { Database } from './database.types'

/**
 * Псевдонимы для часто используемых типов схемы.
 * Живут отдельно от `database.types.ts`, потому что тот файл генерируется.
 */

type PublicTables = Database['public']['Tables']

export type AppRole = Database['public']['Enums']['app_role']
export type ProfileRow = PublicTables['profiles']['Row']
export type ProfileUpdate = PublicTables['profiles']['Update']
export type UserSettingsRow = PublicTables['user_settings']['Row']
export type UserRoleRow = PublicTables['user_roles']['Row']
