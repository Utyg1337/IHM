import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  Flame,
  Loader2,
  Send,
  Sparkles,
  Swords,
  Target,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/common/PageHeader'
import { PageSkeleton } from '@/components/common/Skeletons'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { RichText } from '@/components/content/RichText'
import { DraftPanel } from '@/features/draft/DraftPanel'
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
import { useBlitzSound } from '@/features/blitz/useBlitzSound'
import { playCorrectSound, playWrongSound } from '@/features/blitz/sound'
import { useAuth } from '@/features/auth/auth-context'
import { queryKeys } from '@/services/queryKeys'
import {
  cancelBlitzMatch,
  fetchBlitzMatch,
  startBlitzMatch,
  submitBlitzAnswer,
} from '@/services/blitz.service'
import { toAppError } from '@/services/errors'
import { resolveAssetUrl } from '@/lib/assets'
import { cn } from '@/lib/utils'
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
  const { user } = useAuth()
  const { enabled: soundEnabled, toggle: toggleSound } = useBlitzSound(user?.id ?? null)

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
  const isActive = match.status === 'active'

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 px-4 py-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/blitz"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Лобби Блица
        </Link>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-1.5"
          aria-pressed={soundEnabled}
          onClick={toggleSound}
        >
          {soundEnabled ? (
            <Volume2 aria-hidden="true" />
          ) : (
            <VolumeX aria-hidden="true" />
          )}
          {soundEnabled ? 'Звук включён' : 'Звук выключен'}
        </Button>
      </div>

      <PageHeader
        title={isActive ? 'Арена Блица' : match.status === 'completed' ? 'Матч завершён' : 'Комната Blitz'}
        description={
          isActive
            ? 'Один ответ на раунд. Точность и скорость приносят очки.'
            : match.kind === 'private'
              ? 'Приватная комната: одинаковые задания и синхронные раунды.'
              : 'Быстрый матч: одинаковые задания и синхронные раунды.'
        }
      />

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

      {isActive && match.activeRound ? (
        <div className="arena-shell">
          <ActiveRound
            key={match.activeRound.number}
            matchId={matchId}
            round={match.activeRound}
            roundCount={match.roundCount}
            roundSeconds={match.roundSeconds}
            soundEnabled={soundEnabled}
            onAnswered={refresh}
          />
        </div>
      ) : null}

      {isActive && !match.activeRound ? (
        <Card>
          <CardContent className="text-muted-foreground flex items-center gap-2 p-6 text-sm">
            <Loader2 className="text-primary size-4 animate-spin" aria-hidden="true" />
            Готовим следующий раунд…
          </CardContent>
        </Card>
      ) : null}

      {!isActive && match.lastRound && match.status !== 'waiting' ? (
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
        <CardTitle className="flex items-center gap-2">
          <Swords className="text-primary size-5" aria-hidden="true" />
          Ожидание второго игрока
        </CardTitle>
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
              <span className="rounded-xl border border-primary/30 bg-primary/10 px-4 py-2 font-mono text-2xl tracking-[0.3em] text-primary">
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
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-3 py-2.5 text-sm"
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
              <li className="text-muted-foreground flex items-center gap-2 rounded-xl border border-dashed border-white/12 px-3 py-2.5 text-sm">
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
  const round = Math.min(Math.max(currentRound, 1), roundCount)

  return (
    <div className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <PlayerScore player={me} label="Вы" highlight />
        <PlayerScore player={opponent} label="Соперник" />
      </div>
      <div className="flex items-center justify-center gap-2" aria-label={`Раунд ${round} из ${roundCount}`}>
        {Array.from({ length: roundCount }, (_, index) => (
          <span
            key={index}
            className={cn(
              'h-1.5 rounded-full transition-all',
              index + 1 < round
                ? 'bg-primary/55 w-6'
                : index + 1 === round
                  ? 'bg-primary w-9 shadow-[0_0_14px_rgba(124,156,255,0.65)]'
                  : 'w-6 bg-white/12',
            )}
          />
        ))}
        <span className="text-muted-foreground ml-1 text-xs">
          {round}/{roundCount}
        </span>
      </div>
    </div>
  )
}

function PlayerScore({
  player,
  label,
  highlight = false,
}: {
  player: BlitzPlayer
  label: string
  highlight?: boolean
}) {
  const errors = Math.max(0, player.answeredCount - player.correctCount)
  const initial = (player.displayName ?? player.username).slice(0, 1).toUpperCase()

  return (
    <div
      className={cn(
        'rounded-2xl border p-4',
        highlight
          ? 'border-primary/35 bg-[linear-gradient(140deg,rgba(124,156,255,0.14),rgba(13,23,48,0.9))]'
          : 'border-white/10 bg-white/[0.025]',
      )}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            'flex size-9 shrink-0 items-center justify-center rounded-xl text-sm font-semibold',
            highlight
              ? 'bg-primary/25 text-primary'
              : 'bg-white/[0.07] text-muted-foreground',
          )}
          aria-hidden="true"
        >
          {initial}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-sm font-medium">
              {player.displayName ?? player.username}
            </span>
            <Badge variant={player.online ? 'success' : 'outline'} className="shrink-0">
              {player.online ? 'В сети' : 'Не в сети'}
            </Badge>
          </div>
          <p className="text-muted-foreground text-xs">{label}</p>
        </div>
        <span className="text-2xl font-semibold tabular-nums">{player.score}</span>
      </div>
      <dl className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-white/[0.035] px-2 py-1.5">
          <dt className="text-muted-foreground">Верно</dt>
          <dd className="mt-0.5 font-semibold text-emerald-300">{player.correctCount}</dd>
        </div>
        <div className="rounded-lg bg-white/[0.035] px-2 py-1.5">
          <dt className="text-muted-foreground">Ошибки</dt>
          <dd className="mt-0.5 font-semibold text-red-300">{errors}</dd>
        </div>
        <div className="rounded-lg bg-white/[0.035] px-2 py-1.5">
          <dt className="text-muted-foreground">Серия</dt>
          <dd className="mt-0.5 font-semibold text-amber-300">{player.currentStreak}</dd>
        </div>
      </dl>
    </div>
  )
}

