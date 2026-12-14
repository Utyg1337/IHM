import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { ArrowLeft, CheckCircle2, Eye, XCircle } from 'lucide-react'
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
  ANSWER_TYPE_LABELS,
  DIFFICULTY_BADGE,
  DIFFICULTY_LABELS,
} from '@/features/tasks/task-labels'
import { queryKeys } from '@/services/queryKeys'
import {
  checkTaskAnswer,
  fetchTaskBySlug,
  revealTaskAnswer,
} from '@/services/tasks.service'
import { toAppError } from '@/services/errors'
import { resolveAssetUrl } from '@/lib/assets'
import type { AnswerCheckResult, TaskDetails } from '@/types/api'

export default function TaskDetailPage() {
  const { taskId } = useParams<{ taskId: string }>()

  if (!taskId) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <EmptyState title="Задание не найдено" />
      </div>
    )
  }

  return <TaskDetailView key={taskId} slug={taskId} />
}

function TaskDetailView({ slug }: { slug: string }) {
  const taskQuery = useQuery({
    queryKey: queryKeys.task(slug),
    queryFn: () => fetchTaskBySlug(slug),
  })

  if (taskQuery.isPending) {
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <PageSkeleton />
      </div>
    )
  }

  if (taskQuery.isError) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
        <PageHeader title="Задание" />
        <ErrorState
          title="Не удалось загрузить задание"
          description={toAppError(taskQuery.error).message}
          onRetry={() => void taskQuery.refetch()}
        />
      </div>
    )
  }

  if (!taskQuery.data) {
    return (
      <div className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
        <EmptyState
          title="Задание не найдено"
          description="Возможно, оно снято с публикации или ссылка устарела."
          action={
            <Link to="/tasks" className="text-primary text-sm font-medium hover:underline">
              Вернуться в банк заданий
            </Link>
          }
        />
      </div>
    )
  }

  return <TaskDetailContent task={taskQuery.data} />
}

