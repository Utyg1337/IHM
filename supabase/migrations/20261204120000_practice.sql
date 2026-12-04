-- 0300. Практика: сессии, задания сессии и история попыток.
-- Все записи создаются и изменяются только через security definer RPC,
-- поэтому клиент не может подделать результат или выбрать ответы.

create type public.practice_status as enum ('active', 'completed', 'abandoned');

create table public.practice_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  status public.practice_status not null default 'active',
  task_count smallint not null,
  solved_count smallint not null default 0,
  created_at timestamptz not null default now(),
  completed_at timestamptz,
  constraint practice_sessions_task_count_range check (task_count between 1 and 20),
  constraint practice_sessions_solved_count_range check (solved_count between 0 and task_count)
);

comment on table public.practice_sessions is
  'Тренировочные сессии пользователя: набор заданий и прогресс решения.';

create index practice_sessions_user_created_idx
  on public.practice_sessions (user_id, created_at desc);
create index practice_sessions_active_idx
  on public.practice_sessions (user_id, created_at desc)
  where status = 'active';

create table public.practice_session_tasks (
  session_id uuid not null references public.practice_sessions (id) on delete cascade,
  task_id uuid not null references public.tasks (id) on delete cascade,
  position smallint not null,
  attempts smallint not null default 0,
  is_correct boolean not null default false,
  first_answered_at timestamptz,
  solved_at timestamptz,
  primary key (session_id, position),
  unique (session_id, task_id),
  constraint practice_session_tasks_position_range check (position between 1 and 20),
  constraint practice_session_tasks_attempts_range check (attempts >= 0)
);

comment on table public.practice_session_tasks is
  'Состав сессии: задание, порядковый номер, число попыток и статус решения.';

create index practice_session_tasks_task_idx
  on public.practice_session_tasks (task_id);

create table public.task_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  task_id uuid not null references public.tasks (id) on delete cascade,
  session_id uuid references public.practice_sessions (id) on delete set null,
  answer text not null,
  is_correct boolean not null,
  created_at timestamptz not null default now(),
  constraint task_attempts_answer_length check (char_length(answer) between 1 and 200)
);

comment on table public.task_attempts is
  'История ответов пользователя. Основа статистики и будущего Blitz.';

create index task_attempts_user_created_idx
  on public.task_attempts (user_id, created_at desc);
create index task_attempts_task_idx
  on public.task_attempts (task_id, is_correct);

alter table public.practice_sessions enable row level security;
alter table public.practice_session_tasks enable row level security;
alter table public.task_attempts enable row level security;

create policy practice_sessions_select_own
  on public.practice_sessions
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy practice_session_tasks_select_own
  on public.practice_session_tasks
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.practice_sessions s
      where s.id = practice_session_tasks.session_id
        and s.user_id = auth.uid()
    )
  );

create policy task_attempts_select_own
  on public.task_attempts
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Прямая запись запрещена: только функции ниже.
revoke all on public.practice_sessions from anon, authenticated;
revoke all on public.practice_session_tasks from anon, authenticated;
revoke all on public.task_attempts from anon, authenticated;

grant select on public.practice_sessions to authenticated;
grant select on public.practice_session_tasks to authenticated;
grant select on public.task_attempts to authenticated;

/**
 * Единая нормализация ответа: регистр, пробелы, десятичная запятая,
 * юникодный минус и ведущий плюс.
 */
create or replace function public.normalize_answer(value text)
returns text
language sql
immutable
set search_path = ''
as $$
  select case
    when value is null then null
    else regexp_replace(
      regexp_replace(
        replace(replace(lower(btrim(value)), ',', '.'), '−', '-'),
        '[[:space:]]+',
        '',
        'g'
      ),
      '^\+',
      ''
    )
  end;
$$;

comment on function public.normalize_answer(text) is
  'Приводит ответ к сравнимому виду: регистр, пробелы, запятая в дроби, минус.';