type LocalAnswer = {
  answer: string
  isCorrect: boolean
  points: number
}

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const listener = () => setReduced(media.matches)
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [])

  return reduced
}

function ActiveRound({
  matchId,
  round,
  roundCount,
  roundSeconds,
  soundEnabled,
  onAnswered,
}: {
  matchId: string
  round: BlitzActiveRound
  roundCount: number
  roundSeconds: number
  soundEnabled: boolean
  onAnswered: () => void
}) {
  const secondsLeft = useSecondsLeft(round.endsAt)
  const reducedMotion = useReducedMotion()
  const [localAnswer, setLocalAnswer] = useState<LocalAnswer | null>(null)
  const [leaving, setLeaving] = useState<'correct' | 'wrong' | null>(null)
  const [settled, setSettled] = useState(Boolean(round.myAnswer))
  const settleTimer = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (settleTimer.current !== null) window.clearTimeout(settleTimer.current)
    }
  }, [])

  const answerMutation = useMutation({
    mutationFn: (value: string) => submitBlitzAnswer(matchId, value),
    onSuccess: (result, value) => {
      const answer: LocalAnswer = {
        answer: value,
        isCorrect: result.isCorrect,
        points: result.points,
      }
      setLocalAnswer(answer)
      setLeaving(result.isCorrect ? 'correct' : 'wrong')
      if (soundEnabled) {
        if (result.isCorrect) playCorrectSound()
        else playWrongSound()
      }
      onAnswered()
      settleTimer.current = window.setTimeout(
        () => {
          setLeaving(null)
          setSettled(true)
        },
        reducedMotion ? 220 : 780,
      )
    },
    onError: (error) => toast.error(toAppError(error).message),
  })

  const answered = round.myAnswer ?? localAnswer
  const answerLocked = Boolean(answered) || answerMutation.isPending || Boolean(leaving)
  const timeExpired = secondsLeft !== null && secondsLeft <= 0
  const progress =
    secondsLeft === null || roundSeconds <= 0
      ? 0
      : Math.max(0, Math.min(100, (secondsLeft / roundSeconds) * 100))
  const urgent = secondsLeft !== null && secondsLeft <= 5

  if (answered && settled) {
    return (
      <RoundWaiting
        answered={answered}
        taskSlug={round.task.slug}
        taskNumber={round.task.taskNumber}
        secondsLeft={secondsLeft}
      />
    )
  }

  return (
    <Card
      className={cn(
        'blitz-card rounded-3xl border-white/12',
        leaving === 'correct' && 'blitz-card--correct blitz-feedback-correct',
        leaving === 'wrong' && 'blitz-card--wrong blitz-feedback-wrong',
      )}
    >
      <CardHeader className="gap-4 px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="gap-1.5">
              <Swords className="size-3.5" aria-hidden="true" />
              Раунд {round.number} / {roundCount}
            </Badge>
            <Badge variant={DIFFICULTY_BADGE[round.task.difficulty]}>
              {DIFFICULTY_LABELS[round.task.difficulty]}
            </Badge>
            <Badge variant="outline">ЕГЭ № {round.task.taskNumber}</Badge>
            {round.task.category ? (
              <Badge variant="default">{round.task.category}</Badge>
            ) : null}
          </div>
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-sm tabular-nums',
              urgent
                ? 'border-red-400/30 bg-red-500/10 text-red-300'
                : 'border-white/10 bg-white/[0.04] text-muted-foreground',
            )}
          >
            <Clock className="size-4" aria-hidden="true" />
            {secondsLeft === null ? '—' : `${secondsLeft} с`}
          </span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
          <div
            className={cn(
              'h-full rounded-full transition-all duration-500',
              urgent
                ? 'bg-gradient-to-r from-red-400 to-rose-500'
                : 'bg-gradient-to-r from-sky-400 via-primary to-violet-400',
            )}
            style={{ width: `${progress}%` }}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-6 px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="space-y-4">
          <div className="text-muted-foreground flex items-center gap-1.5 text-xs uppercase tracking-[0.16em]">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Условие
          </div>
          <div className="text-[15px] leading-8 sm:text-base">
            <RichText>{round.task.statementMd}</RichText>
          </div>
          {round.task.imageUrl ? (
            <img
              src={resolveAssetUrl(round.task.imageUrl) ?? undefined}
              alt={`Иллюстрация к заданию ${round.task.taskNumber}`}
              className="max-w-full rounded-xl border border-white/10 bg-white"
              loading="lazy"
            />
          ) : null}
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/15 p-4 sm:p-5">
          {timeExpired && !answered ? (
            <div className="flex items-center gap-2 text-sm text-red-300">
              <Clock className="size-4" aria-hidden="true" />
              Время раунда истекло. Ждём следующий раунд…
            </div>
          ) : answered ? (
            <div className="flex items-center gap-2 text-sm">
              {answered.isCorrect ? (
                <>
                  <CheckCircle2 className="size-5 text-emerald-300" aria-hidden="true" />
                  <span>
                    Верно! <span className="font-semibold">+{answered.points}</span> очков
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="size-5 text-red-300" aria-hidden="true" />
                  <span>Ответ отправлен. Ждём следующий раунд.</span>
                </>
              )}
            </div>
          ) : (
            <AnswerForm
              key={round.number}
              answerType={round.task.answerType}
              disabled={answerLocked}
              onSubmit={(value) => answerMutation.mutate(value)}
            />
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <DraftPanel
              taskKey={`task:${round.task.slug}`}
              title={`Черновик · задание ${round.task.taskNumber}`}
              description="Решайте прямо во время раунда: лист сохранится автоматически."
            />
            {!answered && !timeExpired ? (
              <span className="text-muted-foreground text-xs">
                Один ответ за раунд · {DIFFICULTY_LABELS[round.task.difficulty].toLowerCase()}
              </span>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function RoundWaiting({
  answered,
  taskSlug,
  taskNumber,
  secondsLeft,
}: {
  answered: LocalAnswer
  taskSlug: string
  taskNumber: number
  secondsLeft: number | null
}) {
  return (
    <Card className="blitz-card rounded-3xl">
      <CardContent className="flex flex-col items-center gap-4 px-6 py-10 text-center">
        <span
          className={cn(
            'flex size-16 items-center justify-center rounded-2xl border',
            answered.isCorrect
              ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300 shadow-[0_0_45px_-10px_rgba(52,211,153,0.7)]'
              : 'border-red-400/30 bg-red-400/10 text-red-300 shadow-[0_0_45px_-10px_rgba(242,84,125,0.65)]',
          )}
        >
          {answered.isCorrect ? (
            <CheckCircle2 className="size-8" aria-hidden="true" />
          ) : (
            <XCircle className="size-8" aria-hidden="true" />
          )}
        </span>

        <div className="space-y-1">
          <h2 className="text-xl font-semibold">
            {answered.isCorrect ? 'Верный ответ!' : 'Ответ неверный'}
          </h2>
          <p className="text-muted-foreground text-sm">
            Ваш ответ: <span className="text-foreground font-medium">{answered.answer}</span>
            {answered.isCorrect ? ` · +${answered.points} очков` : ''}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {secondsLeft !== null && secondsLeft > 0 ? (
            <Badge variant="outline" className="gap-1.5 py-1">
              <Clock className="size-3.5" aria-hidden="true" />
              Следующий раунд через {secondsLeft} с
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1.5 py-1">
              <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
              Готовим следующий раунд…
            </Badge>
          )}
        </div>

        <DraftPanel
          taskKey={`task:${taskSlug}`}
          title={`Черновик · задание ${taskNumber}`}
          description="Можно вернуться к записям, пока ждём следующий раунд."
        />
      </CardContent>
    </Card>
  )
}

function AnswerForm({
  answerType,
  disabled,
  onSubmit,
}: {
  answerType: BlitzActiveRound['task']['answerType']
  disabled: boolean
  onSubmit: (value: string) => void
}) {
  const [answer, setAnswer] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (disabled) return
    const value = answer.trim()

    if (!value) {
      setValidationError('Введите ответ.')
      return
    }

    setValidationError(null)
    onSubmit(value)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="space-y-2">
        <Label htmlFor="blitz-answer" className="text-xs uppercase tracking-[0.14em]">
          Ваш ответ
        </Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="blitz-answer"
            value={answer}
            onChange={(event) => {
              setAnswer(event.target.value)
              setValidationError(null)
            }}
            inputMode={answerType === 'text' ? 'text' : 'decimal'}
            autoComplete="off"
            autoFocus
            disabled={disabled}
            aria-invalid={Boolean(validationError)}
            aria-describedby={validationError ? 'blitz-answer-error' : undefined}
            className="h-12 border-white/15 bg-white/[0.055] text-base sm:flex-1"
            placeholder="Введите ответ"
          />
          <Button type="submit" size="lg" disabled={disabled} className="sm:min-w-36">
            <Send aria-hidden="true" />
            {disabled ? 'Отправляем…' : 'Ответить'}
          </Button>
        </div>
        {validationError ? (
          <p id="blitz-answer-error" className="text-destructive text-sm">
            {validationError}
          </p>
        ) : null}
        <p className="text-muted-foreground text-xs">{ANSWER_TYPE_HINTS[answerType]}</p>
      </div>
    </form>
  )
}

function RoundResult({ round }: { round: BlitzFinishedRound }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Trophy className="size-5 text-amber-300" aria-hidden="true" />
          Итоги раунда {round.number}
        </CardTitle>
        <CardDescription>
          Вы: {round.myPoints} · соперник: {round.opponentPoints}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <dl className="grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
            <dt className="text-muted-foreground text-xs">Ваш ответ</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-medium">
              {round.myAnswer?.isCorrect ? (
                <CheckCircle2 className="size-4 text-emerald-300" aria-hidden="true" />
              ) : null}
              {round.myAnswer?.answer ?? 'Нет ответа'}
            </dd>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3">
            <dt className="text-muted-foreground text-xs">Ответ соперника</dt>
            <dd className="mt-1 flex items-center gap-1.5 font-medium">
              {round.opponentAnswer?.isCorrect ? (
                <CheckCircle2 className="size-4 text-emerald-300" aria-hidden="true" />
              ) : null}
              {round.opponentAnswer?.answer ?? 'Нет ответа'}
            </dd>
          </div>
        </dl>
        <p>
          Правильный ответ: <span className="font-semibold">{round.correctAnswer ?? '—'}</span>
        </p>
        {round.solutionMd ? (
          <details className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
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
  const icon =
    outcome === 'win' ? (
      <Trophy className="size-6 text-amber-300" aria-hidden="true" />
    ) : outcome === 'loss' ? (
      <Target className="size-6 text-red-300" aria-hidden="true" />
    ) : (
      <Flame className="size-6 text-primary" aria-hidden="true" />
    )

  return (
    <Card
      className={cn(
        outcome === 'win' &&
          'border-emerald-400/30 bg-[linear-gradient(140deg,rgba(52,211,153,0.12),rgba(13,23,48,0.9))]',
      )}
    >
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          {icon}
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
