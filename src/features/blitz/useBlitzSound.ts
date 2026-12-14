import { useCallback, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { fetchUserSettings, updateUserSettings } from '@/services/profile.service'
import { queryKeys } from '@/services/queryKeys'
import { toAppError } from '@/services/errors'
import type { UserSettings } from '@/types/api'

const STORAGE_KEY = 'ege:blitz-sound:v1'

function readLocalPreference(): boolean {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    return raw === null ? true : raw === 'on'
  } catch {
    return true
  }
}

function writeLocalPreference(enabled: boolean) {
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off')
  } catch {
    // Настройка останется только на время сессии.
  }
}

/** Звук Блица: локальная настройка + синхронизация с профилем, если пользователь вошёл. */
export function useBlitzSound(userId: string | null) {
  const queryClient = useQueryClient()
  const [localEnabled, setLocalEnabled] = useState(readLocalPreference)

  const settingsQuery = useQuery({
    queryKey: queryKeys.userSettings(userId ?? 'anonymous'),
    queryFn: () => fetchUserSettings(userId as string),
    enabled: Boolean(userId),
    staleTime: 5 * 60 * 1000,
    retry: false,
  })

  const enabled = settingsQuery.data ? settingsQuery.data.blitzSound : localEnabled

  const updateMutation = useMutation({
    mutationFn: (next: boolean) => updateUserSettings(userId as string, { blitzSound: next }),
    onSuccess: (settings) => {
      if (userId) queryClient.setQueryData(queryKeys.userSettings(userId), settings)
    },
    onError: (error, next) => {
      const previous = !next
      writeLocalPreference(previous)
      setLocalEnabled(previous)
      if (userId) {
        queryClient.setQueryData<UserSettings | undefined>(
          queryKeys.userSettings(userId),
          (old) => (old ? { ...old, blitzSound: previous } : old),
        )
      }
      toast.error(toAppError(error).message)
    },
  })

  const toggle = useCallback(() => {
    const next = !enabled
    writeLocalPreference(next)
    setLocalEnabled(next)
    if (!userId) return
    queryClient.setQueryData<UserSettings | undefined>(
      queryKeys.userSettings(userId),
      (old) => (old ? { ...old, blitzSound: next } : old),
    )
    updateMutation.mutate(next)
  }, [enabled, queryClient, updateMutation, userId])

  return { enabled, toggle, syncing: updateMutation.isPending }
}
