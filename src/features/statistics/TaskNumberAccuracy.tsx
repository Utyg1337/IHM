import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Target } from 'lucide-react'
import { ErrorState } from '@/components/common/ErrorState'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { queryKeys } from '@/services/queryKeys'
import { fetchTaskNumberStats } from '@/services/statistics.service'
import { toAppError } from '@/services/errors'

/** Точность по номерам заданий ЕГЭ. */
export function TaskNumberAccuracy() {
  const statsQuery = useQuery({
    queryKey: queryKeys.statisticsTaskNumbers(),
    queryFn: fetchTaskNumberStats,
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Target className="text-primary size-5" aria-hidden="true" />
          Точность по заданиям ЕГЭ
        </CardTitle>
        <CardDescription>Доля верных ответов в практике по каждому номеру.</CardDescription>
      </CardHeader>
      <CardContent>
        {statsQuery.isPending ? (
          <div className="space-y-4">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="h-14 w-full" />
            ))}
          </div>
        ) : statsQuery.isError ? (
          <ErrorState
            title="Не удалось загрузить точность"
            description={toAppError(statsQuery.error).message}
            onRetry={() => void statsQuery.refetch()}
          />
        ) : statsQuery.data.length === 0 ? (
          <div className="space-y-4">
            <p className="text-muted-foreground text-sm">
              Пока нет ответов. Пройдите тренировку, чтобы увидеть точность по номерам заданий.
            </p>
            <Link to="/practice">
              <Button variant="outline">Начать тренировку</Button>
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {statsQuery.data.map((stat) => (
              <li key={stat.taskNumber} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">ЕГЭ № {stat.taskNumber}</Badge>
                    <span className="text-muted-foreground text-xs">
                      {stat.attempts} попыток · {stat.correctAttempts} верных
                    </span>
                  </div>
                  <span className="font-medium tabular-nums">{stat.accuracy}%</span>
                </div>
                <div
                  className="bg-muted h-2 overflow-hidden rounded-full"
                  role="progressbar"
                  aria-label={`Точность по заданию ${stat.taskNumber}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={stat.accuracy}
                >
                  <div
                    className="bg-primary h-full transition-all"
                    style={{ width: `${Math.max(0, Math.min(100, stat.accuracy))}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
