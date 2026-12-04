import { useQuery } from '@tanstack/react-query'
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Star,
  Swords,
  Trophy,
} from 'lucide-react'
import { ErrorState } from '@/components/common/ErrorState'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { queryKeys } from '@/services/queryKeys'
import { fetchAchievements } from '@/services/statistics.service'
import { toAppError } from '@/services/errors'
import type { Achievement } from '@/types/api'
import { cn } from '@/lib/utils'

const ACHIEVEMENT_ICONS: Record<string, typeof Award> = {
  first_solution: Star,
  five_solutions: Star,
  ten_solutions: Trophy,
  first_blitz_win: Swords,
  three_blitz_wins: Swords,
  twenty_correct: CheckCircle2,
  three_active_days: CalendarDays,
}

/** Достижения пользователя с прогрессом. */
export function AchievementsGrid() {
  const achievementsQuery = useQuery({
    queryKey: queryKeys.achievements(),
    queryFn: fetchAchievements,
  })

  const achievements = achievementsQuery.data ?? []
  const earnedCount = achievements.filter((item) => item.earned).length

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-3">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2 text-base">
            <Trophy className="text-primary size-5" aria-hidden="true" />
            Достижения
          </CardTitle>
          <CardDescription>Открываются за решения, ответы и победы в Блице.</CardDescription>
        </div>
        {!achievementsQuery.isPending && !achievementsQuery.isError ? (
          <Badge variant="secondary">
            {earnedCount} из {achievements.length}
          </Badge>
        ) : null}
      </CardHeader>
      <CardContent>
        {achievementsQuery.isPending ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton key={index} className="h-28 w-full" />
            ))}
          </div>
        ) : achievementsQuery.isError ? (
          <ErrorState
            title="Не удалось загрузить достижения"
            description={toAppError(achievementsQuery.error).message}
            onRetry={() => void achievementsQuery.refetch()}
          />
        ) : achievements.length === 0 ? (
          <p className="text-muted-foreground text-sm">Достижения пока недоступны.</p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {achievements.map((achievement) => (
              <AchievementCard key={achievement.code} achievement={achievement} />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

function AchievementCard({ achievement }: { achievement: Achievement }) {
  const Icon = ACHIEVEMENT_ICONS[achievement.code] ?? Award
  const percent = Math.max(
    0,
    Math.min(100, Math.round((achievement.progress / achievement.target) * 100)),
  )

  return (
    <li
      className={cn(
        'rounded-lg border p-4',
        achievement.earned
          ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/40 dark:bg-emerald-950/20'
          : 'bg-muted/20',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              'flex size-9 items-center justify-center rounded-full border',
              achievement.earned
                ? 'border-emerald-300 bg-emerald-100 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                : 'text-muted-foreground bg-background',
            )}
          >
            <Icon className="size-4" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium">{achievement.title}</p>
        </div>
        {achievement.earned ? (
          <Badge variant="success">Получено</Badge>
        ) : (
          <span className="text-muted-foreground text-xs tabular-nums">
            {achievement.progress} / {achievement.target}
          </span>
        )}
      </div>
      <p className="text-muted-foreground mt-2 text-xs">{achievement.description}</p>
      <div
        className="bg-muted mt-3 h-1.5 overflow-hidden rounded-full"
        role="progressbar"
        aria-label={`Прогресс достижения «${achievement.title}»`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div
          className={cn('h-full transition-all', achievement.earned ? 'bg-emerald-500' : 'bg-primary')}
          style={{ width: `${percent}%` }}
        />
      </div>
    </li>
  )
}
