import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQuery } from '@tanstack/react-query'
import { Play } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { ErrorState } from '@/components/common/ErrorState'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import {
  DIFFICULTY_LABELS,
  DIFFICULTY_ORDER,
  isTaskDifficulty,
} from '@/features/tasks/task-labels'
import { queryKeys } from '@/services/queryKeys'
import { startPracticeSession } from '@/services/practice.service'
import { searchTasks } from '@/services/tasks.service'
import { fetchTopics } from '@/services/topics.service'
import { toAppError } from '@/services/errors'
import type { TaskDifficulty } from '@/types/db'

const TASK_NUMBERS = Array.from({ length: 19 }, (_, index) => index + 1)
const SIZES = [5, 10, 15, 20] as const

export default function PracticeSetupPage() {
  const navigate = useNavigate()

  const [taskNumber, setTaskNumber] = useState<number | null>(null)
  const [topicSlug, setTopicSlug] = useState<string | null>(null)
  const [difficulty, setDifficulty] = useState<TaskDifficulty | null>(null)
  const [size, setSize] = useState<number>(10)

  const topicsQuery = useQuery({
    queryKey: queryKeys.topics(),
    queryFn: fetchTopics,
  })

  const availableQuery = useQuery({
    queryKey: queryKeys.taskSearch({
      query: '',
      taskNumber,
      topicSlug,
      difficulty,
      page: 1,
      pageSize: 1,
    }),
    queryFn: () => searchTasks({ taskNumber, topicSlug, difficulty, page: 1, pageSize: 1 }),
  })

  const startMutation = useMutation({
    mutationFn: () =>
      startPracticeSession({ taskNumber, topicSlug, difficulty, size }),
    onSuccess: (sessionId) => navigate(`/practice/${sessionId}`),
  })

  const available = availableQuery.data?.total ?? 0
  const isReady = !availableQuery.isPending && available > 0
  const errorMessage = startMutation.isError
    ? toAppError(startMutation.error).message
    : null

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isReady || startMutation.isPending) return
    startMutation.mutate()
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-8 px-4 py-10">
      <PageHeader
        title="Практика"
        description="Соберите тренировочную сессию из заданий банка. Ответы проверяются на сервере, а прогресс сохраняется в профиле."
      />

      <Card>
        <CardHeader>
          <CardTitle>Параметры сессии</CardTitle>
          <CardDescription>
            Можно не выбирать фильтры — тогда задания будут выбраны из всего банка.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="practice-task">Номер задания ЕГЭ</Label>
                <Select
                  id="practice-task"
                  value={taskNumber ? String(taskNumber) : ''}
                  onChange={(event) =>
                    setTaskNumber(event.target.value ? Number(event.target.value) : null)
                  }
                >
                  <option value="">Любой номер</option>
                  {TASK_NUMBERS.map((number) => (
                    <option key={number} value={number}>
                      Задание {number}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="practice-topic">Тема</Label>
                <Select
                  id="practice-topic"
                  value={topicSlug ?? ''}
                  onChange={(event) => setTopicSlug(event.target.value || null)}
                >
                  <option value="">Любая тема</option>
                  {(topicsQuery.data ?? []).map((topic) => (
                    <option key={topic.slug} value={topic.slug}>
                      {topic.parentSlug ? `— ${topic.title}` : topic.title}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="practice-difficulty">Сложность</Label>
                <Select
                  id="practice-difficulty"
                  value={difficulty ?? ''}
                  onChange={(event) => {
                    const value = event.target.value
                    setDifficulty(isTaskDifficulty(value) ? value : null)
                  }}
                >
                  <option value="">Любая сложность</option>
                  {DIFFICULTY_ORDER.map((value) => (
                    <option key={value} value={value}>
                      {DIFFICULTY_LABELS[value]}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="practice-size">Количество заданий</Label>
                <Select
                  id="practice-size"
                  value={String(size)}
                  onChange={(event) => setSize(Number(event.target.value))}
                >
                  {SIZES.map((value) => (
                    <option key={value} value={value}>
                      {value} заданий
                    </option>
                  ))}
                </Select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
              <p className="text-muted-foreground text-sm">
                {availableQuery.isPending
                  ? 'Считаем доступные задания…'
                  : available > 0
                    ? `Подходящих заданий: ${available}. В сессию войдёт до ${Math.min(size, available)}.`
                    : 'По выбранным фильтрам заданий нет — измените условия.'}
              </p>
              <Button type="submit" disabled={!isReady || startMutation.isPending}>
                <Play aria-hidden="true" />
                {startMutation.isPending ? 'Создаём сессию…' : 'Начать тренировку'}
              </Button>
            </div>

            {availableQuery.isError ? (
              <ErrorState
                title="Не удалось подобрать задания"
                description={toAppError(availableQuery.error).message}
                onRetry={() => void availableQuery.refetch()}
              />
            ) : null}

            {errorMessage ? (
              <ErrorState title="Не удалось начать сессию" description={errorMessage} />
            ) : null}
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Как проходит тренировка</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2 text-sm">
          <p>· Ответ проверяется на сервере, правильный вариант не попадает в браузер заранее.</p>
          <p>· После верного ответа открывается подробное решение.</p>
          <p>· Сессия сохраняется: можно закрыть страницу и вернуться к ней позже.</p>
        </CardContent>
      </Card>
    </div>
  )
}
