# Карта файлов и каталогов

Ниже перечислены реальные файлы и каталоги проекта. Пути указаны относительно корня репозитория.

## Корень репозитория

| Путь | Назначение |
|---|---|
| `index.html` | HTML-оболочка SPA: язык `ru`, фавикон `/favicon.svg`, `theme-color`, мета-описание, точка монтирования `#root` |
| `package.json` | Зависимости и npm-скрипты |
| `package-lock.json` | Зафиксированные версии зависимостей |
| `vite.config.ts` | Конфигурация Vite: React, Tailwind, alias `@`, `base` из `GITHUB_REPOSITORY`, выход в `dist` |
| `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` | Конфигурация TypeScript |
| `eslint.config.js` | Правила ESLint (TypeScript, React Hooks, React Refresh) |
| `components.json` | Конфигурация генератора компонентов shadcn/ui (стиль new-york, иконки lucide) |
| `.env.example` | Шаблон публичных переменных Supabase и закомментированного токена CLI |
| `AGENTS.md` | Соглашения и требования к проекту |
| `README.md` | Краткое описание, команды и инструкция по развёртыванию |
| `.github/workflows/ci.yml` | CI: проверка контента, типов, линтер, тесты, сборка |
| `.github/workflows/deploy.yml` | Сборка и публикация на GitHub Pages |
| `docs/project-documentation/` | Данная документация |

## `public/`

| Путь | Назначение |
|---|---|
| `public/favicon.svg` | Двухцветный фавикон бренда: синий квадрат с оранжевой книгой и пламенем |
| `public/brand/logo-horizontal.svg` | Горизонтальный логотип для тёмного фона: знак + вертикальная синяя надпись I Hate Math |
| `public/brand/logo-horizontal-light.svg` | Горизонтальный логотип для светлого фона |
| `public/brand/logo-mark.svg` | Компактный знак без надписи: синяя раскрытая книга с оранжевым пламенем |
| `public/brand/logo-mark-light.svg` | Компактный знак для светлого фона |
| `public/robots.txt` | Файл для поисковых роботов |
| `public/images/tasks/` | 19 SVG-иллюстраций к заданиям |

## `src/`

### Корневые файлы

| Путь | Назначение |
|---|---|
| `src/main.tsx` | Точка входа: QueryClientProvider, AuthProvider, RouterProvider |
| `src/router.tsx` | Все маршруты, lazy-загрузка страниц, guards, basename |
| `src/index.css` | Tailwind CSS, KaTeX CSS, токены тёмной темы, классы фона, анимации Blitz, reduced-motion |
| `src/vite-env.d.ts` | Типы переменных окружения Vite |

### `src/pages/` — страницы маршрутов

| Файл | Маршрут / назначение |
|---|---|
| `HomePage.tsx` | `/` — главная |
| `TheoryPage.tsx` | `/theory` — разделы теории |
| `TheoryTopicPage.tsx` | `/theory/:section` — статьи раздела |
| `TheoryArticlePage.tsx` | `/theory/:section/:topic` — статья |
| `TaskBankPage.tsx` | `/tasks` — база заданий |
| `TaskDetailPage.tsx` | `/tasks/:taskId` — карточка задания |
| `PracticeSetupPage.tsx` | `/practice` — настройка практики и активные сессии |
| `PracticeSessionPage.tsx` | `/practice/:sessionId` — прохождение практики |
| `BlitzLobbyPage.tsx` | `/blitz` — лобби Blitz |
| `BlitzMatchPage.tsx` | `/blitz/match/:matchId` — комната и матч Blitz |
| `StatisticsPage.tsx` | `/statistics` — статистика |
| `ProfilePage.tsx` | `/profile` — профиль |
| `LoginPage.tsx` | `/login` — вход |
| `RegisterPage.tsx` | `/register` — регистрация |
| `ResetPasswordPage.tsx` | `/reset-password` — сброс пароля |
| `AuthCallbackPage.tsx` | `/auth/callback` — обработка ссылки подтверждения |
| `NotFoundPage.tsx` | `*` — страница 404 |

