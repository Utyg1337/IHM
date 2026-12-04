import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, CheckCircle2, Clock, Copy, Loader2, Trophy, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/common/PageHeader'
import { PageSkeleton } from '@/components/common/Skeletons'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { RichText } from '@/components/content/RichText'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  ANSWER_TYPE_HINTS,
  DIFFICULTY_BADGE,
  DIFFICULTY_LABELS,
} from '@/features/tasks/task-labels'
import { useBlitzRealtime } from '@/features/blitz/useBlitzRealtime'
import { queryKeys } from '@/services/queryKeys'
import {
  cancelBlitzMatch,
  fetchBlitzMatch,
  startBlitzMatch,
  submitBlitzAnswer,
} from '@/services/blitz.service'
import { toAppError } from '@/services/errors'
import { resolveAssetUrl } from '@/lib/assets'
import type {
  BlitzActiveRound,
  BlitzFinishedRound,
  BlitzMatch,
  BlitzPlayer,
} from '@/types/api'

export default function BlitzMatchPage() {
  const { matchId } = useParams<{ matchId: string }>()

  if (!matchId) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <EmptyState title="Матч не найден" />
      </div>
    )
  }

  return <BlitzMatchView key={matchId} matchId={matchId} />
}

function BlitzMatchView({ matchId }: { matchId: string }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const matchQuery = useQuery({
    queryKey: queryKeys.blitzMatch(matchId),
    queryFn: () => fetchBlitzMatch(matchId),
    refetchInterval: (query) => {
      const status = query.state.data?.status
      return status === 'completed' || status === 'cancelled' ? false : 1500
    },
  })

  const refresh = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: queryKeys.blitzMatch(matchId) })
    void queryClient.invalidateQueries({ queryKey: queryKeys.blitzMatches() })
  }, [matchId, queryClient])

  useBlitzRealtime(matchId, refresh)

  const startMutation = useMutation({
    mutationFn: () => startBlitzMatch(matchId),
    onSuccess: refresh,
    onError: (error) => toast.error(toAppError(error).message),
  })

  const cancelMutation = useMutation({
    mutationFn: () => cancelBlitzMatch(matchId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.blitzMatches() })
      navigate('/blitz')
    },
    onError: (error) => toast.error(toAppError(error).message),
  })

  if (matchQuery.isPending) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <PageSkeleton />
      </div>
    )
  }

  if (matchQuery.isError) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <PageHeader title="Матч Blitz" />
        <ErrorState
          title="Не удалось загрузить матч"
          description={toAppError(matchQuery.error).message}
          onRetry={() => void matchQuery.refetch()}
        />
      </div>
    )
  }

  const match = matchQuery.data

  if (!match) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <EmptyState
          title="Матч недоступен"
          description="Возможно, ссылка устарела или матч принадлежит другому игроку."
          action={
            <Link to="/blitz" className="text-primary text-sm font-medium hover:underline">
              Вернуться в Блиц
            </Link>
          }
        />
      </div>
    )
  }

  const me = match.players.find((player) => player.isMe) ?? null
  const opponent = match.players.find((player) => !player.isMe) ?? null

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10">
      <div className="space-y-4">
        <Link
          to="/blitz"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Лобби Блица
        </Link>
        <PageHeader
          title={
            match.status === 'waiting'
              ? 'Комната Blitz'
              : match.status === 'completed'
                ? 'Матч завершён'
                : 'Матч Blitz'
          }
          description={
            match.kind === 'private'
              ? 'Приватная комната: одинаковые задания и синхронные раунды.'
              : 'Быстрый матч: одинаковые задания и синхронные раунды.'
          }
        />
      </div>

      {match.status === 'cancelled' ? (
        <EmptyState
          title="Матч отменён"
          description="Создайте новую комнату или найдите соперника в быстром поиске."
          action={
            <Link to="/blitz" className="text-primary text-sm font-medium hover:underline">
              Вернуться в лобби
            </Link>
          }
        />
      ) : null}

      {match.status === 'waiting' ? (
        <WaitingRoom
          match={match}
          starting={startMutation.isPending}
          cancelling={cancelMutation.isPending}
          onStart={() => startMutation.mutate()}
          onCancel={() => cancelMutation.mutate()}
        />
      ) : null}

      {me && opponent && match.status !== 'waiting' && match.status !== 'cancelled' ? (
        <Scoreboard
          me={me}
          opponent={opponent}
          currentRound={match.currentRound}
          roundCount={match.roundCount}
        />
      ) : null}

      {match.status === 'completed' && me && opponent ? (
        <MatchResult me={me} opponent={opponent} />
      ) : null}

      {match.status === 'active' && match.activeRound ? (
        <ActiveRound
          key={match.activeRound.number}
          matchId={matchId}
          round={match.activeRound}
          roundCount={match.roundCount}
          roundSeconds={match.roundSeconds}
          onAnswered={refresh}
        />
      ) : null}

      {match.lastRound && match.status !== 'waiting' ? (
        <RoundResult round={match.lastRound} />
      ) : null}
    </div>
  )
}

