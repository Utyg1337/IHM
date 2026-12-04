-- 0100. Банк заданий: темы, задания, приватные ответы и решения.
-- Ответы и решения намеренно лежат в отдельных таблицах без грантов
-- для anon/authenticated: клиент получает их только через RPC-проверку.

create type public.task_difficulty as enum ('basic', 'advanced', 'expert');
create type public.task_answer_type as enum ('integer', 'decimal', 'fraction', 'text');

create table public.topics (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.topics (id) on delete set null,
  slug text not null,
  title text not null,
  description text,
  exam_task_numbers smallint[] not null default '{}',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint topics_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint topics_title_length check (char_length(title) between 1 and 120),
  constraint topics_description_length check (description is null or char_length(description) <= 500),
  constraint topics_exam_task_numbers_range check (
    exam_task_numbers <@ array[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]::smallint[]
  ),
  constraint topics_sort_order_range check (sort_order between 0 and 100000)
);

create unique index topics_slug_key on public.topics (slug);
create index topics_parent_sort_idx on public.topics (parent_id, sort_order, title);
create index topics_sort_idx on public.topics (sort_order, title);

comment on table public.topics is
  'Дерево тем: разделы и подтемы с привязкой к номерам заданий ЕГЭ.';
comment on column public.topics.exam_task_numbers is
  'Номера заданий ЕГЭ, которые проверяют тему (1–19).';

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  task_number smallint not null,
  difficulty public.task_difficulty not null default 'basic',
  statement_md text not null,
  answer_type public.task_answer_type not null default 'decimal',
  image_url text,
  source text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint tasks_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint tasks_task_number_range check (task_number between 1 and 19),
  constraint tasks_statement_length check (char_length(statement_md) between 1 and 10000),
  constraint tasks_source_length check (source is null or char_length(source) <= 300),
  constraint tasks_image_url_format check (image_url is null or image_url ~ '^https?://')
);

create unique index tasks_slug_key on public.tasks (slug);
create index tasks_published_sort_idx on public.tasks (is_published, task_number, slug);
create index tasks_task_number_idx on public.tasks (task_number) where is_published;
create index tasks_difficulty_idx on public.tasks (difficulty) where is_published;
create index tasks_statement_trgm_idx on public.tasks using gin (statement_md extensions.gin_trgm_ops);

comment on table public.tasks is
  'Публичные условия заданий. Правильные ответы и решения — в приватных таблицах.';

create table public.task_answers (
  task_id uuid primary key references public.tasks (id) on delete cascade,
  correct_answer text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint task_answers_not_blank check (char_length(btrim(correct_answer)) > 0)
);

comment on table public.task_answers is
  'Приватные правильные ответы. Нет грантов для anon/authenticated.';

create table public.task_solutions (
  task_id uuid primary key references public.tasks (id) on delete cascade,
  solution_md text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint task_solutions_not_blank check (char_length(btrim(solution_md)) > 0)
);

comment on table public.task_solutions is
  'Приватные подробные решения. Выдаются RPC только после верного ответа.';

create table public.task_topics (
  task_id uuid not null references public.tasks (id) on delete cascade,
  topic_id uuid not null references public.topics (id) on delete cascade,
  is_primary boolean not null default false,
  created_at timestamptz not null default now(),
  primary key (task_id, topic_id)
);

create unique index task_topics_one_primary_idx
  on public.task_topics (task_id)
  where is_primary;
create index task_topics_topic_idx on public.task_topics (topic_id, task_id);

comment on table public.task_topics is
  'Связь многие-ко-многим; ровно одна тема задания помечается is_primary.';

create trigger topics_set_updated_at
  before update on public.topics
  for each row
  execute function public.set_updated_at();

create trigger tasks_set_updated_at
  before update on public.tasks
  for each row
  execute function public.set_updated_at();

create trigger task_answers_set_updated_at
  before update on public.task_answers
  for each row
  execute function public.set_updated_at();

create trigger task_solutions_set_updated_at
  before update on public.task_solutions
  for each row
  execute function public.set_updated_at();

alter table public.topics enable row level security;
alter table public.tasks enable row level security;
alter table public.task_answers enable row level security;
alter table public.task_solutions enable row level security;
alter table public.task_topics enable row level security;

create policy topics_select_public
  on public.topics
  for select
  to anon, authenticated
  using (true);

create policy topics_admin_manage
  on public.topics
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy tasks_select_published
  on public.tasks
  for select
  to anon, authenticated
  using (is_published);

create policy tasks_admin_manage
  on public.tasks
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy task_topics_select_published
  on public.task_topics
  for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.tasks t
      where t.id = task_topics.task_id
        and t.is_published
    )
  );

create policy task_topics_admin_manage
  on public.task_topics
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Закрываем приватные таблицы полностью. Даже admin читает ответы через
-- service role или SQL-миграции, а не через Data API.
revoke all on public.task_answers from anon, authenticated;
revoke all on public.task_solutions from anon, authenticated;

revoke all on public.topics from anon, authenticated;
revoke all on public.tasks from anon, authenticated;
revoke all on public.task_topics from anon, authenticated;

grant select on public.topics to anon, authenticated;
grant insert, update, delete on public.topics to authenticated;

grant select on public.tasks to anon, authenticated;
grant insert, update, delete on public.tasks to authenticated;

grant select on public.task_topics to anon, authenticated;
grant insert, update, delete on public.task_topics to authenticated;
