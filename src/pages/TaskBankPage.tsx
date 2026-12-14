import type { FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { RotateCcw, Search } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { ErrorState } from '@/components/common/ErrorState'
import { EmptyState } from '@/components/common/EmptyState'
import { RichText } from '@/components/content/RichText'
import { DraftPanel } from '@/features/draft/DraftPanel'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import {
  DIFFICULTY_BADGE,
  DIFFICULTY_LABELS,
  DIFFICULTY_ORDER,
  isTaskDifficulty,
} from '@/features/tasks/task-labels'
import { queryKeys } from '@/services/queryKeys'
import { fetchTopics } from '@/services/topics.service'
import { searchTasks } from '@/services/tasks.service'
import { toAppError } from '@/services/errors'
import { resolveAssetUrl } from '@/lib/assets'
import type { TaskDifficulty } from '@/types/db'

const PAGE_SIZE = 12
const TASK_NUMBERS = Array.from({ length: 19 }, (_, index) => index + 1)

function parsePositiveInt(value: string | null): number | null {
  if (!value) return null
  const parsed = Number(value)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : null
}

export default function TaskBankPage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q')?.trim() ?? ''
  const taskNumber = parsePositiveInt(searchParams.get('task'))
  const topicSlug = searchParams.get('topic')
  const difficultyParam = searchParams.get('difficulty')
  const difficulty: TaskDifficulty | null = isTaskDifficulty(difficultyParam)
    ? difficultyParam
    : null
  const page = parsePositiveInt(searchParams.get('page')) ?? 1

  const updateParams = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(searchParams)
    for (const [key, value] of Object.entries(patch)) {
      if (value === null || value === '') next.delete(key)
      else next.set(key, value)
    }
    setSearchParams(next, { replace: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const topicsQuery = useQuery({
    queryKey: queryKeys.topics(),
    queryFn: fetchTopics,
  })

  const tasksQuery = useQuery({
    queryKey: queryKeys.taskSearch({
      query,
      taskNumber,
      topicSlug,
      difficulty,
      page,
      pageSize: PAGE_SIZE,
    }),
    queryFn: () =>
      searchTasks({
        query,
        taskNumber,
        topicSlug,
        difficulty,
        page,
        pageSize: PAGE_SIZE,
      }),
    placeholderData: keepPreviousData,
  })

  const total = tasksQuery.data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const hasFilters = Boolean(query || taskNumber || topicSlug || difficulty)

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const value = formData.get('q')
    updateParams({ q: typeof value === 'string' ? value.trim() : '', page: null })
  }

  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-10">
      <PageHeader
        title="Банк заданий"
        description="Опубликованные задания ЕГЭ с фильтрами по номеру, теме и сложности. Ответ проверяется на сервере, решение открывается после верного ответа."
      />

      <Card>
        <CardContent className="grid gap-3 p-4 md:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))_auto]">
          <form onSubmit={handleSearch} className="flex gap-2">
            <Input
              key={query}
              name="q"
              defaultValue={query}
              placeholder="Поиск по условию"
              aria-label="Поиск по условию задания"
            />
            <Button type="submit" size="icon" aria-label="Найти задания">
              <Search aria-hidden="true" />
            </Button>
          </form>

          <Select
            aria-label="Номер задания ЕГЭ"
            value={taskNumber ? String(taskNumber) : ''}
            onChange={(event) =>
              updateParams({ task: event.target.value || null, page: null })
            }
          >
            <option value="">Все номера</option>
            {TASK_NUMBERS.map((number) => (
              <option key={number} value={number}>
                Задание {number}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Тема задания"
            value={topicSlug ?? ''}
            onChange={(event) => updateParams({ topic: event.target.value || null, page: null })}
          >
            <option value="">Все темы</option>
            {(topicsQuery.data ?? []).map((topic) => (
              <option key={topic.slug} value={topic.slug}>
                {topic.parentSlug ? `— ${topic.title}` : topic.title}
              </option>
            ))}
          </Select>

          <Select
            aria-label="Сложность задания"
            value={difficulty ?? ''}
            onChange={(event) =>
              updateParams({ difficulty: event.target.value || null, page: null })
            }
          >
            <option value="">Любая сложность</option>
            {DIFFICULTY_ORDER.map((value) => (
              <option key={value} value={value}>
                {DIFFICULTY_LABELS[value]}
              </option>
            ))}
          </Select>

          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Сбросить фильтры"
            disabled={!hasFilters}
            onClick={() => setSearchParams(new URLSearchParams(), { replace: true })}
          >
            <RotateCcw aria-hidden="true" />
          </Button>
        </CardContent>
      </Card>

      <div className="text-muted-foreground flex flex-wrap items-center justify-between gap-2 text-sm">
        <p>
          {tasksQuery.isPending
            ? 'Загружаем задания…'
            : `Найдено заданий: ${total}`}
        </p>
        {total > 0 ? (
          <p>
            Страница {page} из {totalPages}
          </p>
        ) : null}
      </div>

      {tasksQuery.isError ? (
        <ErrorState
          title="Не удалось загрузить задания"
          description={toAppError(tasksQuery.error).message}
          onRetry={() => void tasksQuery.refetch()}
        />
      ) : null}

      {tasksQuery.isPending ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-56 w-full" />
          ))}
        </div>
      ) : null}

      {!tasksQuery.isPending && !tasksQuery.isError && total === 0 ? (
        <EmptyState
          title="Задания не найдены"
          description="Попробуйте изменить номер задания, тему, сложность или поисковый запрос."
          action={
            hasFilters ? (
              <Button
                variant="outline"
                onClick={() => setSearchParams(new URLSearchParams(), { replace: true })}
              >
                Сбросить фильтры
              </Button>
            ) : undefined
          }
        />
      ) : null}

      {!tasksQuery.isError && (tasksQuery.data?.items.length ?? 0) > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tasksQuery.data?.items.map((task) => (
            <Card key={task.id} className="card-lift flex h-full flex-col overflow-hidden">
              <CardHeader className="gap-3">
                {task.imageUrl ? (
                  <div className="overflow-hidden rounded-xl border border-white/10 bg-white">
                    <img
                      src={resolveAssetUrl(task.imageUrl) ?? undefined}
                      alt={`Иллюстрация к заданию ${task.taskNumber}`}
                      className="h-32 w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                ) : null}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="gap-1.5">
                    <span className="text-primary font-semibold">{task.taskNumber}</span>
                    задание ЕГЭ
                  </Badge>
                  <Badge variant={DIFFICULTY_BADGE[task.difficulty]}>
                    {DIFFICULTY_LABELS[task.difficulty]}
                  </Badge>
                </div>
                <div className="max-h-40 overflow-hidden">
                  <RichText className="text-sm [&_p]:leading-6">
                    {task.statementMd}
                  </RichText>
                </div>
              </CardHeader>
              <CardContent className="mt-auto space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {task.topics.map((topic) => (
                    <Link
                      key={topic.slug}
                      to={`/tasks?topic=${encodeURIComponent(topic.slug)}`}
                      className="text-muted-foreground hover:text-foreground text-xs underline-offset-4 hover:underline"
                    >
                      {topic.title}
                    </Link>
                  ))}
                </div>
                {task.source ? (
                  <p className="text-muted-foreground/70 line-clamp-2 text-[11px] leading-relaxed">
                    {task.source}
                  </p>
                ) : null}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                  <Link
                    to={`/tasks/${task.slug}`}
                    className="text-primary inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
                  >
                    Открыть задание
                  </Link>
                  <DraftPanel
                    taskKey={`task:${task.slug}`}
                    title={`Черновик · задание ${task.taskNumber}`}
                    description="Лист сохранится автоматически и только для этого задания."
                    variant="ghost"
                    className="h-8 px-2 text-xs"
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : null}

      {totalPages > 1 ? (
        <nav aria-label="Постраничная навигация" className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => updateParams({ page: String(page - 1) })}
          >
            Назад
          </Button>
          <span className="text-muted-foreground text-sm">
            {page} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => updateParams({ page: String(page + 1) })}
          >
            Вперёд
          </Button>
        </nav>
      ) : null}
    </div>
  )
}
