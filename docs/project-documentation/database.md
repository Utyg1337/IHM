# База данных

База данных — PostgreSQL в Supabase (проект `iqwfufzdavemtrjgppmc`). Схема описана SQL-миграциями в `supabase/migrations/`. В документации перечислены только реально созданные объекты.

## Перечисления (enums)

| Тип | Значения | Где используется |
|---|---|---|
| `app_role` | `student`, `teacher`, `admin` | роли пользователей в `user_roles` |
| `task_difficulty` | `basic`, `advanced`, `expert` | сложность задания |
| `task_answer_type` | `integer`, `decimal`, `fraction`, `text` | формат ответа задания |
| `practice_status` | `active`, `completed`, `abandoned` | статус тренировочной сессии |
| `blitz_match_kind` | `quick`, `private` | тип матча Blitz |
| `blitz_match_status` | `waiting`, `active`, `completed`, `cancelled` | статус матча |
| `blitz_round_status` | `pending`, `active`, `finished` | статус раунда |

## Таблицы

### Пользователи

- **`profiles`** — профиль пользователя. Первичный ключ `id` ссылается на `auth.users(id)` с каскадным удалением. Поля: `username` (уникальный индекс по `lower(username)`), `display_name` (до 64 символов), `avatar_url`, `grade` (8–12), `created_at`, `updated_at`. Ограничение формата логина: `^[A-Za-z0-9_]{3,32}$`.
- **`user_settings`** — настройки пользователя (`theme`, `blitz_sound`, `email_notifications`), привязаны к профилю.
- **`user_roles`** — роли пользователя (`user_id`, `role`), индекс по роли.

Триггер `on_auth_user_created` на `auth.users` вызывает `handle_new_user()` и автоматически создаёт профиль, настройки и роль `student` для нового пользователя. Триггеры `profiles_set_updated_at` и `user_settings_set_updated_at` обновляют `updated_at` через `set_updated_at()`.

### Контент

- **`topics`** — темы заданий: `id`, `parent_id` (иерархия тем), `slug`, `title`, `description`, `exam_task_numbers` (массив номеров ЕГЭ), `sort_order`, служебные даты.
- **`tasks`** — задания: `id`, `slug`, `task_number` (1–19), `difficulty`, `answer_type`, `statement_md`, `image_url`, `source`, `is_published`, служебные даты. URL изображения допускается абсолютный `http(s)` или локальный путь вида `/images/tasks/...`.
- **`task_answers`** — правильные ответы (`task_id`, `correct_answer`). Отдельная таблица без прав доступа для `anon`/`authenticated`.
- **`task_solutions`** — подробные решения (`task_id`, `solution_md`). Также закрыта от прямого доступа клиентов.
- **`task_topics`** — связь многие-ко-многим заданий и тем с признаком основной темы (`is_primary`).
- **`theory_sections`** — разделы теории: `slug`, `title`, `description`, `sort_order`, даты.
- **`theory_articles`** — статьи теории: `section_id`, `slug`, `title`, `description`, `content_md`, `sort_order`, `is_published`, даты.

Содержимое таблиц контента наполняется миграциями `*_content_seed.sql`, сгенерированными из `content/**`.

### Практика

- **`practice_sessions`** — тренировочные сессии: `user_id`, `status`, `task_count` (1–20), `solved_count` (0–`task_count`), `created_at`, `completed_at`. Индекс по `(user_id, created_at desc)`.
- **`practice_session_tasks`** — задания сессии: позиция, ссылка на задание, признак решения, число попыток.
- **`task_attempts`** — история попыток ответа: пользователь, задание, введённый ответ, признак верности, время (используется для статистики и достижений).

### Blitz

- **`blitz_matches`** — матчи: `kind`, `status`, `host_id`, `code` (6 символов `A–F0–9` для приватных комнат), `round_count` (по умолчанию 5), `round_seconds` (по умолчанию 30), `current_round`, временные метки `created_at`, `started_at`, `completed_at`.
- **`blitz_match_players`** — участники матча: `match_id`, `user_id`, `position`, `score`, `last_seen_at` и др.
- **`blitz_rounds`** — раунды матча: номер раунда, задание, статус, время начала и окончания.
- **`blitz_answers`** — ответы игроков в раундах: матч, раунд, пользователь, ответ, верность, начисленные очки, время отправки.
- **`blitz_queue`** — FIFO-очередь быстрого поиска соперника.

Таблицы `blitz_matches` и `blitz_match_players` добавлены в публикацию `supabase_realtime`, чтобы клиент получал изменения в реальном времени.

## Представления

- **`public_profiles`** — публичное представление профилей (без чувствительных полей), доступно для чтения `anon` и `authenticated`.

## Функции и RPC

### Общие и служебные

- `set_updated_at()` — триггерная функция обновления `updated_at`.
- `handle_new_user()` — создание профиля, настроек и роли при регистрации (недоступна для вызова клиентами).
- `is_admin()` — проверка роли администратора.
- `is_username_available(candidate text)` — проверка свободного логина без учёта регистра.
- `normalize_answer(value text)` и `answers_match(expected text, given text)` — нормализация и сравнение ответов; выполнение отозвано у клиентов и используется внутри серверных функций.
- `is_blitz_participant(p_match_id uuid)` — проверка участия в матче для RLS-политик.

### Контент

