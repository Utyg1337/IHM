# Технологии

Все версии приведены по `package.json` на момент составления документации. В проекте нет неиспользуемых заявленных технологий вроде Supabase Edge Functions, Supabase Storage или пакета Radix UI.

## Клиентское приложение

| Технология | Версия | Назначение |
|---|---|---|
| React | 19.3.1 | Построение интерфейса, функциональные компоненты и хуки |
| React DOM | 19.3.1 | Рендер в браузере |
| TypeScript | ~5.9.3 | Статическая типизация |
| Vite | 8.4.1 | Дев-сервер и production-сборка |
| `@vitejs/plugin-react` | 6.3.1 | Поддержка React в Vite |
| React Router DOM | 7.18.7 | Маршрутизация (`createBrowserRouter`, lazy-страницы, guards) |
| TanStack Query | 5.108.4 | Серверное состояние, кэширование, инвалидация запросов |
| Tailwind CSS | 4.3.5 | Утилитарная стилизация |
| `@tailwindcss/vite` | 4.3.5 | Интеграция Tailwind с Vite |
| shadcn/ui-компоненты | локальные файлы | `src/components/ui/*` в стиле new-york, настроены через `components.json`; Radix UI не подключён |
| class-variance-authority | 0.7.1 | Варианты UI-компонентов |
| clsx + tailwind-merge | 2.1.1 / 3.7.3 | Объединение CSS-классов (`cn`) |
| lucide-react | 1.87.0 | Иконки интерфейса |
| sonner | 2.0.8 | Всплывающие уведомления |

## Формы и валидация

| Технология | Версия | Назначение |
|---|---|---|
| react-hook-form | 7.92.0 | Управление формами |
| `@hookform/resolvers` | 7.0.10 | Интеграция zod-схем с формами |
| zod | 4.6.7 | Валидация форм, переменных окружения и контента в скриптах |

## Математика и контент

| Технология | Версия | Назначение |
|---|---|---|
| KaTeX | 0.19.1 | Рендер математических формул |
| react-markdown | 10.1.0 | Рендер Markdown в React без исполнения сырого HTML |
| remark-gfm | 4.0.1 | Таблицы и расширения GitHub Flavored Markdown |
| remark-math | 6.0.0 | Разбор математических выражений в Markdown |
| rehype-katex | 7.0.1 | Преобразование формул в разметку KaTeX |
| rehype-slug | 6.0.0 | Автоматические id для заголовков |

## Бэкенд: Supabase

| Компонент | Использование в проекте |
|---|---|
| `@supabase/supabase-js` 2.120.0 | Единственный клиент для работы с Supabase |
| Supabase Auth | Регистрация, вход, выход, сброс пароля, подтверждение e-mail; поток PKCE, хранение сессии в браузере под ключом `ege-math-auth` |
| PostgreSQL | Таблицы, представление, перечисления, индексы, RLS, триггеры, RPC-функции |
| Supabase Realtime | Публикация таблиц `blitz_matches` и `blitz_match_players` для обновления матчей Blitz |
| Supabase CLI | Применение миграций и генерация типов (`npm run db:types`, `npm run db:types:local`) |

Не используются: Supabase Edge Functions (каталога `supabase/functions` нет), Supabase Storage (загрузка файлов и бакеты отсутствуют).

## Хранение на стороне браузера

| Что хранится | Ключ / механизм |
|---|---|
| Сессия Supabase Auth | `localStorage`/клиентское хранилище Supabase, ключ `ege-math-auth` |
| Черновики по заданиям | `localStorage`, префикс `ege:draft:v1:` + `task:<slug>` |
| Настройка звука Blitz | `localStorage`, ключ `ege:blitz-sound:v1`; синхронизируется с `user_settings.blitz_sound` |
| Звуки Blitz | Web Audio API, синтез без внешних аудиофайлов |

## Инструменты разработки и качества

| Инструмент | Версия | Назначение |
|---|---|---|
| ESLint | 9.39.5 | Линтинг TypeScript/React |
| `@eslint/js`, `typescript-eslint` | 9.39.5 / 8.74.0 | Базовые правила и правила TypeScript |
| eslint-plugin-react-hooks | 7.1.1 | Проверка правил хуков |
| eslint-plugin-react-refresh | 0.5.8 | Проверка Fast Refresh |
| Vitest | 5.1.2 | Юнит-тесты (5 файлов, 22 теста) |
| globals | 17.15.0 | Глобальные переменные браузера для ESLint |
| `@types/node`, `@types/react`, `@types/react-dom` | 26.6.11 / 19.3.3 / 19.3.0 | Типы |

## Node.js и npm

- Требование в `package.json`: Node.js `>=22`.
- В GitHub Actions используется Node.js 26.
- Скрипты запускаются через npm (`dev`, `build`, `preview`, `typecheck`, `lint`, `test`, `test:watch`, `content:build`, `content:check`, `content:images`, `db:types`, `db:types:local`).

## Развёртывание и CI/CD

| Инструмент | Назначение |
|---|---|
| GitHub Actions | Автоматические проверки и деплой |
| GitHub Pages | Хостинг статической production-сборки |
| `actions/checkout@v7`, `actions/setup-node@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5`, `actions/deploy-pages@v5` | Шаги workflow |

- `ci.yml`: проверка контента, типы, линтер, тесты, сборка.
- `deploy.yml`: типы, линтер, тесты, сборка с переменными Supabase и деплой `dist` на GitHub Pages.
- Переменные сборки: `VITE_SUPABASE_URL` (repository variable) и `VITE_SUPABASE_PUBLISHABLE_KEY` (repository secret, но публикуемый ключ клиента).

## Форматы файлов и ассеты

- Шрифт — Montserrat: локальные вариативные woff2-файлы в `src/assets/fonts/` (кириллица, латиница, расширенная латиница), подключены через `@font-face` в `src/index.css`; запасной стек — системные sans-serif.
- Логотип и фавикон — минималистичные двухцветные SVG (синий + оранжевый) в `public/brand/` и `public/favicon.svg`; в интерфейсе логотип рендерится inline-компонентом `BrandLogo`, чтобы использовать шрифт Montserrat в надписи.
- Иллюстрации заданий — SVG в `public/images/tasks/` (19 файлов).
- Теория — Markdown с frontmatter и LaTeX-формулами в `content/theory/`.
- Задания и темы — JSON в `content/`.
- Миграции — SQL в `supabase/migrations/`.
