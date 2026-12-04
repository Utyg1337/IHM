export type NavItem = {
  to: string
  label: string
  end?: boolean
}

export const PRIMARY_NAV: NavItem[] = [
  { to: '/', label: 'Главная', end: true },
  { to: '/theory', label: 'Теория' },
  { to: '/tasks', label: 'Задачи' },
  { to: '/practice', label: 'Практика' },
  { to: '/blitz', label: 'Блиц' },
]

export const ACCOUNT_NAV: NavItem[] = [{ to: '/profile', label: 'Профиль' }]
