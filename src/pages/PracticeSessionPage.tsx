import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, Flag, XCircle } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/common/PageHeader'
import { PageSkeleton } from '@/components/common/Skeletons'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { RichText } from '@/components/content/RichText'
import { DraftPanel } from '@/features/draft/DraftPanel'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  ANSWER_TYPE_HINTS,
  DIFFICULTY_BADGE,
  DIFFICULTY_LABELS,
} from '@/features/tasks/task-labels'
import { queryKeys } from '@/services/queryKeys'
import {
  fetchPracticeSession,
  finishPracticeSession,
  submitPracticeAnswer,
} from '@/services/practice.service'
import { revealTaskAnswer } from '@/services/tasks.service'
import { toAppError } from '@/services/errors'
import { resolveAssetUrl } from '@/lib/assets'
import type { PracticeAnswerResult, PracticeSession, PracticeTask } from '@/types/api'

export default function PracticeSessionPage() {
  const { sessionId } = useParams<{ sessionId: string }>()

  if (!sessionId) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <EmptyState title="Сессия не найдена" />
      </div>
    )
  }

  return <PracticeSessionView key={sessionId} sessionId={sessionId} />
}

function PracticeSessionView({ sessionId }: { sessionId: string }) {
  const queryClient = useQueryClient()
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null)

  const sessionQuery = useQuery({
    queryKey: queryKeys.practiceSession(sessionId),
    queryFn: () => fetchPracticeSession(sessionId),
  })

  const finishMutation = useMutation({
    mutationFn: () => finishPracticeSession(sessionId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.practiceSession(sessionId) })
      void queryClient.invalidateQueries({ queryKey: queryKeys.practiceStats() })
      void queryClient.invalidateQueries({ queryKey: queryKeys.practiceSessions() })
      toast.success('Сессия завершена')
    },
    onError: (error) => toast.error(toAppError(error).message),
  })

  if (sessionQuery.isPending) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-10">
        <PageSkeleton />
      </div>
    )
  }

  if (sessionQuery.isError) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <PageHeader title="Тренировка" />
        <ErrorState
          title="Не удалось загрузить сессию"
          description={toAppError(sessionQuery.error).message}
          onRetry={() => void sessionQuery.refetch()}
        />
      </div>
    )
  }

  const session = sessionQuery.data

  if (!session) {
    return (
      <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10">
        <EmptyState
          title="Сессия не найдена"
          description="Возможно, ссылка устарела или сессия принадлежит другому аккаунту."
          action={
            <Link to="/practice" className="text-primary text-sm font-medium hover:underline">
              Начать новую тренировку
            </Link>
          }
        />
      </div>
    )
  }

  const handleAnswered = (taskId: string, result: PracticeAnswerResult) => {
    // Запоминаем задание, чтобы после ответа не перескакивать на следующее:
    // пользователь должен успеть прочитать решение.
    setActiveTaskId(taskId)

    // Сразу показываем новый прогресс, не дожидаясь повторной загрузки сессии.
    queryClient.setQueryData<PracticeSession | null>(
      queryKeys.practiceSession(sessionId),
      (current) => {
        if (!current) return current

        return {
          ...current,
          solvedCount: result.solvedCount,
          taskCount: result.taskCount,
          status: result.sessionCompleted ? 'completed' : current.status,
          completedAt: result.sessionCompleted
            ? (current.completedAt ?? new Date().toISOString())
            : current.completedAt,
          tasks: current.tasks.map((task) =>
            task.taskId === taskId && result.isCorrect
              ? {
                  ...task,
                  isCorrect: true,
                  attempts: result.alreadySolved ? task.attempts : task.attempts + 1,
                  solutionMd: result.solutionMd ?? task.solutionMd,
                  correctAnswer: result.correctAnswer ?? task.correctAnswer,
                }
              : task,
          ),
        }
      },
    )

    void queryClient.invalidateQueries({ queryKey: queryKeys.practiceSession(sessionId) })
    void queryClient.invalidateQueries({ queryKey: queryKeys.practiceStats() })
    void queryClient.invalidateQueries({ queryKey: queryKeys.practiceSessions() })
  }

  const handleFinish = () => {
    if (finishMutation.isPending) return
    if (!window.confirm('Завершить сессию? Нерешённые задания останутся недоступны в этой сессии.')) {
      return
    }
    finishMutation.mutate()
  }

  const fallbackTask =
    session.tasks.find((task) => !task.isCorrect) ?? session.tasks[0] ?? null
  const activeTask =
    session.tasks.find((task) => task.taskId === activeTaskId) ?? fallbackTask
  const nextTask = activeTask
    ? (session.tasks.find((task) => task.position > activeTask.position && !task.isCorrect) ??
      session.tasks.find((task) => !task.isCorrect) ??
      null)
    : null

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10">
      <div className="space-y-4">
        <Link
          to="/practice"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Настройки практики
        </Link>
        <PageHeader
          title="Тренировка"
          description="Решайте задания по порядку или выберите нужное в навигаторе. Прогресс сохраняется автоматически."
        />
        <SessionProgress session={session} />
      </div>

      {session.status === 'completed' ? (
        <Card className="border-emerald-400/25 bg-[linear-gradient(140deg,rgba(52,211,153,0.12),rgba(13,23,48,0.9))]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="size-5 text-emerald-300" aria-hidden="true" />
              Сессия завершена
            </CardTitle>
            <CardDescription>
              Решено {session.solvedCount} из {session.taskCount}. Результат сохранён в профиле.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link to="/practice">
              <Button>Новая тренировка</Button>
            </Link>
            <Link to="/profile">
              <Button variant="outline">Открыть профиль</Button>
            </Link>
          </CardContent>
        </Card>
      ) : null}

      {activeTask ? (
        <>
          <TaskNavigator
            tasks={session.tasks}
            activeTaskId={activeTask.taskId}
            onSelect={setActiveTaskId}
          />
          <PracticeTaskCard
            key={activeTask.taskId}
            sessionId={sessionId}
            task={activeTask}
            onAnswered={handleAnswered}
            onNext={nextTask ? () => setActiveTaskId(nextTask.taskId) : null}
          />
        </>
      ) : (
        <EmptyState
          title="В сессии нет заданий"
          description="Начните новую тренировку с другими параметрами."
          action={
            <Link to="/practice" className="text-primary text-sm font-medium hover:underline">
              Настроить тренировку
            </Link>
          }
        />
      )}

      {session.status === 'active' ? (
        <div className="flex justify-end">
          <Button
            variant="outline"
            onClick={handleFinish}
            disabled={finishMutation.isPending}
          >
            <Flag aria-hidden="true" />
            {finishMutation.isPending ? 'Завершаем…' : 'Завершить досрочно'}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

function SessionProgress({ session }: { session: PracticeSession }) {
  const percent =
    session.taskCount > 0 ? Math.round((session.solvedCount / session.taskCount) * 100) : 0

  return (
    <div className="space-y-2" aria-live="polite">
      <div className="text-muted-foreground flex items-center justify-between gap-3 text-sm">
        <span>
          Решено {session.solvedCount} из {session.taskCount}
        </span>
        <span>{percent}%</span>
      </div>
      <div
        className="bg-muted h-2 overflow-hidden rounded-full"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={session.taskCount}
        aria-valuenow={session.solvedCount}
        aria-label="Прогресс тренировки"
      >
        <div
          className="h-full bg-[linear-gradient(90deg,#34d399,#38d6ff)] transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

function TaskNavigator({
  tasks,
  activeTaskId,
  onSelect,
}: {
  tasks: PracticeTask[]
  activeTaskId: string
  onSelect: (taskId: string) => void
}) {
  return (
    <nav aria-label="Задания сессии" className="flex flex-wrap gap-2">
      {tasks.map((task) => {
        const isActive = task.taskId === activeTaskId

        return (
          <Button
            key={task.taskId}
            type="button"
            size="sm"
            variant={isActive ? 'default' : 'outline'}
            className={cn(
              isActive && 'ring-2 ring-ring ring-offset-1',
              task.isCorrect &&
                !isActive &&
                'border-emerald-400/30 bg-emerald-400/10 text-emerald-300 hover:bg-emerald-400/15 hover:text-emerald-200',
            )}
            aria-current={isActive ? 'step' : undefined}
            aria-label={`Задание ${task.position}${task.isCorrect ? ', решено' : ''}`}
            onClick={() => onSelect(task.taskId)}
          >
            {task.position}
            {task.isCorrect ? <CheckCircle2 aria-hidden="true" /> : null}
          </Button>
        )
      })}
    </nav>
  )
}

function PracticeTaskCard({
  sessionId,
  task,
  onAnswered,
  onNext,
}: {
  sessionId: string
  task: PracticeTask
  onAnswered: (taskId: string, result: PracticeAnswerResult) => void
  onNext: (() => void) | null
}) {
  const [answer, setAnswer] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const [result, setResult] = useState<PracticeAnswerResult | null>(null)
  // Для нерешённого задания все попытки в сессии — неверные.
  const [wrongAttempts, setWrongAttempts] = useState(task.attempts)
  const [revealedAnswer, setRevealedAnswer] = useState<string | null>(null)

  const checkMutation = useMutation({
    mutationFn: (value: string) => submitPracticeAnswer(sessionId, task.taskId, value),
    onSuccess: (data) => {
      setResult(data)
      if (!data.isCorrect) {
        setWrongAttempts((count) => count + 1)
      }
      onAnswered(task.taskId, data)
    },
  })

  const revealMutation = useMutation({
    mutationFn: () => revealTaskAnswer(task.taskId, wrongAttempts),
    onSuccess: (value) => {
      if (value) {
        setRevealedAnswer(value)
      } else {
        toast.error('Не удалось показать ответ. Попробуйте ещё раз.')
      }
    },
    onError: (error) => toast.error(toAppError(error).message),
  })

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = answer.trim()

    if (!value) {
      setValidationError('Введите ответ, чтобы проверить его.')
      return
    }

    setValidationError(null)
    checkMutation.mutate(value)
  }

  const isSolved = task.isCorrect || result?.isCorrect === true
  const solution = result?.solutionMd ?? task.solutionMd
  const correctAnswer = result?.correctAnswer ?? task.correctAnswer
  const attempts = task.attempts
  const mutationError = checkMutation.isError ? toAppError(checkMutation.error).message : null

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">Задание {task.position}</Badge>
              <Badge variant={DIFFICULTY_BADGE[task.difficulty]}>
                {DIFFICULTY_LABELS[task.difficulty]}
              </Badge>
              <Badge variant="outline">ЕГЭ № {task.taskNumber}</Badge>
            </div>
            {attempts > 0 ? (
              <span className="text-muted-foreground text-xs">Попыток: {attempts}</span>
            ) : null}
          </div>
        </CardHeader>
        <CardContent>
          <RichText>{task.statementMd}</RichText>
          {task.imageUrl ? (
            <img
              src={resolveAssetUrl(task.imageUrl) ?? undefined}
              alt={`Иллюстрация к заданию ${task.taskNumber}`}
              className="mt-4 max-w-full rounded-lg border bg-white"
              loading="lazy"
            />
          ) : null}
        </CardContent>
      </Card>

      {isSolved ? (
        <Card className="border-emerald-400/25">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <CheckCircle2 className="size-5 text-emerald-300" aria-hidden="true" />
              Задание решено
            </CardTitle>
            <CardDescription>
              {result?.alreadySolved
                ? 'Это задание уже было решено ранее.'
                : 'Верный ответ. Изучите решение и переходите дальше.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {correctAnswer ? (
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] p-4 text-sm">
                Правильный ответ:{' '}
                <span className="font-semibold text-emerald-200">{correctAnswer}</span>
              </div>
            ) : null}
            {solution ? (
              <div className="rounded-lg border bg-muted/30 p-4">
                <h3 className="mb-2 text-sm font-semibold">Решение</h3>
                <RichText>{solution}</RichText>
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">
                Решение для этого задания пока не добавлено.
              </p>
            )}
            {onNext ? (
              <Button onClick={onNext}>
                Следующее задание
                <ArrowRight aria-hidden="true" />
              </Button>
            ) : (
              <p className="text-muted-foreground text-sm">
                Все задания сессии решены. Результат сохранён.
              </p>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Ответ</CardTitle>
            <CardDescription>{ANSWER_TYPE_HINTS[task.answerType]}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <div className="space-y-2">
                <Label htmlFor={`practice-answer-${task.taskId}`}>Ваш ответ</Label>
                <Input
                  id={`practice-answer-${task.taskId}`}
                  value={answer}
                  onChange={(event) => {
                    setAnswer(event.target.value)
                    setValidationError(null)
                  }}
                  inputMode={task.answerType === 'text' ? 'text' : 'decimal'}
                  autoComplete="off"
                  disabled={checkMutation.isPending}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={
                    validationError ? `practice-answer-error-${task.taskId}` : undefined
                  }
                />
                {validationError ? (
                  <p
                    id={`practice-answer-error-${task.taskId}`}
                    className="text-destructive text-sm"
                  >
                    {validationError}
                  </p>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button type="submit" disabled={checkMutation.isPending}>
                  {checkMutation.isPending ? 'Проверяем…' : 'Проверить ответ'}
                </Button>
                <DraftPanel
                  taskKey={`task:${task.slug}`}
                  title={`Черновик · задание ${task.taskNumber}`}
                  description="Лист сохранится автоматически и только для этого задания."
                />
              </div>
            </form>

            <div aria-live="polite" className="space-y-3">
              {mutationError ? (
                <ErrorState title="Не удалось проверить ответ" description={mutationError} />
              ) : null}

              {result && !result.isCorrect ? (
                <div className="flex items-start gap-2 rounded-xl border border-red-400/25 bg-red-500/[0.08] p-3 text-sm text-red-200">
                  <XCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <div className="space-y-1">
                    <p>Ответ неверный. Проверьте вычисления и попробуйте снова.</p>
                    {!revealedAnswer && wrongAttempts < 3 ? (
                      <p className="text-xs text-red-200/75">
                        До показа ответа осталось попыток: {3 - wrongAttempts}.
                      </p>
                    ) : null}
                  </div>
                </div>
              ) : null}

              {wrongAttempts >= 3 && !revealedAnswer ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => revealMutation.mutate()}
                  disabled={revealMutation.isPending || checkMutation.isPending}
                >
                  <Eye aria-hidden="true" />
                  {revealMutation.isPending ? 'Показываем…' : 'Показать ответ'}
                </Button>
              ) : null}

              {revealedAnswer ? (
                <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.08] p-3 text-sm text-amber-200">
                  <p>
                    Правильный ответ:{' '}
                    <span className="font-semibold">{revealedAnswer}</span>
                  </p>
                  <p className="mt-1 text-xs opacity-80">
                    Это подсказка. Задание не засчитано решённым — введите ответ, чтобы
                    завершить его.
                  </p>
                </div>
              ) : null}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