/** Сравнивает ответы с учётом нормализации и числовых представлений. */
create or replace function public.answers_match(expected text, given text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  with values as (
    select
      public.normalize_answer(expected) as expected,
      public.normalize_answer(given) as given
  )
  select case
    when expected is null or given is null then false
    when expected = given then true
    when given ~ '^-?[0-9]+([.][0-9]+)?$'
      and expected ~ '^-?[0-9]+([.][0-9]+)?$'
      then given::numeric = expected::numeric
    else false
  end
  from values;
$$;

comment on function public.answers_match(text, text) is
  'true, если ответы совпадают после нормализации или как равные числа.';

-- Переводим проверку из банка заданий на общую реализацию.
create or replace function public.check_task_answer(task_id uuid, answer text)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_variable
declare
  v_correct text;
  v_solution text;
  v_is_correct boolean := false;
begin
  select ta.correct_answer
    into v_correct
  from public.task_answers ta
  join public.tasks t on t.id = ta.task_id
  where ta.task_id = task_id
    and t.is_published;

  if v_correct is null then
    return jsonb_build_object('is_correct', false, 'solution_md', null);
  end if;

  v_is_correct := public.answers_match(v_correct, answer);

  if v_is_correct then
    select ts.solution_md
      into v_solution
    from public.task_solutions ts
    where ts.task_id = task_id;
  end if;

  return jsonb_build_object(
    'is_correct', v_is_correct,
    'solution_md', case when v_is_correct then v_solution else null end
  );
end;
$$;

/**
 * Создаёт сессию из случайных опубликованных заданий по фильтрам.
 * Возвращает идентификатор сессии; задания клиент получает отдельно.
 */
create or replace function public.start_practice_session(
  p_task_number smallint default null,
  p_topic_slug text default null,
  p_difficulty public.task_difficulty default null,
  p_size integer default 10
)
returns uuid
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_session uuid;
  v_count integer;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт, чтобы начать практику' using errcode = '28000';
  end if;

  p_size := greatest(1, least(coalesce(p_size, 10), 20));

  insert into public.practice_sessions (user_id, task_count)
  values (v_user, 1)
  returning id into v_session;

  with picked as (
    select t.id, random() as sort_key
    from public.tasks t
    where t.is_published
      and (p_task_number is null or t.task_number = p_task_number)
      and (p_difficulty is null or t.difficulty = p_difficulty)
      and (
        p_topic_slug is null
        or exists (
          with recursive topic_tree as (
            select id
            from public.topics
            where slug = p_topic_slug
            union
            select child.id
            from public.topics child
            join topic_tree parent on child.parent_id = parent.id
          )
          select 1
          from public.task_topics tt
          join topic_tree tree on tree.id = tt.topic_id
          where tt.task_id = t.id
        )
      )
    order by sort_key
    limit p_size
  )
  insert into public.practice_session_tasks (session_id, task_id, position)
  select v_session, picked.id, (row_number() over (order by picked.sort_key))::smallint
  from picked;

  select count(*)
    into v_count
  from public.practice_session_tasks
  where session_id = v_session;

  if v_count = 0 then
    delete from public.practice_sessions where id = v_session;
    raise exception 'По выбранным фильтрам не нашлось заданий' using errcode = 'P0002';
  end if;

  update public.practice_sessions
  set task_count = v_count
  where id = v_session;

  return v_session;
end;
$$;

comment on function public.start_practice_session is
  'Создаёт тренировочную сессию из случайных заданий по фильтрам.';

/**
 * Возвращает сессию владельцу. Решение включается только для решённых заданий,
 * поэтому клиент не может подсмотреть ответы заранее.
 */
create or replace function public.get_practice_session(p_session_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_session public.practice_sessions;
  v_tasks jsonb;
begin
  select *
    into v_session
  from public.practice_sessions s
  where s.id = p_session_id
    and s.user_id = v_user;

  if not found then
    return null;
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'position', st.position,
        'taskId', t.id,
        'slug', t.slug,
        'taskNumber', t.task_number,
        'difficulty', t.difficulty,
        'statementMd', t.statement_md,
        'answerType', t.answer_type,
        'imageUrl', t.image_url,
        'source', t.source,
        'isCorrect', st.is_correct,
        'attempts', st.attempts,
        'solutionMd', case when st.is_correct then sol.solution_md else null end
      )
      order by st.position
    ),
    '[]'::jsonb
  )
  into v_tasks
  from public.practice_session_tasks st
  join public.tasks t on t.id = st.task_id
  left join public.task_solutions sol on sol.task_id = st.task_id
  where st.session_id = p_session_id;

  return jsonb_build_object(
    'id', v_session.id,
    'status', v_session.status,
    'taskCount', v_session.task_count,
    'solvedCount', v_session.solved_count,
    'createdAt', v_session.created_at,
    'completedAt', v_session.completed_at,
    'tasks', v_tasks
  );
