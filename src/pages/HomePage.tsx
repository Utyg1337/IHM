import { Link } from 'react-router-dom'
import { BarChart3, BookOpen, Library, Swords, Target, Trophy } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const FEATURES = [
  {
    icon: BookOpen,
    title: 'Теория',
    description: 'Структурированные материалы по всем темам профильной математики с формулами.',
    to: '/theory',
  },
  {
    icon: Library,
    title: 'База заданий',
    description: 'Каталог задач с фильтрацией по номеру ЕГЭ, теме и уровню сложности.',
    to: '/tasks',
  },
  {
    icon: Target,
    title: 'Практика',
    description: 'Тренировочные сессии с проверкой ответов и сохранением прогресса.',
    to: '/practice',
  },
  {
    icon: Swords,
    title: 'Блиц',
    description: 'Соревновательный режим: одинаковые задания, синхронные раунды, счёт.',
    to: '/blitz',
  },
  {
    icon: BarChart3,
    title: 'Статистика',
    description: 'Точность по номерам ЕГЭ, прогресс практики и достижения.',
    to: '/statistics',
  },
  {
    icon: Trophy,
    title: 'Профиль',
    description: 'Прогресс, статистика по темам, достижения и история решений.',
    to: '/profile',
  },
]

export default function HomePage() {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-10 px-4 py-12">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Подготовка к ЕГЭ по профильной математике
        </h1>
        <p className="text-muted-foreground max-w-2xl text-base sm:text-lg">
          Теория, практика с проверкой ответов, каталог заданий и соревновательный режим — в одном
          месте.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/theory" className={cn(buttonVariants({ size: 'lg' }))}>
            Начать с теории
          </Link>
          <Link to="/tasks" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
            Открыть каталог заданий
          </Link>
          <Link to="/practice" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }))}>
            Начать тренировку
          </Link>
        </div>
      </section>

      <section aria-label="Разделы платформы" className="grid gap-4 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, description, to }) => (
          <Card key={title}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Icon className="text-primary size-5" aria-hidden="true" />
                {title}
              </CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to={to} className="text-primary text-sm font-medium hover:underline">
                Перейти в раздел
              </Link>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  )
}
