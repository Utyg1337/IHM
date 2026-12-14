import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { HeaderAuth, MobileAuthLinks } from '@/features/auth/components/HeaderAuth'
import { PRIMARY_NAV } from './nav-items'

function navLinkClass({ isActive }: { isActive: boolean }) {
  return cn(
    'relative rounded-lg px-3 py-2 text-sm transition-colors',
    isActive
      ? 'bg-white/[0.07] text-foreground font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
      : 'text-muted-foreground hover:bg-white/[0.05] hover:text-foreground',
  )
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobileNav = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#080d1c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-3 px-4">
        <Link to="/" className="group flex items-center gap-2.5 font-semibold">
          <span className="relative flex size-9 items-center justify-center rounded-xl border border-white/10 bg-[linear-gradient(135deg,#2d4ea8,#6d4bc4)] shadow-[0_8px_24px_-10px_rgba(90,110,255,0.9)]">
            <GraduationCap className="size-5 text-white" aria-hidden="true" />
            <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 transition-opacity group-hover:opacity-100" />
          </span>
          <span className="text-base tracking-tight sm:text-lg">
            ЕГЭ <span className="text-muted-foreground hidden font-normal sm:inline">Математика</span>
          </span>
        </Link>

        <nav aria-label="Основная навигация" className="ml-4 hidden items-center gap-0.5 md:flex">
          {PRIMARY_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <HeaderAuth />
        </div>

        <button
          type="button"
          className="ml-auto inline-flex size-10 items-center justify-center rounded-lg border border-white/12 bg-white/[0.035] transition-colors hover:bg-white/[0.08] md:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-nav"
          aria-label="Мобильная навигация"
          className="border-t border-white/[0.08] bg-[#080d1c]/95 md:hidden"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3">
            {PRIMARY_NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={closeMobileNav}
                  className={({ isActive }) =>
                    cn(
                      'block rounded-lg px-3 py-2 text-sm transition-colors',
                      isActive
                        ? 'bg-white/[0.07] font-medium'
                        : 'text-muted-foreground hover:bg-white/[0.05]',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <MobileAuthLinks onNavigate={closeMobileNav} />
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