end;
$$;

comment on function public.get_practice_session is
  'Возвращает сессию владельцу; решения только для решённых заданий.';

/**
 * Проверяет ответ в рамках сессии, пишет попытку и обновляет прогресс.
 * Повторные неверные ответы разрешены; после верного задание закрывается.
 */
create or replace function public.submit_practice_answer(
  p_session_id uuid,
  p_task_id uuid,
  p_answer text
)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_session public.practice_sessions;
  v_attempts smallint;
  v_task_correct boolean;
  v_correct text;
  v_solution text;
  v_is_correct boolean := false;
  v_solved integer;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт, чтобы продолжить' using errcode = '28000';
  end if;

  select *
    into v_session
  from public.practice_sessions s
  where s.id = p_session_id
    and s.user_id = v_user
  for update;

  if not found then
    raise exception 'Сессия не найдена' using errcode = 'P0002';
  end if;

  if v_session.status <> 'active' then
    raise exception 'Сессия уже завершена' using errcode = 'P0001';
  end if;

  select st.attempts, st.is_correct
    into v_attempts, v_task_correct
  from public.practice_session_tasks st
  where st.session_id = p_session_id
    and st.task_id = p_task_id;

  if not found then
    raise exception 'Задание не входит в эту сессию' using errcode = 'P0002';
  end if;

  if v_task_correct then
    select ts.solution_md
      into v_solution
    from public.task_solutions ts
    where ts.task_id = p_task_id;

    return jsonb_build_object(
      'isCorrect', true,
      'alreadySolved', true,
      'solutionMd', v_solution,
      'solvedCount', v_session.solved_count,
      'taskCount', v_session.task_count,
      'sessionCompleted', v_session.status = 'completed'
    );
  end if;

  if nullif(btrim(coalesce(p_answer, '')), '') is null then
    raise exception 'Введите ответ' using errcode = 'P0001';
  end if;

  select ta.correct_answer
    into v_correct
  from public.task_answers ta
  join public.tasks t on t.id = ta.task_id
  where ta.task_id = p_task_id
    and t.is_published;

  if v_correct is null then
    raise exception 'У задания нет правильного ответа' using errcode = 'P0002';
  end if;

  v_is_correct := public.answers_match(v_correct, p_answer);
  v_solved := v_session.solved_count;

  insert into public.task_attempts (user_id, task_id, session_id, answer, is_correct)
  values (v_user, p_task_id, p_session_id, left(btrim(p_answer), 200), v_is_correct);

  update public.practice_session_tasks
  set attempts = v_attempts + 1,
      first_answered_at = coalesce(first_answered_at, now()),
      is_correct = v_is_correct,
      solved_at = case when v_is_correct then now() else solved_at end
  where session_id = p_session_id
    and task_id = p_task_id;

  if v_is_correct then
    update public.practice_sessions
    set solved_count = solved_count + 1,
        status = case when solved_count + 1 >= task_count then 'completed' else status end,
        completed_at = case when solved_count + 1 >= task_count then now() else completed_at end
    where id = p_session_id
    returning solved_count into v_solved;

    select ts.solution_md
      into v_solution
    from public.task_solutions ts
    where ts.task_id = p_task_id;
  end if;

  return jsonb_build_object(
    'isCorrect', v_is_correct,
    'alreadySolved', false,
    'solutionMd', case when v_is_correct then v_solution else null end,
    'solvedCount', v_solved,
    'taskCount', v_session.task_count,
    'sessionCompleted', v_is_correct and v_solved >= v_session.task_count
  );
