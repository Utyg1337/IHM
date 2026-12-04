# ЕГЭ Математика

Образовательная платформа для подготовки к ЕГЭ по профильной математике: теория, практика с
проверкой ответов, каталог заданий и соревновательный режим «Блиц».

## Стек

- React + TypeScript + Vite
- Tailwind CSS + shadcn/ui (Radix UI)
- React Router, TanStack Query
- Supabase: PostgreSQL, Auth, Realtime, Edge Functions
- KaTeX для формул
- GitHub Actions + GitHub Pages

## Требования

- Node.js 26 LTS (см. `.nvmrc`)
- npm 11+
- Git
- Docker Desktop — только для локального Supabase (этап 2 и далее)
- Supabase CLI — для миграций и генерации типов

## Установка

```bash
git clone <repository-url>
cd EGE-MATH
npm ci
cp .env.example .env.local
```

Заполните `.env.local` значениями из панели Supabase (Project Settings → API Keys):

```
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

Оба значения публичны и попадают в клиентский бандл. Секретные ключи (`sb_secret_...`,
`service_role`) во фронтенде использовать нельзя.

## Скрипты

| Команда | Назначение |
|---|---|
| `npm run dev` | Локальный сервер разработки |
| `npm run build` | Проверка типов, сборка и создание SPA-fallback (`dist/404.html`) |
| `npm run preview` | Просмотр production-сборки |
| `npm run typecheck` | Проверка типов TypeScript |
| `npm run lint` | ESLint |
| `npm run test` | Модульные тесты (Vitest) |
| `npm run content:build` | Генерация `supabase/seed.sql` из `content/**` |
| `npm run db:types` | Генерация типов БД из локального Supabase |

## Структура

```
src/
  pages/        маршруты приложения
  features/     бизнес-логика по доменам
  components/   переиспользуемые компоненты (ui, layout, content, common)
  services/     запросы к Supabase
  hooks/        общие хуки
  lib/          конфигурация библиотек (supabase, env, queryClient)
  types/        типы
  utils/        утилиты
supabase/
  migrations/   SQL-миграции
content/        авторские материалы (задания, теория)
```

## Деплой

Деплой выполняется автоматически при пуше в `main` через `.github/workflows/deploy.yml`.

1. В репозитории: Settings → Pages → Source = **GitHub Actions**.
2. Добавьте переменные:
   - `VITE_SUPABASE_URL` — Repository variable;
   - `VITE_SUPABASE_PUBLISHABLE_KEY` — Repository secret.
3. Приложение публикуется по адресу `https://<user>.github.io/<repo>/`.

`base` для Vite вычисляется из `GITHUB_REPOSITORY`, поэтому имя репозитория не нужно
прописывать вручную.

### GitHub Pages: особенности

- SPA-маршруты обслуживаются через `404.html` (копия `index.html`), поэтому прямой переход
  и обновление страницы на вложенном адресе работают, но HTTP-статус остаётся 404.
- `robots.txt` в подкаталоге не действует для поисковых роботов (они читают только корень
  домена) — это ограничение GitHub Pages.

## После первого деплоя

В Supabase → Authentication → URL Configuration укажите:

- Site URL: `https://<user>.github.io/<repo>/`
- Redirect URLs: `https://<user>.github.io/<repo>/auth/callback`,
  `https://<user>.github.io/<repo>/reset-password`, `http://localhost:5173/auth/callback`

## Документация

- `AGENTS.md` — правила проекта
- `.opencode/skills/` — инструкции по фронтенду, Supabase, математическому контенту и деплою