### `src/features/`

| Путь | Назначение |
|---|---|
| `features/auth/AuthProvider.tsx` | Провайдер сессии и методов аутентификации |
| `features/auth/auth-context.ts` | Контекст и хук авторизации |
| `features/auth/validation.ts` | Zod-схемы форм входа, регистрации, сброса пароля, профиля |
| `features/auth/components/AuthCard.tsx` | Общая карточка страниц авторизации с логотипом |
| `features/auth/components/HeaderAuth.tsx` | Ссылки входа/регистрации и меню пользователя в шапке |
| `features/auth/components/ProtectedRoute.tsx` | Защита приватных маршрутов |
| `features/auth/components/GuestOnlyRoute.tsx` | Ограничение доступа для авторизованных к login/register |
| `features/draft/DraftPanel.tsx` | Панель-портал черновика |
| `features/draft/DraftCanvas.tsx` | Canvas-редактор: инструменты, цвета, толщина, undo/redo, автосохранение |
| `features/draft/draft-storage.ts` | Типы штрихов, чтение/запись/очистка `localStorage`, лимиты |
| `features/draft/draft-storage.test.ts` | Тесты хранилища черновика |
| `features/blitz/sound.ts` | Синтез звуков через Web Audio API |
| `features/blitz/useBlitzSound.ts` | Состояние звука, localStorage, синхронизация с настройками пользователя |
| `features/blitz/useBlitzRealtime.ts` | Подписка Supabase Realtime на матч и игроков |
| `features/practice/PracticeSummary.tsx` | Блок статистики практики и последних сессий в профиле |
| `features/statistics/StatisticsSummary.tsx` | Сводные показатели статистики |
| `features/statistics/TaskNumberAccuracy.tsx` | Точность по номерам ЕГЭ |
| `features/statistics/AchievementsGrid.tsx` | Сетка достижений с прогрессом |
| `features/tasks/task-labels.ts` | Русские подписи сложности и типов ответов |

### `src/components/`

| Путь | Назначение |
|---|---|
| `components/brand/BrandLogo.tsx` | Inline SVG-логотип (варианты horizontal/mark, тема dark/light, шрифт Montserrat, два цвета) |
| `components/layout/AppLayout.tsx` | Общий каркас страниц |
| `components/layout/Header.tsx` | Липкая шапка с логотипом, навигацией, авторизацией и мобильным меню |
| `components/layout/Footer.tsx` | Подвал с компактным знаком и подписью |
| `components/layout/AppBackground.tsx` | Декоративный многослойный фон |
| `components/layout/nav-items.ts` | Конфигурация пунктов меню |
| `components/content/RichText.tsx` | Рендер Markdown + GFM + KaTeX без исполнения сырого HTML |
| `components/content/TableOfContents.tsx` | Оглавление статьи |
| `components/content/headings.ts` | Извлечение заголовков для оглавления |
| `components/content/headings.test.ts` | Тесты извлечения заголовков |
| `components/common/PageHeader.tsx` | Заголовок страницы |
| `components/common/EmptyState.tsx` | Состояние «пусто» |
| `components/common/ErrorState.tsx` | Состояние ошибки с кнопкой повтора |
| `components/common/Skeletons.tsx` | Скелетоны загрузки |
| `components/common/ComingSoon.tsx` | Вспомогательный компонент-заглушка |
| `components/ui/` | Базовые элементы: `badge.tsx`, `button.tsx`, `card.tsx`, `input.tsx`, `label.tsx`, `select.tsx`, `skeleton.tsx` |

### `src/services/`

