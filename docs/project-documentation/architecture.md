# Архитектура приложения

## Общая схема

Приложение построено как клиентское SPA на React и TypeScript. Клиент общается с Supabase напрямую через официальный JS-клиент, но доступ к таблицам и серверной логике ограничен политиками RLS и набором RPC-функций PostgreSQL.

```
Браузер (React SPA)
  ├─ Страницы (src/pages)
  ├─ Фичи (src/features): auth, draft, blitz, practice, statistics, tasks
  ├─ Общие компоненты (src/components): ui, layout, content, common, brand
  ├─ Сервисы (src/services) — единственное место вызовов Supabase
  └─ Инфраструктура (src/lib): env, supabase, queryClient, assets, utils
            │
            ▼
Supabase (проект iqwfufzdavemtrjgppmc)
  ├─ Auth (e-mail + пароль, PKCE)
  ├─ PostgreSQL: таблицы, представление, RLS, RPC, триггеры
  └─ Realtime: публикация blitz_matches и blitz_match_players
```

## Точка входа и провайдеры

Файл `src/main.tsx`:

1. Находит корневой элемент `#root`.
2. Монтирует приложение в `StrictMode`.
3. Оборачивает дерево в:
   - `QueryClientProvider` — кэш и запросы TanStack Query (`src/lib/queryClient.ts`: `retry: 1`, `staleTime: 30_000`, `refetchOnWindowFocus: false`);
   - `AuthProvider` — сессия Supabase Auth и функции входа/выхода/регистрации;
   - `RouterProvider` — маршрутизация React Router.

Подключение глобальных стилей: `src/index.css` (Tailwind CSS v4, KaTeX, токены темы, анимации, классы фона).

## Маршрутизация и guards

Файл `src/router.tsx` использует `createBrowserRouter`. Все страницы, кроме layout, загружаются через `React.lazy`; во время загрузки показывается `PageSkeleton`.

- `AppLayout` (`src/components/layout/AppLayout.tsx`) содержит `AppBackground`, ссылку перехода к контенту, `Header`, `main` с `Suspense`/`Outlet`, `Footer`, `Toaster` и `ScrollRestoration`.
- `GuestOnlyRoute` (`src/features/auth/components/GuestOnlyRoute.tsx`) не пускает авторизованных на `/login` и `/register`.
- `ProtectedRoute` (`src/features/auth/components/ProtectedRoute.tsx`) перенаправляет гостей на `/login`, сохраняя исходный маршрут для возврата после входа.
- `basename` вычисляется из `import.meta.env.BASE_URL`: если приложение собрано для `/IHM/`, роутер учитывает этот префикс.
- Неизвестные адреса показывают `NotFoundPage`.

## Слои и ответственность

### Страницы (`src/pages/`)

Отвечают за композицию экрана, вызов хуков данных и обработку состояний загрузки/ошибки. Бизнес-логика проверки ответов, начисления очков и подсчёта статистики находится на сервере.

### Фичи (`src/features/`)

- `auth` — контекст авторизации, guards, валидация форм, карточка авторизации, ссылки шапки.
- `draft` — холст черновика, панель, сериализация и хранение в `localStorage`.
- `blitz` — звук, синхронизация настройки звука, Realtime-подписка.
- `practice` — сводка практики для профиля.
- `statistics` — сводные карточки, точность по номерам ЕГЭ, сетка достижений.
- `tasks` — подписи сложности и типов ответов.

Особенность структуры: крупные фичи частично размещены прямо в `src/pages/` (например, страницы практики и Blitz) и в `src/services/`. Это фактическое устройство проекта.

### Сервисы (`src/services/`)

Единственное место обращения к Supabase:

| Сервис | Назначение |
|---|---|
| `auth.service.ts` | регистрация, вход, выход, сброс и обновление пароля, сессия, подписка на auth |
| `profile.service.ts` | профиль, настройки, роли, проверка логина |
| `topics.service.ts` | список тем |
| `theory.service.ts` | разделы, статьи теории |
| `tasks.service.ts` | поиск заданий, карточка задания, проверка и показ ответа |
| `practice.service.ts` | старт/получение/ответ/завершение сессии, статистика и история практики |
| `blitz.service.ts` | очередь, комнаты, старт/отмена, состояние матча, ответ, история |
| `statistics.service.ts` | сводная статистика, статистика по номерам, достижения |
| `queryKeys.ts` | централизованные ключи кэша TanStack Query |
| `errors.ts` | преобразование ошибок Supabase/Auth/PostgREST в `AppError` с русским текстом |

Сервисы преобразуют ответы RPC (snake_case/jsonb) в типы приложения из `src/types/api.ts`. Типы сгенерированной схемы БД лежат в `src/types/database.types.ts`, вспомогательные типы — в `src/types/db.ts`.

### Компоненты (`src/components/`)

- `ui/` — базовые элементы (button, badge, card, input, label, select, skeleton) в стиле shadcn/ui, без зависимости от Radix UI.
- `layout/` — `Header`, `Footer`, `AppLayout`, `AppBackground`, `nav-items`.
- `content/` — `RichText` (Markdown + KaTeX), `TableOfContents`, `extractHeadings`.
- `common/` — `PageHeader`, `EmptyState`, `ErrorState`, `Skeletons`, `ComingSoon`.
- `brand/` — `BrandLogo`: inline SVG минималистичного двухцветного логотипа с надписью шрифтом Montserrat и синим названием.

