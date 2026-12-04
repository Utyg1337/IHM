import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Target } from 'lucide-react'
import { ErrorState } from '@/components/common/ErrorState'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { queryKeys } from '@/services/queryKeys'
import { fetchPracticeSessions, fetchPracticeStats } from '@/services/practice.service'
import { toAppError } from '@/services/errors'
import type { PracticeStatus } from '@/types/db'

const STATUS_LABELS: Record<PracticeStatus, string> = {
  active: 'Активная',
  completed: 'Завершена',
  abandoned: 'Прервана',
}

const STATUS_BADGES: Record<PracticeStatus, 'warning' | 'success' | 'outline'> = {
  active: 'warning',
  completed: 'success',
  abandoned: 'outline',
}

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

/** Статистика практики и последние сессии для страницы профиля. */
export function PracticeSummary() {
  const statsQuery = useQuery({
    queryKey: queryKeys.practiceStats(),
    queryFn: fetchPracticeStats,
  })

  const sessionsQuery = useQuery({
    queryKey: queryKeys.practiceSessions(),
    queryFn: () => fetchPracticeSessions(5),
  })

  const stats = statsQuery.data
  const accuracy =
    stats && stats.attempts > 0 ? Math.round((stats.correctAttempts / stats.attempts) * 100) : 0

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Target className="text-primary size-5" aria-hidden="true" />
            Прогресс практики
          </CardTitle>
          <CardDescription>Результаты всех тренировочных сессий.</CardDescription>
        </CardHeader>
        <CardContent>
          {statsQuery.isPending ? (
            <div className="grid grid-cols-2 gap-3">
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
              <Skeleton className="h-16 w-full" />
            </div>
          ) : statsQuery.isError ? (
            <ErrorState
              title="Не удалось загрузить статистику"
              description={toAppError(statsQuery.error).message}
              onRetry={() => void statsQuery.refetch()}
            />
          ) : (
            <dl className="grid grid-cols-2 gap-3">
              <Stat label="Решено заданий" value={String(stats?.solvedTasks ?? 0)} />
              <Stat label="Попыток" value={String(stats?.attempts ?? 0)} />
              <Stat label="Точность" value={`${accuracy}%`} />
              <Stat
                label="Сессий"
                value={`${stats?.completedSessions ?? 0} / ${stats?.sessions ?? 0}`}
              />
            </dl>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Последние тренировки</CardTitle>
          <CardDescription>Продолжите активную сессию или посмотрите итоги.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {sessionsQuery.isPending ? (
            <>
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </>
          ) : sessionsQuery.isError ? (
            <ErrorState
              title="Не удалось загрузить сессии"
              description={toAppError(sessionsQuery.error).message}
              onRetry={() => void sessionsQuery.refetch()}
            />
          ) : (sessionsQuery.data?.length ?? 0) === 0 ? (
            <p className="text-muted-foreground text-sm">
              Тренировок пока нет.{' '}
              <Link to="/practice" className="text-primary font-medium hover:underline">
                Начать первую
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y">
              {sessionsQuery.data?.map((session) => (
                <li key={session.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0 space-y-1">
                    <Link
                      to={`/practice/${session.id}`}
                      className="text-sm font-medium hover:underline"
                    >
                      {dateFormatter.format(new Date(session.createdAt))}
                    </Link>
                    <p className="text-muted-foreground text-xs">
                      Решено {session.solvedCount} из {session.taskCount}
                    </p>
                  </div>
                  <Badge variant={STATUS_BADGES[session.status]}>
                    {STATUS_LABELS[session.status]}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
          <Link
            to="/practice"
            className="text-primary inline-flex text-sm font-medium underline-offset-4 hover:underline"
          >
            Новая тренировка
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-muted/40 rounded-lg border p-3">
      <dt className="text-muted-foreground text-xs">{label}</dt>
      <dd className="mt-1 text-xl font-semibold tabular-nums">{value}</dd>
    </div>
  )
}