function WaitingRoom({
  match,
  starting,
  cancelling,
  onStart,
  onCancel,
}: {
  match: BlitzMatch
  starting: boolean
  cancelling: boolean
  onStart: () => void
  onCancel: () => void
}) {
  const copyCode = async () => {
    if (!match.code) return
    try {
      await navigator.clipboard.writeText(match.code)
      toast.success('Код скопирован')
    } catch {
      toast.error('Не удалось скопировать код. Скопируйте его вручную.')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Ожидание второго игрока</CardTitle>
        <CardDescription>
          {match.isHost
            ? 'Отправьте код другу. Когда он присоединится, начните матч.'
            : 'Хозяин комнаты начнёт матч, как только будет готов.'}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {match.code ? (
          <div className="space-y-2">
            <p className="text-muted-foreground text-sm">Код комнаты</p>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-muted rounded-lg border px-4 py-2 font-mono text-2xl tracking-[0.3em]">
                {match.code}
              </span>
              <Button variant="outline" size="icon" aria-label="Скопировать код" onClick={copyCode}>
                <Copy aria-hidden="true" />
              </Button>
            </div>
          </div>
        ) : null}

        <div className="space-y-2">
          <p className="text-muted-foreground text-sm">Игроки</p>
          <ul className="space-y-2">
            {match.players.map((player) => (
              <li
                key={player.userId}
                className="flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm"
              >
                <span>
                  {player.displayName ?? player.username}
                  {player.isMe ? ' (вы)' : ''}
                </span>
                <Badge variant={player.online ? 'success' : 'outline'}>
                  {player.online ? 'В сети' : 'Ожидание'}
                </Badge>
              </li>
            ))}
            {match.players.length < 2 ? (
              <li className="text-muted-foreground flex items-center gap-2 rounded-lg border border-dashed px-3 py-2 text-sm">
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Ждём второго игрока…
              </li>
            ) : null}
          </ul>
        </div>

        <div className="flex flex-wrap gap-3">
          {match.isHost ? (
            <Button onClick={onStart} disabled={!match.canStart || starting}>
              {starting ? 'Начинаем…' : 'Начать матч'}
            </Button>
          ) : null}
          <Button variant="outline" onClick={onCancel} disabled={cancelling}>
            {cancelling ? 'Выходим…' : match.isHost ? 'Отменить комнату' : 'Покинуть комнату'}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function Scoreboard({
  me,
  opponent,
  currentRound,
  roundCount,
}: {
  me: BlitzPlayer
  opponent: BlitzPlayer
  currentRound: number
  roundCount: number
}) {
  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <PlayerScore player={me} label="Вы" />
        <PlayerScore player={opponent} label="Соперник" />
      </div>
      <p className="text-muted-foreground text-center text-sm">
        Раунд {Math.min(Math.max(currentRound, 1), roundCount)} из {roundCount}
      </p>
    </div>
  )
}

function PlayerScore({ player, label }: { player: BlitzPlayer; label: string }) {
  return (
    <div className="rounded-lg border p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-medium">
          {player.displayName ?? player.username}
        </span>
        <Badge variant={player.online ? 'success' : 'outline'}>
          {player.online ? 'В сети' : 'Не в сети'}
        </Badge>
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <span className="text-muted-foreground text-xs">{label}</span>
        <span className="text-2xl font-semibold tabular-nums">{player.score}</span>
      </div>
      <p className="text-muted-foreground text-xs">Верных ответов: {player.correctCount}</p>
    </div>
  )
}

function ActiveRound({
  matchId,
  round,
  roundCount,
  roundSeconds,
  onAnswered,
}: {
  matchId: string
  round: BlitzActiveRound
  roundCount: number
  roundSeconds: number
  onAnswered: () => void
}) {
  const secondsLeft = useSecondsLeft(round.endsAt)
  const [localAnswer, setLocalAnswer] = useState<{
    answer: string
    isCorrect: boolean
    points: number
  } | null>(null)

  const answerMutation = useMutation({
    mutationFn: (value: string) => submitBlitzAnswer(matchId, value),
    onSuccess: (result, value) => {
      setLocalAnswer({ answer: value, isCorrect: result.isCorrect, points: result.points })
      onAnswered()
    },
    onError: (error) => toast.error(toAppError(error).message),
  })

  const answered = round.myAnswer ?? localAnswer

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="secondary">
                Раунд {round.number} / {roundCount}
              </Badge>
              <Badge variant={DIFFICULTY_BADGE[round.task.difficulty]}>
                {DIFFICULTY_LABELS[round.task.difficulty]}
              </Badge>
              <Badge variant="outline">ЕГЭ № {round.task.taskNumber}</Badge>
            </div>
            <span className="text-muted-foreground flex items-center gap-1.5 text-sm">
              <Clock className="size-4" aria-hidden="true" />
              {secondsLeft === null ? '—' : `${secondsLeft} с`}
            </span>
          </div>
          <div className="bg-muted h-2 overflow-hidden rounded-full">
            <div
              className="bg-primary h-full transition-all"
              style={{
                width: `${
                  secondsLeft === null || roundSeconds <= 0
                    ? 0
                    : Math.max(0, Math.min(100, (secondsLeft / roundSeconds) * 100))
                }%`,
              }}
            />
          </div>
        </CardHeader>
        <CardContent>
          <RichText>{round.task.statementMd}</RichText>
          {round.task.imageUrl ? (
            <img
              src={resolveAssetUrl(round.task.imageUrl) ?? undefined}
              alt={`Иллюстрация к заданию ${round.task.taskNumber}`}
              className="mt-4 max-w-full rounded-lg border bg-white"
              loading="lazy"
            />
          ) : null}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Ответ</CardTitle>
          <CardDescription>{ANSWER_TYPE_HINTS[round.task.answerType]}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {answered ? (
            <div className="flex items-start gap-2 rounded-lg border p-3 text-sm">
              {answered.isCorrect ? (
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
              ) : (
                <XCircle className="text-destructive mt-0.5 size-4 shrink-0" aria-hidden="true" />
              )}
              <p>
                Ответ отправлен: <span className="font-medium">{answered.answer}</span>
                {answered.isCorrect
                  ? ` · +${answered.points} очков`
                  : ' · неверно. Ждём следующий раунд.'}
              </p>
            </div>
          ) : (
            <AnswerForm
              key={round.number}
              matchId={matchId}
              answerType={round.task.answerType}
              disabled={answerMutation.isPending}
              secondsLeft={secondsLeft}
              onSubmit={(value) => answerMutation.mutate(value)}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}

function AnswerForm({
  matchId,
  answerType,
  disabled,
  secondsLeft,
  onSubmit,
}: {
  matchId: string
  answerType: BlitzActiveRound['task']['answerType']
  disabled: boolean
  secondsLeft: number | null
  onSubmit: (value: string) => void
}) {
  const [answer, setAnswer] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = answer.trim()

    if (!value) {
      setValidationError('Введите ответ.')
      return
    }

    setValidationError(null)
    onSubmit(value)
  }

  if (secondsLeft !== null && secondsLeft <= 0) {
    return (
      <p className="text-muted-foreground text-sm">
        Время раунда истекло. Ждём следующий раунд…
      </p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="space-y-2">
        <Label htmlFor={`blitz-answer-${matchId}`}>Ваш ответ</Label>
        <Input
          id={`blitz-answer-${matchId}`}
          value={answer}
          onChange={(event) => {
            setAnswer(event.target.value)
            setValidationError(null)
          }}
          inputMode={answerType === 'text' ? 'text' : 'decimal'}
          autoComplete="off"
          disabled={disabled}
          aria-invalid={Boolean(validationError)}
        />
        {validationError ? <p className="text-destructive text-sm">{validationError}</p> : null}
      </div>
      <Button type="submit" disabled={disabled}>
        {disabled ? 'Отправляем…' : 'Ответить'}
      </Button>
    </form>
  )
}

function RoundResult({ round }: { round: BlitzFinishedRound }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Trophy className="size-5 text-amber-500" aria-hidden="true" />
          Итоги раунда {round.number}
        </CardTitle>
        <CardDescription>
          Вы: {round.myPoints} · соперник: {round.opponentPoints}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <dl className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-lg border p-3">
            <dt className="text-muted-foreground text-xs">Ваш ответ</dt>
            <dd className="mt-1 font-medium">{round.myAnswer?.answer ?? 'Нет ответа'}</dd>
          </div>
          <div className="rounded-lg border p-3">
            <dt className="text-muted-foreground text-xs">Ответ соперника</dt>
            <dd className="mt-1 font-medium">{round.opponentAnswer?.answer ?? 'Нет ответа'}</dd>
          </div>
        </dl>
        <p>
          Правильный ответ: <span className="font-semibold">{round.correctAnswer ?? '—'}</span>
        </p>
        {round.solutionMd ? (
          <details className="rounded-lg border p-3">
            <summary className="cursor-pointer text-sm font-medium">Показать решение</summary>
            <div className="mt-3">
              <RichText>{round.solutionMd}</RichText>
            </div>
          </details>
        ) : null}
      </CardContent>
    </Card>
  )
}

function MatchResult({ me, opponent }: { me: BlitzPlayer; opponent: BlitzPlayer }) {
  const outcome =
    me.score > opponent.score ? 'win' : me.score < opponent.score ? 'loss' : 'draw'
  const title =
    outcome === 'win' ? 'Победа!' : outcome === 'loss' ? 'Поражение' : 'Ничья'

  return (
    <Card
      className={
        outcome === 'win'
          ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-950/20'
          : undefined
      }
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="size-5 text-amber-500" aria-hidden="true" />
          {title}
        </CardTitle>
        <CardDescription>
          Итоговый счёт {me.score}:{opponent.score}. Матч сохранён в истории.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-3">
        <Link to="/blitz">
          <Button>Новый матч</Button>
        </Link>
        <Link to="/profile">
          <Button variant="outline">Открыть профиль</Button>
        </Link>
      </CardContent>
    </Card>
  )
}

/** Обратный отсчёт до серверного дедлайна раунда. */
function useSecondsLeft(endsAt: string | null): number | null {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!endsAt) return

    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [endsAt])

  if (!endsAt) return null
  return Math.max(0, Math.ceil((new Date(endsAt).getTime() - now) / 1000))
}
