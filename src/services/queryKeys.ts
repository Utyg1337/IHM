/** Ключи кэша TanStack Query. Держим в одном месте, чтобы не расходились. */
export const queryKeys = {
  profile: (userId: string) => ['profile', userId] as const,
  userSettings: (userId: string) => ['user-settings', userId] as const,
  userRoles: (userId: string) => ['user-roles', userId] as const,
}
