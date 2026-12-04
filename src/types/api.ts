import type { AppRole } from './database.types'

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
