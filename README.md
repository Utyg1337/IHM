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
- Supabase CLI — для миграций и генерации типов
- Docker Desktop — только если нужен локальный Supabase (`supabase start`)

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
| `npm run content:build` | Новая миграция контента `supabase/migrations/*_content_seed.sql` из `content/**` |
| `npm run content:check` | Проверка, что последняя миграция контента соответствует `content/**` |
| `npm run db:types` | Генерация типов БД из связанного проекта Supabase |
| `npm run db:types:local` | Генерация типов БД из локального Supabase |

## База данных

Схема БД описана SQL-миграциями в `supabase/migrations/`. Применение к удалённому
проекту:

```bash
supabase login          # или переменная SUPABASE_ACCESS_TOKEN
supabase link --project-ref <project-ref>
supabase db push --remote
npm run db:types
```

В Supabase CLI 3 команды без `--remote` работают с локальным стеком, поэтому
флаг обязателен: миграции применяются к связанному облачному проекту.

`SUPABASE_ACCESS_TOKEN` можно хранить в `.env.local` — файл игнорируется Git.
Локальный Supabase (`supabase start`, `supabase db reset`) требует Docker и нужен
только для экспериментов: рабочая схема живёт в удалённом проекте.

Типы в `src/types/database.types.ts` генерируются, поэтому меняйте схему
миграциями, а не типами.

## Контент и банк заданий

Задания и теория хранятся в БД, а авторские исходники — в `content/**`:

```
content/
  topics.json                    дерево тем
  tasks/<topic>.json              задания по темам
  theory/sections.json           разделы теории
  theory/<section>/<slug>.md     статьи с frontmatter
```

Формат проверяется zod-схемами в `scripts/build-seed.mjs`: уникальные slug, ссылки на
существующие темы, корректный формат ответа и валидность каждой формулы KaTeX.

```bash
npm run content:build   # создать миграцию, если контент изменился
npm run content:check   # CI: последняя миграция должна совпадать с content/**
```

Контент доставляется версионированными миграциями. Если `content/**` изменился,
`content:build` создаёт новый файл `supabase/migrations/<версия>_content_seed.sql`
с идемпотентными `insert ... on conflict ... do update`. Обычный `supabase db push
--remote` применяет его на проде и обновляет изменённые темы, задания и статьи.

Почему не `supabase/seed.sql`: в CLI 3.5 `db push --include-seed` обновлял хэш сида,
но не выполнял сам сид, если миграций не было, — правки контента молча не доезжали
до базы. Версионированная миграция запускается ровно один раз и гарантированно
попадает в историю. Не редактируйте сгенерированный файл вручную — правьте
`content/**`.

Схема банка заданий:

- `topics` — дерево тем, номера заданий ЕГЭ и порядок сортировки;
- `tasks` — условия, номер задания, сложность, формат ответа, источник, публикация;
- `task_answers` и `task_solutions` — приватные таблицы без грантов для `anon`/`authenticated`;
- `task_topics` — связь многие-ко-многим с флагом основной темы;
- `theory_sections`, `theory_articles` — разделы и статьи теории.

Ответ проверяет `check_task_answer(task_id, answer)` на сервере: нормализуются регистр,
пробелы, запятая/точка и числовые представления. Решение возвращается только при верном
ответе. Поиск и фильтры выполняет `search_tasks(...)` с пагинацией; индексы покрывают
номер задания, сложность, темы и поиск по тексту.

Банк покрывает все 19 номеров профильного ЕГЭ: планиметрия, векторы и стереометрия (№ 1–3),
вероятность (№ 4–5), уравнения, вычисления, производная, прикладные и текстовые задачи,
графики и исследование функций (№ 6–12), а также уравнения, неравенства, экономику,
планиметрию, параметр и теорию чисел (№ 13–19). Темы собраны в разделы «Геометрия»,
«Алгебра и начала анализа» и «Вероятность и статистика».

Иллюстрации задаются полем `imageUrl`: путь от корня сайта (`/images/tasks/...`) или
абсолютный URL. Локальные SVG лежат в `public/images/tasks` и пересобираются командой
`npm run content:images`. На клиенте `resolveAssetUrl` добавляет базовый путь Vite,
поэтому картинки работают и локально, и на GitHub Pages; иллюстрации не содержат
числовых ответов, только исходные данные задачи.

Маршруты: `/tasks`, `/tasks/:taskId`, `/theory`, `/theory/:section`,
`/theory/:section/:topic`.

## Практика и Блиц

Оба режима требуют входа. Клиент не пишет в таблицы напрямую: сессии, ответы и очки
создаются только через `security definer` RPC, а RLS оставляет пользователю чтение
своих записей.

- `/practice` — сборка тренировки по номеру ЕГЭ, теме, сложности и размеру;
- `/practice/:sessionId` — задания, проверка ответа, решение после верного ответа,
  прогресс и досрочное завершение;
- `/blitz` — быстрый поиск, приватная комната по коду и история матчей;
- `/blitz/match/:matchId` — ожидание соперника, синхронные раунды, счёт и итоги;
- `/statistics` — сводная статистика, точность по номерам ЕГЭ и достижения.

Практика: `start_practice_session`, `get_practice_session`, `submit_practice_answer`,
`finish_practice_session`, `get_my_practice_stats`, `get_my_practice_sessions`.

Блиц: `enter_blitz_queue` (FIFO-очередь), `create_blitz_room` / `join_blitz_room`,
`start_blitz_match`, `get_blitz_match` (лениво двигает раунды по серверному времени),
`submit_blitz_answer` (проверка ответа, таймер и очки только на сервере),
`get_my_blitz_matches`. Брошенные матчи без активности закрываются автоматически.

Статистика: `get_my_statistics`, `get_my_task_number_stats`, `get_my_achievements`.
Все агрегаты считаются на сервере по попыткам практики и ответам Блица.

## Авторизация

Supabase Auth: e-mail и пароль, поток PKCE. Статус сессии хранится в `AuthProvider`,
поэтому защищённые маршруты не редиректят, пока сессия восстанавливается.

- `/login`, `/register` — только для гостей;
- `/reset-password` — запрос ссылки и установка нового пароля;
- `/auth/callback` — возврат после подтверждения e-mail;
- `/profile` — только для авторизованных.

Профиль создаётся триггером `handle_new_user` при регистрации: логин берётся из
метаданных, при совпадении добавляется числовой суффикс.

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
