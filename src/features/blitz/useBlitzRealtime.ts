import { useEffect } from 'react'
import { getSupabase } from '@/lib/supabase'

/**
 * Подписка на изменения матча через Supabase Realtime.
 * Данные всё равно перезапрашиваются через RPC: Realtime лишь ускоряет
 * обновление счёта и состава игроков.
 */
export function useBlitzRealtime(matchId: string | null, onChange: () => void) {
  useEffect(() => {
    if (!matchId) return

    const client = getSupabase()
    const channel = client
      .channel(`blitz-match-${matchId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'blitz_matches',
          filter: `id=eq.${matchId}`,
        },
        onChange,
      )
      .subscribe()

    return () => {
      void client.removeChannel(channel)
    }
  }, [matchId, onChange])
}