function TaskDetailContent({ task }: { task: TaskDetails }) {
  const [answer, setAnswer] = useState('')
  const [validationError, setValidationError] = useState<string | null>(null)
  const [result, setResult] = useState<AnswerCheckResult | null>(null)
  const [wrongAttempts, setWrongAttempts] = useState(0)
  const [revealedAnswer, setRevealedAnswer] = useState<string | null>(null)
  const imageUrl = resolveAssetUrl(task.imageUrl)

  const checkMutation = useMutation({
    mutationFn: (value: string) => checkTaskAnswer(task.id, value),
    onSuccess: (data) => {
      setResult(data)
      if (!data.isCorrect) {
        setWrongAttempts((count) => count + 1)
      }
    },
  })

  const revealMutation = useMutation({
    mutationFn: () => revealTaskAnswer(task.id, wrongAttempts),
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
    setResult(null)
    checkMutation.mutate(value)
  }

  const isSolved = result?.isCorrect === true
  const mutationError = checkMutation.isError ? toAppError(checkMutation.error).message : null

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10">
      <div className="space-y-4">
        <Link
          to="/tasks"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-sm"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Все задания
        </Link>
        <PageHeader
          title={`Задание ${task.taskNumber}`}
          description="Условие, проверка ответа и подробное решение после верного ответа."
        />
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={DIFFICULTY_BADGE[task.difficulty]}>
            {DIFFICULTY_LABELS[task.difficulty]}
          </Badge>
          {task.topics.map((topic) => (
            <Link key={topic.slug} to={`/tasks?topic=${encodeURIComponent(topic.slug)}`}>
              <Badge variant={topic.isPrimary ? 'default' : 'outline'}>{topic.title}</Badge>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Условие</CardTitle>
            </CardHeader>
            <CardContent>
              <RichText>{task.statementMd}</RichText>
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={`Иллюстрация к заданию ${task.taskNumber}`}
                  className="mt-4 max-w-full rounded-lg border"
                  loading="lazy"
                />
              ) : null}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ответ</CardTitle>
              <CardDescription>{ANSWER_TYPE_HINTS[task.answerType]}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleSubmit} className="space-y-3" noValidate>
                <div className="space-y-2">
                  <Label htmlFor="task-answer">Ваш ответ</Label>
                  <Input
                    id="task-answer"
                    value={answer}
                    onChange={(event) => {
                      setAnswer(event.target.value)
                      setValidationError(null)
                    }}
                    inputMode={task.answerType === 'text' ? 'text' : 'decimal'}
                    autoComplete="off"
                    disabled={checkMutation.isPending || isSolved}
                    aria-invalid={Boolean(validationError)}
                    aria-describedby={validationError ? 'task-answer-error' : undefined}
                  />
                  {validationError ? (
                    <p id="task-answer-error" className="text-destructive text-sm">
                      {validationError}
                    </p>
                  ) : null}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button type="submit" disabled={checkMutation.isPending || isSolved}>
                    {checkMutation.isPending ? 'Проверяем…' : 'Проверить ответ'}
                  </Button>
                  <DraftPanel
                    taskKey={`task:${task.slug}`}
                    title={`Черновик · задание ${task.taskNumber}`}
                    description="Решайте на листе, не переключаясь на другую страницу."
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
                      {!isSolved && !revealedAnswer && wrongAttempts < 3 ? (
                        <p className="text-xs text-red-200/75">
                          До показа ответа осталось попыток: {3 - wrongAttempts}.
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                {!isSolved && wrongAttempts >= 3 && !revealedAnswer ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => revealMutation.mutate()}
                    disabled={revealMutation.isPending}
                  >
                    <Eye aria-hidden="true" />
                    {revealMutation.isPending ? 'Показываем…' : 'Показать ответ'}
                  </Button>
                ) : null}

                {revealedAnswer && !isSolved ? (
                  <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.08] p-3 text-sm text-amber-200">
                    <p>
                      Правильный ответ:{' '}
                      <span className="font-semibold">{revealedAnswer}</span>
                    </p>
                    <p className="mt-1 text-xs opacity-80">
                      Введите его в поле выше, чтобы открыть решение.
                    </p>
                  </div>
                ) : null}

                {isSolved ? (
                  <div className="flex items-start gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] p-3 text-sm text-emerald-200">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <div className="space-y-1">
                      <p>Верно! Решение открыто ниже.</p>
                      {result.correctAnswer ? (
                        <p>
                          Правильный ответ:{' '}
                          <span className="font-semibold">{result.correctAnswer}</span>
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            </CardContent>
          </Card>

          {result?.isCorrect && result.solutionMd ? (
            <Card>
              <CardHeader>
                <CardTitle>Решение</CardTitle>
                <CardDescription>
                  Решение доступно после верного ответа. Сверьте ход рассуждений.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <RichText>{result.solutionMd}</RichText>
              </CardContent>
            </Card>
          ) : null}
        </div>

        <Card className="lg:sticky lg:top-24">
          <CardHeader>
            <CardTitle className="text-base">О задании</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <dl className="space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted-foreground">Номер ЕГЭ</dt>
                <dd className="font-medium">{task.taskNumber}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted-foreground">Сложность</dt>
                <dd className="font-medium">{DIFFICULTY_LABELS[task.difficulty]}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-muted-foreground">Формат ответа</dt>
                <dd className="text-right font-medium">{ANSWER_TYPE_LABELS[task.answerType]}</dd>
              </div>
            </dl>
            {task.source ? (
              <p className="text-muted-foreground border-t pt-4 text-xs leading-relaxed">
                {task.source}
              </p>
            ) : null}
            <Link
              to="/tasks"
              className="text-primary inline-flex text-sm font-medium underline-offset-4 hover:underline"
            >
              Вернуться к фильтрам
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