- `search_tasks(p_query, p_task_number, p_topic_slug, p_difficulty, p_page, p_page_size)` — поиск опубликованных заданий с фильтрами, темами и общим количеством; доступна `anon` и `authenticated`.
- `check_task_answer(task_id uuid, answer text)` — проверка ответа. Возвращает `is_correct`, а также `solution_md` и `correct_answer` только при верном ответе; до этого оба поля `null`. Доступна `anon` и `authenticated`.
- `reveal_task_answer(p_task_id uuid, p_wrong_attempts integer)` — возвращает правильный ответ только если передано `p_wrong_attempts >= 3`; решение не возвращает. Доступна `anon` и `authenticated`.

### Практика

- `start_practice_session(p_task_number, p_topic_slug, p_difficulty, p_task_count)` — подбирает задания по фильтрам и создаёт активную сессию.
- `get_practice_session(p_session_id uuid)` — возвращает сессию и её задания; решение отдаётся только для решённых заданий.
- `submit_practice_answer(p_session_id uuid, p_task_id uuid, p_answer text)` — проверяет ответ, записывает попытку, обновляет прогресс; возвращает результат и решение при верном ответе.
- `finish_practice_session(p_session_id uuid)` — завершает сессию.
- `get_my_practice_stats()` — агрегированная статистика практики пользователя.
- `get_my_practice_sessions(p_limit integer default 5)` — последние сессии пользователя.

Все функции практики доступны только роли `authenticated` и работают с `auth.uid()`.

### Blitz

- `enter_blitz_queue()` — ставит в очередь или подбирает соперника по FIFO и создаёт быстрый матч.
- `leave_blitz_queue()` — удаляет пользователя из очереди.
- `create_blitz_room()` — создаёт приватную комнату с кодом.
- `join_blitz_room(p_code text)` — присоединяет к комнате по коду.
- `start_blitz_match(p_match_id uuid)` — запускает матч (хост).
- `cancel_blitz_match(p_match_id uuid)` — отменяет матч (хост).
- `get_blitz_match(p_match_id uuid)` — возвращает состояние матча, игроков, активный/последний раунд; попутно обновляет `last_seen_at`, закрывает просроченные раунды и открывает следующий, закрывает зависшие матчи.
- `submit_blitz_answer(p_match_id uuid, p_answer text)` — проверяет ответ, начисляет очки на сервере, при ответе всех участников завершает раунд досрочно.
- `get_my_blitz_matches(p_limit integer default 5)` — последние матчи пользователя.
- Внутренние функции `blitz_seed_rounds`, `blitz_activate_round`, `blitz_close_stale_matches` — выполнение отозвано у клиентов, вызываются из серверных функций.

### Статистика

- `get_my_statistics()` — сводная статистика: практика, Blitz, активные дни, попытки.
- `get_my_task_number_stats()` — точность и количество попыток по номерам ЕГЭ.
- `get_my_achievements()` — 7 достижений с прогрессом, целью и признаком получения.

## Связи между таблицами (упрощённо)

```
auth.users 1──1 profiles 1──1 user_settings
                 │ 1──* user_roles
                 │ 1──* practice_sessions 1──* practice_session_tasks *──1 tasks
                 │ 1──* task_attempts *──1 tasks
                 │ 1──* blitz_match_players *──1 blitz_matches 1──* blitz_rounds 1──* blitz_answers
                 │ 1──* blitz_queue
topics 1──* topics (parent_id)
topics *──* tasks через task_topics
tasks 1──1 task_answers
tasks 1──1 task_solutions
theory_sections 1──* theory_articles
```

## Миграции

Все миграции лежат в `supabase/migrations/`:

- `20261204090000_init_extensions.sql` — расширение `pg_trgm` и `set_updated_at`.
- `20261204090100_users_profiles.sql` — профили, настройки, роли, представление, триггеры, RLS.
- `20261204090200_content_schema.sql` — темы, задания, ответы, решения, связи, RLS.
- `20261204090300_theory_schema.sql` — разделы и статьи теории, RLS.
- `20261204090400_content_rpc.sql` — `search_tasks`, первая версия `check_task_answer`.
- `20261204120000_practice.sql` — таблицы практики, нормализация ответов и RPC практики.
- `20261204130000_blitz.sql` — таблицы и RPC Blitz, публикация Realtime.
- `20261204131000_blitz_stale.sql` — закрытие зависших матчей и обновлённые `enter_blitz_queue`/`create_blitz_room`.
- `20261204131100_image_urls.sql` — допуск локальных путей `/images/...` в `tasks.image_url`.
- `20261204140000_statistics.sql` — RPC статистики и достижений.
- `20261204150000_answer_display.sql` — выдача правильного ответа после верного ответа в заданиях и практике.
- `20261204150100_blitz_round_end.sql` — досрочное завершение раунда Blitz.
- `20261204150200_blitz_round_advance.sql` — немедленное открытие следующего раунда в `get_blitz_match`.
- `20261204160000_reveal_answer.sql` — `reveal_task_answer` после трёх ошибок.
- `20261214100000_blitz_player_stats.sql` — расширенная статистика игрока Blitz (ответы, серия, категория задания).
- Серия `*_content_seed.sql` — идемпотентное наполнение контента; последняя: `20261214131130_content_seed.sql`.

## Типы TypeScript

Сгенерированные типы схемы лежат в `src/types/database.types.ts` и обновляются командами `npm run db:types` (удалённый проект) или `npm run db:types:local` (локальный Supabase). Прикладные типы ответов RPC и UI описаны в `src/types/api.ts` и `src/types/db.ts`.