end;
$$;

comment on function public.submit_practice_answer is
  'Проверяет ответ, сохраняет попытку и обновляет прогресс сессии.';

/** Завершает активную сессию досрочно. */
create or replace function public.finish_practice_session(p_session_id uuid)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_solved integer;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт, чтобы продолжить' using errcode = '28000';
  end if;

  update public.practice_sessions
  set status = 'completed',
      completed_at = coalesce(completed_at, now())
  where id = p_session_id
    and user_id = v_user
    and status = 'active'
  returning solved_count into v_solved;

  if v_solved is null then
    raise exception 'Активная сессия не найдена' using errcode = 'P0002';
  end if;

  return jsonb_build_object('status', 'completed', 'solvedCount', v_solved);
end;
$$;

comment on function public.finish_practice_session is
  'Завершает активную сессию, сохраняя уже решённые задания.';

/** Агрегированная статистика практики текущего пользователя. */
create or replace function public.get_my_practice_stats()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'attempts', count(*),
    'correctAttempts', count(*) filter (where a.is_correct),
    'solvedTasks', count(distinct a.task_id) filter (where a.is_correct),
    'sessions', (
      select count(*)
      from public.practice_sessions s
      where s.user_id = auth.uid()
    ),
    'completedSessions', (
      select count(*)
      from public.practice_sessions s
      where s.user_id = auth.uid()
        and s.status = 'completed'
    )
  )
  from public.task_attempts a
  where a.user_id = auth.uid();
$$;

comment on function public.get_my_practice_stats is
  'Статистика ответов и сессий текущего пользователя.';

/** Последние сессии для профиля и страницы практики. */
create or replace function public.get_my_practice_sessions(p_limit integer default 5)
returns table (
  id uuid,
  status public.practice_status,
  task_count smallint,
  solved_count smallint,
  created_at timestamptz,
  completed_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    s.id,
    s.status,
    s.task_count,
    s.solved_count,
    s.created_at,
    s.completed_at
  from public.practice_sessions s
  where s.user_id = auth.uid()
  order by s.created_at desc
  limit greatest(1, least(coalesce(p_limit, 5), 20));
$$;

comment on function public.get_my_practice_sessions is
  'Последние тренировочные сессии текущего пользователя.';

revoke all on function public.normalize_answer(text) from public, anon, authenticated;
revoke all on function public.answers_match(text, text) from public, anon, authenticated;
revoke all on function public.start_practice_session(smallint, text, public.task_difficulty, integer) from public, anon;
revoke all on function public.get_practice_session(uuid) from public, anon;
revoke all on function public.submit_practice_answer(uuid, uuid, text) from public, anon;
revoke all on function public.finish_practice_session(uuid) from public, anon;
revoke all on function public.get_my_practice_stats() from public, anon;
revoke all on function public.get_my_practice_sessions(integer) from public, anon;

grant execute on function public.start_practice_session(smallint, text, public.task_difficulty, integer) to authenticated;
grant execute on function public.get_practice_session(uuid) to authenticated;
grant execute on function public.submit_practice_answer(uuid, uuid, text) to authenticated;
grant execute on function public.finish_practice_session(uuid) to authenticated;
grant execute on function public.get_my_practice_stats() to authenticated;
grant execute on function public.get_my_practice_sessions(integer) to authenticated;
