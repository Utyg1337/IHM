import { getSupabase } from '@/lib/supabase'
import { toAppError } from './errors'
import type { Profile, ProfileInput, ThemeMode, UserRole, UserSettings } from '@/types/api'
import type { ProfileRow, ProfileUpdate, UserSettingsRow } from '@/types/db'

const THEMES: ThemeMode[] = ['light', 'dark', 'system']

function mapProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    grade: row.grade,
    createdAt: row.created_at,
  }
}

function mapSettings(row: UserSettingsRow): UserSettings {
  const theme = THEMES.find((value) => value === row.theme) ?? 'system'

  return {
    theme,
    blitzSound: row.blitz_sound,
    emailNotifications: row.email_notifications,
  }
}

export async function fetchProfile(userId: string): Promise<Profile> {
  const { data, error } = await getSupabase()
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw toAppError(error)
  return mapProfile(data)
}

export async function updateProfile(
  userId: string,
  input: Partial<ProfileInput>,
): Promise<Profile> {
  const patch: ProfileUpdate = {}

  if (input.username !== undefined) patch.username = input.username.trim()
  if (input.displayName !== undefined) patch.display_name = input.displayName?.trim() || null
  if (input.grade !== undefined) patch.grade = input.grade

  const { data, error } = await getSupabase()
    .from('profiles')
    .update(patch)
    .eq('id', userId)
    .select('*')
    .single()

  if (error) throw toAppError(error)
  return mapProfile(data)
}

export async function fetchUserSettings(userId: string): Promise<UserSettings> {
  const { data, error } = await getSupabase()
    .from('user_settings')
    .select('*')
    .eq('user_id', userId)
    .single()

  if (error) throw toAppError(error)
  return mapSettings(data)
}

export async function updateUserSettings(
  userId: string,
  patch: { blitzSound?: boolean },
): Promise<UserSettings> {
  const update: { blitz_sound?: boolean } = {}

  if (patch.blitzSound !== undefined) update.blitz_sound = patch.blitzSound

  const { data, error } = await getSupabase()
    .from('user_settings')
    .update(update)
    .eq('user_id', userId)
    .select('*')
    .single()

  if (error) throw toAppError(error)
  return mapSettings(data)
}

export async function fetchUserRoles(userId: string): Promise<UserRole[]> {
  const { data, error } = await getSupabase()
    .from('user_roles')
    .select('role')
    .eq('user_id', userId)

  if (error) throw toAppError(error)
  return data.map((row) => row.role)
}

export async function isUsernameAvailable(username: string): Promise<boolean> {
  const { data, error } = await getSupabase().rpc('is_username_available', {
    candidate: username,
  })

  if (error) throw toAppError(error)
  return data === true
}
