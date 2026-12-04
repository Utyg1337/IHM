import { Link } from 'react-router-dom'
import { Target } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Button } from '@/components/ui/button'
import { AchievementsGrid } from '@/features/statistics/AchievementsGrid'
import { StatisticsSummary } from '@/features/statistics/StatisticsSummary'
import { TaskNumberAccuracy } from '@/features/statistics/TaskNumberAccuracy'

export default function StatisticsPage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10">
      <PageHeader
        title="Статистика"
        description="Прогресс практики, результаты Блица, точность по номерам заданий и достижения."
        actions={
          <Link to="/practice">
            <Button>
              <Target aria-hidden="true" />
              К тренировке
            </Button>
          </Link>
        }
      />

      <StatisticsSummary />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <TaskNumberAccuracy />
        </div>
        <div className="lg:col-span-3">
          <AchievementsGrid />
        </div>
      </div>
    </div>
  )
}