### Библиотеки (`src/lib/`)

- `env.ts` — ленивая валидация переменных окружения через zod; из `VITE_SUPABASE_URL` берётся только origin.
- `supabase.ts` — ленивое создание singleton-клиента Supabase с настройками auth: `flowType: 'pkce'`, `detectSessionInUrl: true`, `persistSession: true`, `autoRefreshToken: true`, `storageKey: 'ege-math-auth'`.
- `queryClient.ts` — настройки TanStack Query.
- `assets.ts` — `resolveAssetUrl` приводит локальный путь к URL с учётом `BASE_URL`; абсолютные URL и `data:` не меняет.
- `utils.ts` — объединение классов `cn` и вспомогательные функции.

## Работа с данными

1. Компонент вызывает хук TanStack Query с функцией из сервиса.
2. Сервис вызывает либо `supabase.from(...).select/update(...)` для разрешённых прямых операций, либо `supabase.rpc(...)`.
3. Сервер проверяет права через RLS и `security definer`-функции, возвращает данные в jsonb или табличном виде.
4. Сервис нормализует ответ и возвращает типизированные данные; ошибки преобразуются в `AppError`.
5. Компонент отображает загрузку, ошибку с повтором или данные.

Прямые операции клиента с таблицами ограничены:

- чтение своего профиля, настроек, ролей, публичного представления `public_profiles`;
- обновление ограниченных полей своего профиля (`username`, `display_name`, `avatar_url`, `grade`) и настроек (`theme`, `blitz_sound`, `email_notifications`);
- чтение опубликованных тем, заданий, связи заданий с темами, разделов и опубликованных статей теории;
- чтение своих сессий практики, заданий сессий и попыток;
- чтение матчей и игроков Blitz, участником которых является пользователь.

Все изменения, влияющие на прогресс, ответы и результаты соревнований, идут через RPC.

## Кэширование и обновление UI

- `queryKeys.ts` задаёт единые ключи для запросов и инвалидации после мутаций (например, после ответа в практике или матча Blitz).
- В Blitz дополнительно используются опрос (`refetchInterval`) и Realtime-подписка `useBlitzRealtime` на изменения строк матча и игроков.
- Локальное состояние, не требующее сервера: черновик (`localStorage`), настройка звука Blitz (`localStorage` + синхронизация с `user_settings.blitz_sound`), состояние мобильного меню и форм.

## Контентный пайплайн

Файлы: `scripts/build-seed.mjs`, `scripts/build-task-images.mjs`, `content/**`, `supabase/migrations/*_content_seed.sql`.

- Источники: `content/topics.json`, `content/tasks/*.json` (18 файлов), `content/theory/sections.json`, `content/theory/<section>/<slug>.md`.
- `scripts/build-seed.mjs` валидирует данные схемами zod, проверяет уникальность slug, ссылки на темы и разделы, корректность математических выражений (рендер KaTeX) и формирует идемпотентную SQL-миграцию с хешем содержимого.
- `npm run content:build` создаёт новую миграцию, если контент изменился.
- `npm run content:check` проверяет, что последняя seed-миграция соответствует `content/**`; используется в CI.
- `npm run content:images` генерирует/обновляет SVG-иллюстрации заданий в `public/images/tasks/` (19 файлов).
- Последняя применённая seed-миграция: `supabase/migrations/20261214131130_content_seed.sql` (16 тем, 212 заданий, 2 раздела, 4 статьи).

## Сборка и развёртывание

- `vite.config.ts`: React-плагин, Tailwind CSS Vite-плагин, alias `@` → `src`, `base` вычисляется из `GITHUB_REPOSITORY` (`/<repo>/` на GitHub Pages, `/` локально), `sourcemap: false`.
- `npm run build`: `tsc -b` → `vite build` → `node scripts/postbuild.mjs`.
- `scripts/postbuild.mjs` копирует `dist/index.html` в `dist/404.html`, чтобы GitHub Pages отдавал SPA для вложенных маршрутов.
- GitHub Actions:
  - `.github/workflows/ci.yml` — на push/PR запускает `content:check`, `typecheck`, `lint`, `test`, `build` с переменными Supabase;
  - `.github/workflows/deploy.yml` — на push в `main` (и вручную) запускает typecheck, lint, test, build и публикует `dist` на GitHub Pages.
- Переменные окружения сборки: `VITE_SUPABASE_URL` (публичный URL проекта) и `VITE_SUPABASE_PUBLISHABLE_KEY` (публикуемый ключ). Секретные ключи в клиент не попадают.

## Обработка ошибок и отказоустойчивость

- `AppError` и `toAppError` переводят коды Supabase Auth/PostgREST и сетевые сбои в понятные сообщения.
- Страницы данных показывают `ErrorState` с возможностью повторить запрос.
- Формы показывают ошибки полей через `FieldError` и уведомления `sonner`.
- Для черновика при переполнении или ошибке `localStorage` предусмотрены безопасные ограничения и статус сохранения.
- Blitz на сервере закрывает зависшие матчи без активности более 2 минут и автоматически завершает/продвигает раунды по серверному времени.
