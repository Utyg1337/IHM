import { Link } from 'react-router-dom'
import { buttonVariants } from '@/components/ui/button'

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-start gap-4 px-4 py-20">
      <p className="text-muted-foreground text-sm font-medium">Ошибка 404</p>
      <h1 className="text-3xl font-semibold tracking-tight">Страница не найдена</h1>
      <p className="text-muted-foreground max-w-xl">
        Возможно, адрес устарел или в ссылке опечатка. Вернитесь на главную или откройте каталог
        заданий.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link to="/" className={buttonVariants()}>
          На главную
        </Link>
        <Link to="/tasks" className={buttonVariants({ variant: 'outline' })}>
          К заданиям
        </Link>
      </div>
    </div>
  )
}
