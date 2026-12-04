import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PRIMARY_NAV } from './nav-items'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'rounded-md px-3 py-2 text-sm transition-colors',
    isActive
      ? 'bg-secondary text-foreground font-medium'
      : 'text-muted-foreground hover:text-foreground hover:bg-accent',
  )
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobileNav = () => setMobileOpen(false)

  return (
    <header className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <GraduationCap className="text-primary size-6" aria-hidden="true" />
          <span className="text-base sm:text-lg">ЕГЭ Математика</span>
        </Link>

        <nav aria-label="Основная навигация" className="ml-4 hidden items-center gap-1 md:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <Link
            to="/profile"
            className="text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            Профиль
          </Link>
          <Link
            to="/login"
            className="border-input hover:bg-accent rounded-md border px-3 py-1.5 text-sm transition-colors"
          >
            Войти
          </Link>
        </div>

        <button
          type="button"
          className="border-input hover:bg-accent ml-auto inline-flex size-10 items-center justify-center rounded-md border md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav id="mobile-nav" aria-label="Мобильная навигация" className="border-t md:hidden">
          <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={closeMobileNav}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-md px-3 py-2 text-sm',
                      isActive ? 'bg-secondary font-medium' : 'text-muted-foreground',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li className="border-t pt-1">
              <NavLink
                to="/profile"
                onClick={closeMobileNav}
                className="text-muted-foreground block rounded-md px-3 py-2 text-sm"
              >
                Профиль
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/login"
                onClick={closeMobileNav}
                className="block rounded-md px-3 py-2 text-sm"
              >
                Войти
              </NavLink>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
