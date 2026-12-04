import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { BarChart3, ChevronDown, LogOut, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'
import { toAppError } from '@/services/errors'
import { useAuth } from '../auth-context'

function getUsername(user: { email?: string; user_metadata: Record<string, unknown> }): string {
  const username = user.user_metadata.username
  if (typeof username === 'string' && username.length > 0) return username
  return user.email ?? 'Аккаунт'
}

function mobileLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'block rounded-md px-3 py-2 text-sm',
    isActive ? 'bg-secondary font-medium' : 'text-muted-foreground',
  )
}

/** Блок авторизации в шапке для широких экранов. */
export function HeaderAuth() {
  const { status, user, signOut } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const handleSignOut = async () => {
    setOpen(false)
    try {
      await signOut()
      toast.success('Вы вышли из аккаунта')
      navigate('/')
    } catch (error) {
      toast.error(toAppError(error).message)
    }
  }

  if (status === 'loading') {
    return <Skeleton className="h-9 w-32" />
  }

  if (status === 'anonymous' || !user) {
    return (
      <>
        <Link to="/login" className="text-muted-foreground hover:text-foreground text-sm">
          Войти
        </Link>
        <Link
          to="/register"
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
        >
          Регистрация
        </Link>
      </>
    )
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        className="hover:bg-accent inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition-colors"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <UserRound className="text-muted-foreground size-4" aria-hidden="true" />
        <span className="max-w-32 truncate font-medium">{getUsername(user)}</span>
        <ChevronDown className="text-muted-foreground size-4" aria-hidden="true" />
      </button>

      {open ? (
        <div
          role="menu"
          className="bg-card text-card-foreground absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-md border shadow-md"
        >
          <Link
            to="/profile"
            role="menuitem"
            className="hover:bg-accent flex items-center gap-2 px-3 py-2 text-sm"
            onClick={() => setOpen(false)}
          >
            <UserRound className="size-4" aria-hidden="true" />
            Профиль
          </Link>
          <Link
            to="/statistics"
            role="menuitem"
            className="hover:bg-accent flex items-center gap-2 px-3 py-2 text-sm"
            onClick={() => setOpen(false)}
          >
            <BarChart3 className="size-4" aria-hidden="true" />
            Статистика
          </Link>
          <button
            type="button"
            role="menuitem"
            className="hover:bg-accent text-destructive flex w-full items-center gap-2 px-3 py-2 text-left text-sm"
            onClick={handleSignOut}
          >
            <LogOut className="size-4" aria-hidden="true" />
            Выйти
          </button>
        </div>
      ) : null}
    </div>
  )
}

/** Ссылки авторизации в мобильном меню (внутри списка навигации). */
export function MobileAuthLinks({ onNavigate }: { onNavigate: () => void }) {
  const { status, user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = async () => {
    onNavigate()
    try {
      await signOut()
      toast.success('Вы вышли из аккаунта')
      navigate('/')
    } catch (error) {
      toast.error(toAppError(error).message)
    }
  }

  let items: ReactNode

  if (status === 'loading') {
    items = <Skeleton className="h-9 w-full" />
  } else if (status === 'authenticated' && user) {
    items = (
      <>
        <li>
          <NavLink to="/profile" onClick={onNavigate} className={mobileLinkClass}>
            Профиль
          </NavLink>
        </li>
        <li>
          <NavLink to="/statistics" onClick={onNavigate} className={mobileLinkClass}>
            Статистика
          </NavLink>
        </li>
        <li>
          <button
            type="button"
            onClick={handleSignOut}
            className="text-destructive block w-full rounded-md px-3 py-2 text-left text-sm"
          >
            Выйти
          </button>
        </li>
      </>
    )
  } else {
    items = (
      <>
        <li>
          <NavLink to="/login" onClick={onNavigate} className={mobileLinkClass}>
            Войти
          </NavLink>
        </li>
        <li>
          <NavLink to="/register" onClick={onNavigate} className={mobileLinkClass}>
            Регистрация
          </NavLink>
        </li>
      </>
    )
  }

  return (
    <li className="border-t pt-1">
      <ul className="flex flex-col gap-1">{items}</ul>
    </li>
  )
}
