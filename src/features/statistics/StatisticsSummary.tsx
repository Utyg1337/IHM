import { useQuery } from '@tanstack/react-query'
import { BarChart3, CalendarDays, Percent, Swords, Target, Trophy } from 'lucide-react'
import { ErrorState } from '@/components/common/ErrorState'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { queryKeys } from '@/services/queryKeys'
import { fetchStatisticsOverview } from '@/services/statistics.service'
import { toAppError } from '@/services/errors'

/** Сводные показатели практики и Блица. */
export function StatisticsSummary() {
  const statsQuery = useQuery({
    queryKey: queryKeys.statisticsOverview(),
    queryFn: fetchStatisticsOverview,
  })

  const stats = statsQuery.data

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <BarChart3 className="text-primary size-5" aria-hidden="true" />
          Общая статистика
        </CardTitle>
        <CardDescription>Все тренировки и матчи Блица в одном месте.</CardDescription>
      </CardHeader>
      <CardContent>
        {statsQuery.isPending ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Array.from({ length: 8 }, (_, index) => (
              <Skeleton key={index} className="h-20 w-full" />
            ))}
          </div>
        ) : statsQuery.isError ? (
          <ErrorState
            title="Не удалось загрузить статистику"
            description={toAppError(statsQuery.error).message}
            onRetry={() => void statsQuery.refetch()}
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat
              icon={Target}
              label="Решено заданий"
              value={String(stats?.solvedTasks ?? 0)}
            />
            <Stat
              icon={Percent}
              label="Точность"
              value={`${stats?.accuracy ?? 0}%`}
              hint={`${stats?.correctAttempts ?? 0} из ${stats?.attempts ?? 0} ответов`}
            />
            <Stat
              icon={BarChart3}
              label="Практика"
              value={`${stats?.completedSessions ?? 0} / ${stats?.practiceSessions ?? 0}`}
              hint="сессий завершено"
            />
            <Stat
              icon={Swords}
              label="Блиц"
              value={`${stats?.blitzWins ?? 0} / ${stats?.blitzMatches ?? 0}`}
              hint="побед в матчах"
            />
            <Stat
              icon={Trophy}
              label="Побед"
              value={String(stats?.blitzWins ?? 0)}
              hint={`${stats?.blitzLosses ?? 0} поражений, ${stats?.blitzDraws ?? 0} ничьих`}
            />
            <Stat
              icon={Swords}
              label="Ответов в Блице"
              value={String(stats?.blitzAnswered ?? 0)}
              hint={`${stats?.blitzCorrect ?? 0} верных`}
            />
            <Stat
              icon={CalendarDays}
              label="Дней активности"
              value={String(stats?.activeDays ?? 0)}
            />
            <Stat
              icon={Target}
              label="Попыток"
              value={String(stats?.attempts ?? 0)}
              hint="в практике"
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: typeof Target
  label: string
  value: string
  hint?: string
}) {
  return (
    <div className="bg-muted/40 rounded-lg border p-3">
      <div className="text-muted-foreground flex items-center gap-1.5 text-xs">
        <Icon className="size-3.5" aria-hidden="true" />
        {label}
      </div>
      <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
      {hint ? <p className="text-muted-foreground mt-0.5 text-xs">{hint}</p> : null}
    </div>
  )
}
