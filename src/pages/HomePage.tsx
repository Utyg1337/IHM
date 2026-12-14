import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Library,
  Sparkles,
  Swords,
  Target,
  Trophy,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const FEATURES = [
  {
    icon: BookOpen,
    title: 'Теория',
    description: 'Структурированные материалы по всем темам профильной математики с формулами.',
    to: '/theory',
    accent: 'from-sky-500/25 to-blue-600/10',
  },
  {
    icon: Library,
    title: 'База заданий',
    description: 'Каталог задач с фильтрацией по номеру ЕГЭ, теме и уровню сложности.',
    to: '/tasks',
    accent: 'from-violet-500/25 to-fuchsia-600/10',
  },
  {
    icon: Target,
    title: 'Практика',
    description: 'Тренировочные сессии с проверкой ответов и сохранением прогресса.',
    to: '/practice',
    accent: 'from-emerald-500/22 to-teal-600/10',
  },
  {
    icon: Swords,
    title: 'Блиц',
    description: 'Соревновательный режим: одинаковые задания, синхронные раунды, счёт.',
    to: '/blitz',
    accent: 'from-indigo-500/25 to-purple-600/10',
  },
  {
    icon: BarChart3,
    title: 'Статистика',
    description: 'Точность по номерам ЕГЭ, прогресс практики и достижения.',
    to: '/statistics',
    accent: 'from-cyan-500/20 to-sky-600/10',
  },
  {
    icon: Trophy,
    title: 'Профиль',
    description: 'Прогресс, статистика по темам, достижения и история решений.',
    to: '/profile',
    accent: 'from-amber-500/20 to-orange-600/10',
  },
]

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-4 py-12 sm:py-16">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[linear-gradient(140deg,rgba(28,47,102,0.72),rgba(10,18,38,0.86)_55%,rgba(40,24,78,0.5))] px-6 py-12 shadow-[0_40px_120px_-60px_rgba(34,64,160,0.9)] sm:px-12 sm:py-16">
        <div
          className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-[radial-gradient(circle,rgba(124,156,255,0.4),transparent_68%)] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full bg-[radial-gradient(circle,rgba(155,108,255,0.28),transparent_70%)] blur-3xl"
          aria-hidden="true"
        />
        <div className="relative max-w-3xl space-y-6">
          <Badge variant="outline" className="gap-1.5 border-white/15 bg-white/[0.05] py-1">
            <Sparkles className="size-3.5 text-primary" aria-hidden="true" />
            Профильная математика · задания 1–19
          </Badge>
          <h1 className="text-gradient text-4xl leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Подготовка к ЕГЭ,
            <br className="hidden sm:block" /> в которой всё на месте
          </h1>
          <p className="text-muted-foreground max-w-2xl text-base leading-relaxed sm:text-lg">
            Теория, проверенная база заданий, интерактивный черновик, тренировки с прогрессом и
            соревновательный Блиц — в единой рабочей среде.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/practice" className={cn(buttonVariants({ size: 'lg' }))}>
              Начать тренировку
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/tasks"
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}
            >
              Открыть базу заданий
            </Link>
            <Link to="/blitz" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }))}>
              Сыграть в Блиц
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Разделы платформы" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Разделы платформы</h2>
            <p className="text-muted-foreground mt-1 text-sm">
              Выберите, с чего продолжить подготовку.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description, to, accent }) => (
            <Link key={title} to={to} className="group block h-full">
              <Card className="card-lift h-full">
                <CardHeader>
                  <span
                    className={cn(
                      'mb-2 inline-flex size-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br',
                      accent,
                    )}
                  >
                    <Icon className="text-foreground size-5" aria-hidden="true" />
                  </span>
                  <CardTitle className="flex items-center justify-between gap-2 text-base">
                    {title}
                    <ArrowRight
                      className="text-muted-foreground size-4 transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </CardTitle>
                  <CardDescription className="leading-relaxed">{description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <span className="text-primary text-sm font-medium">Перейти в раздел</span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