| Файл | Назначение |
|---|---|
| `auth.service.ts` | Аутентификация Supabase |
| `profile.service.ts` | Профиль, настройки, роли, проверка логина |
| `topics.service.ts` | Темы |
| `theory.service.ts` | Разделы и статьи теории |
| `tasks.service.ts` | Поиск и карточка задания, проверка и показ ответа |
| `practice.service.ts` | RPC практики |
| `blitz.service.ts` | RPC Blitz |
| `statistics.service.ts` | RPC статистики и достижений |
| `queryKeys.ts` | Ключи TanStack Query |
| `errors.ts` | Класс `AppError` и преобразование ошибок |
| `errors.test.ts` | Тесты преобразования ошибок |

### `src/lib/`, `src/types/`

| Путь | Назначение |
|---|---|
| `lib/env.ts` | Валидация переменных окружения |
| `lib/supabase.ts` | Ленивый singleton клиента Supabase |
| `lib/queryClient.ts` | Настройки TanStack Query |
| `lib/assets.ts` | `resolveAssetUrl` для путей с учётом base path |
| `lib/assets.test.ts` | Тесты `resolveAssetUrl` |
| `lib/utils.ts` | `cn` и вспомогательные функции |
| `lib/utils.test.ts` | Тесты утилит |
| `types/api.ts` | Прикладные типы API и UI |
| `types/database.types.ts` | Сгенерированные типы Supabase |
| `types/db.ts` | Вспомогательные типы БД |

## `src/assets/`

| Путь | Назначение |
|---|---|
| `src/assets/fonts/montserrat-cyrillic.woff2` | Вариативный шрифт Montserrat, кириллица |
| `src/assets/fonts/montserrat-latin.woff2` | Вариативный шрифт Montserrat, латиница |
| `src/assets/fonts/montserrat-latin-ext.woff2` | Вариативный шрифт Montserrat, расширенная латиница |

## `supabase/`

| Путь | Назначение |
|---|---|
| `supabase/config.jsonc` | Конфигурация локального/связанного проекта Supabase |
| `supabase/migrations/` | 21 SQL-миграция: схема, RLS, RPC, публикация Realtime и seed-миграции контента |

Ключевые группы миграций: расширения (`20261204090000`), пользователи (`20261204090100`), контент (`20261204090200`, `20261204090300`, `20261204090400`), практика (`20261204120000`), Blitz (`20261204130000`, `20261204131000`, `20261204150100`, `20261204150200`, `20261214100000`), изображения (`20261204131100`), статистика (`20261204140000`), отображение ответов (`20261204150000`, `20261204160000`), seed-миграции (`*_content_seed.sql`).

## `content/`

| Путь | Назначение |
|---|---|
| `content/topics.json` | 16 тем с иерархией и номерами ЕГЭ |
| `content/tasks/*.json` | 18 файлов с 212 авторскими заданиями: `applied`, `derivative`, `economics`, `equations`, `extra-advanced`, `extra-algebra`, `extra-geometry`, `extra-probability`, `functions`, `inequalities`, `number-theory`, `parameter`, `percentages`, `planimetry`, `probability`, `stereometry`, `trigonometry`, `vectors` |
| `content/theory/sections.json` | 2 раздела теории |
| `content/theory/algebra/percentages.md` | Статья «Проценты» |
| `content/theory/algebra/trigonometry.md` | Статья «Тригонометрия» |
| `content/theory/algebra/derivative.md` | Статья «Производная» |
| `content/theory/probability/probability.md` | Статья «Вероятность» |

## `scripts/`

| Файл | Назначение |
|---|---|
| `scripts/build-seed.mjs` | Валидация `content/**` и генерация/проверка seed-миграции |
| `scripts/build-task-images.mjs` | Генерация SVG-иллюстраций заданий |
| `scripts/postbuild.mjs` | Копирование `dist/index.html` в `dist/404.html` |

## Тесты

Всего 5 тестовых файлов (22 теста):

- `src/components/content/headings.test.ts`;
- `src/features/draft/draft-storage.test.ts`;
- `src/lib/assets.test.ts`;
- `src/lib/utils.test.ts`;
- `src/services/errors.test.ts`.
