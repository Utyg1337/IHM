import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Loader2, Plus, Users } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/common/PageHeader'
import { ErrorState } from '@/components/common/ErrorState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { queryKeys } from '@/services/queryKeys'
import {
  createBlitzRoom,
  enterBlitzQueue,
  fetchMyBlitzMatches,
  joinBlitzRoom,
  leaveBlitzQueue,
} from '@/services/blitz.service'
import { toAppError } from '@/services/errors'
import type { BlitzMatchResult, BlitzMatchSummary } from '@/types/api'

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const RESULT_LABELS: Record<BlitzMatchResult, string> = {
  win: 'Победа',
  loss: 'Поражение',
  draw: 'Ничья',
  in_progress: 'Идёт',
}

const RESULT_BADGES: Record<BlitzMatchResult, 'success' | 'danger' | 'outline' | 'warning'> = {
  win: 'success',
  loss: 'danger',
  draw: 'outline',
  in_progress: 'warning',
}

export default function BlitzLobbyPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [searching, setSearching] = useState(false)
  const [roomCode, setRoomCode] = useState('')

  const matchesQuery = useQuery({
    queryKey: queryKeys.blitzMatches(),
    queryFn: () => fetchMyBlitzMatches(6),
  })

  const queueQuery = useQuery({
    queryKey: queryKeys.blitzQueue(),
    queryFn: enterBlitzQueue,
    enabled: searching,
    refetchInterval: searching ? 2000 : false,
    retry: false,
  })

  // Покидая лобби, снимаемся с очереди, чтобы не занимать место соперника.
  useEffect(() => {
    if (!searching) return

    return () => {
      void leaveBlitzQueue().catch(() => undefined)
    }
  }, [searching])

  const cancelSearchMutation = useMutation({
    mutationFn: leaveBlitzQueue,
    onSuccess: () => {
      setSearching(false)
      queryClient.removeQueries({ queryKey: queryKeys.blitzQueue() })
    },
    onError: (error) => toast.error(toAppError(error).message),
  })

  const createRoomMutation = useMutation({
    mutationFn: createBlitzRoom,
    onSuccess: (room) => navigate(`/blitz/match/${room.matchId}`),
    onError: (error) => toast.error(toAppError(error).message),
  })

  const joinRoomMutation = useMutation({
    mutationFn: (code: string) => joinBlitzRoom(code),
    onSuccess: (matchId) => navigate(`/blitz/match/${matchId}`),
    onError: (error) => toast.error(toAppError(error).message),
  })

  const handleJoinRoom = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const code = roomCode.trim()
    if (code.length < 6) {
      toast.error('Код комнаты состоит из 6 символов')
      return
    }
    joinRoomMutation.mutate(code)
  }

  if (queueQuery.data) {
    return <Navigate to={`/blitz/match/${queueQuery.data}`} replace />
  }

  const matches = matchesQuery.data ?? []
  const activeMatch = matches.find(
    (match) => match.status === 'waiting' || match.status === 'active',
  )
  const history = matches.filter((match) => match.status === 'completed')

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10">
      <PageHeader
        title="Блиц"
        description="Соревновательный режим: одинаковые задания, синхронные раунды и счёт на сервере. Побеждает тот, кто ответит точнее и быстрее."
      />

      {activeMatch ? (
        <Card className="border-primary/30 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="text-primary size-5" aria-hidden="true" />
              {activeMatch.status === 'waiting' ? 'Комната ждёт соперника' : 'Матч уже идёт'}
            </CardTitle>
            <CardDescription>
              {activeMatch.opponentName !== 'Соперник'
                ? `Соперник: ${activeMatch.opponentName}`
                : 'Соперник пока не присоединился'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link to={`/blitz/match/${activeMatch.id}`}>
              <Button>{activeMatch.status === 'waiting' ? 'Открыть комнату' : 'Вернуться в матч'}</Button>
            </Link>
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Быстрый поиск</CardTitle>
            <CardDescription>
              Подберём соперника из очереди. Раундов: 5, по 30 секунд на ответ.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {searching ? (
              <>
                <div className="flex items-center gap-2 text-sm">
                  <Loader2 className="text-primary size-4 animate-spin" aria-hidden="true" />
                  <span>Ищем соперника…</span>
                </div>
                <Button
                  variant="outline"
                  onClick={() => cancelSearchMutation.mutate()}
                  disabled={cancelSearchMutation.isPending}
                >
                  Отменить поиск
                </Button>
              </>
            ) : (
              <Button onClick={() => setSearching(true)}>
                <Users aria-hidden="true" />
                Найти игру
              </Button>
            )}

            {queueQuery.isError ? (
              <ErrorState
                title="Не удалось начать поиск"
                description={toAppError(queueQuery.error).message}
              />
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Приватная комната</CardTitle>
            <CardDescription>
              Создайте комнату и отправьте другу код из 6 символов.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              variant="outline"
              onClick={() => createRoomMutation.mutate()}
              disabled={createRoomMutation.isPending}
            >
              <Plus aria-hidden="true" />
              {createRoomMutation.isPending ? 'Создаём…' : 'Создать комнату'}
            </Button>

            <form onSubmit={handleJoinRoom} className="space-y-2">
              <Label htmlFor="room-code">Код комнаты</Label>
              <div className="flex gap-2">
                <Input
                  id="room-code"
                  value={roomCode}
                  onChange={(event) => setRoomCode(event.target.value.toUpperCase())}
                  placeholder="A1B2C3"
                  maxLength={6}
                  autoComplete="off"
                  className="font-mono tracking-widest uppercase"
                />
                <Button
                  type="submit"
                  variant="secondary"
                  disabled={joinRoomMutation.isPending || roomCode.trim().length < 6}
                >
                  {joinRoomMutation.isPending ? 'Входим…' : 'Войти'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Последние матчи</CardTitle>
          <CardDescription>История результатов и счёт ваших встреч.</CardDescription>
        </CardHeader>
        <CardContent>
          {matchesQuery.isPending ? (
            <p className="text-muted-foreground text-sm">Загружаем матчи…</p>
          ) : matchesQuery.isError ? (
            <ErrorState
              title="Не удалось загрузить матчи"
              description={toAppError(matchesQuery.error).message}
              onRetry={() => void matchesQuery.refetch()}
            />
          ) : history.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              Завершённых матчей пока нет. Сыграйте первую игру.
            </p>
          ) : (
            <ul className="divide-y">
              {history.map((match) => (
                <MatchHistoryRow key={match.id} match={match} />
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function MatchHistoryRow({ match }: { match: BlitzMatchSummary }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 py-3">
      <div className="min-w-0 space-y-1">
        <Link to={`/blitz/match/${match.id}`} className="text-sm font-medium hover:underline">
          {dateFormatter.format(new Date(match.playedAt))}
        </Link>
        <p className="text-muted-foreground text-xs">
          {match.kind === 'private' ? 'Приватная комната' : 'Быстрый поиск'} · счёт{' '}
          {match.myScore}:{match.opponentScore}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="outline">{match.opponentName}</Badge>
        <Badge variant={RESULT_BADGES[match.result]}>{RESULT_LABELS[match.result]}</Badge>
      </div>
    </li>
  )
}
