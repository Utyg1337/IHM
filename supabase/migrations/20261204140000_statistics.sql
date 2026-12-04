-- 0500. Статистика и достижения.
-- Все агрегаты считаются на сервере по данным пользователя.
-- Клиент только читает результат через RPC.

/** Сводная статистика: практика, Блиц и дни активности. */
create or replace function public.get_my_statistics()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with practice as (
    select
      count(*) as attempts,
      count(*) filter (where a.is_correct) as correct_attempts,
      count(distinct a.task_id) filter (where a.is_correct) as solved_tasks
    from public.task_attempts a
    where a.user_id = auth.uid()
  ),
  sessions as (
    select
      count(*) as total,
      count(*) filter (where s.status = 'completed') as completed
    from public.practice_sessions s
    where s.user_id = auth.uid()
  ),
  blitz as (
    select
      count(*) as matches,
      count(*) filter (where mp.score > coalesce(o.score, 0)) as wins,
      count(*) filter (where mp.score < coalesce(o.score, 0)) as losses,
      count(*) filter (where mp.score = coalesce(o.score, 0)) as draws
    from public.blitz_match_players mp
    join public.blitz_matches m on m.id = mp.match_id and m.status = 'completed'
    left join lateral (
      select p.score
      from public.blitz_match_players p
      where p.match_id = mp.match_id and p.user_id <> mp.user_id
      limit 1
    ) o on true
    where mp.user_id = auth.uid()
  ),
  blitz_answers as (
    select
      count(*) as answered,
      count(*) filter (where a.is_correct) as correct
    from public.blitz_answers a
    where a.user_id = auth.uid()
  ),
  days as (
    select distinct d
    from (
      select (a.created_at at time zone 'Europe/Moscow')::date as d
      from public.task_attempts a
      where a.user_id = auth.uid()
      union all
      select (a.submitted_at at time zone 'Europe/Moscow')::date
      from public.blitz_answers a
      where a.user_id = auth.uid()
    ) days_union
  )
  select jsonb_build_object(
    'solvedTasks', practice.solved_tasks,
    'attempts', practice.attempts,
    'correctAttempts', practice.correct_attempts,
    'accuracy', case
      when practice.attempts > 0
        then round(100.0 * practice.correct_attempts / practice.attempts)::integer
      else 0
    end,
    'practiceSessions', sessions.total,
    'completedSessions', sessions.completed,
    'blitzMatches', blitz.matches,
    'blitzWins', blitz.wins,
    'blitzLosses', blitz.losses,
    'blitzDraws', blitz.draws,
    'blitzAnswered', blitz_answers.answered,
    'blitzCorrect', blitz_answers.correct,
    'activeDays', (select count(*) from days)
  )
  from practice, sessions, blitz, blitz_answers;
$$;

comment on function public.get_my_statistics is
  'Сводная статистика пользователя: практика, Блиц и активность по дням.';

/** Точность по номерам заданий ЕГЭ. */
create or replace function public.get_my_task_number_stats()
returns table (
  task_number smallint,
  attempts bigint,
  correct_attempts bigint,
  solved_tasks bigint,
  accuracy integer
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    t.task_number,
    count(*) as attempts,
    count(*) filter (where a.is_correct) as correct_attempts,
    count(distinct a.task_id) filter (where a.is_correct) as solved_tasks,
    round(
      100.0 * count(*) filter (where a.is_correct) / count(*)
    )::integer as accuracy
  from public.task_attempts a
  join public.tasks t on t.id = a.task_id
  where a.user_id = auth.uid()
  group by t.task_number
  order by t.task_number;
$$;

comment on function public.get_my_task_number_stats is
  'Точность пользователя по номерам заданий ЕГЭ.';

/** Достижения и прогресс до них. Порядок: ближайшие к получению сверху. */
create or replace function public.get_my_achievements()
returns table (
  code text,
  title text,
  description text,
  progress integer,
  target integer,
  earned boolean
)
language sql
stable
security definer
set search_path = ''
as $$
  with practice as (
    select
      count(*) as attempts,
      count(*) filter (where a.is_correct) as correct,
      count(distinct a.task_id) filter (where a.is_correct) as solved
    from public.task_attempts a
    where a.user_id = auth.uid()
  ),
  wins as (
    select count(*) as total
    from public.blitz_match_players mp
    join public.blitz_matches m on m.id = mp.match_id and m.status = 'completed'
    left join lateral (
      select p.score
      from public.blitz_match_players p
      where p.match_id = mp.match_id and p.user_id <> mp.user_id
      limit 1
    ) o on true
    where mp.user_id = auth.uid()
      and mp.score > coalesce(o.score, 0)
  ),
  days as (
    select count(distinct d) as total
    from (
      select (a.created_at at time zone 'Europe/Moscow')::date as d
      from public.task_attempts a
      where a.user_id = auth.uid()
      union all
      select (a.submitted_at at time zone 'Europe/Moscow')::date
      from public.blitz_answers a
      where a.user_id = auth.uid()
    ) days_union
  ),
  definitions (code, title, description, target, kind) as (
    values
      ('first_solution', 'Первое решение', 'Решите первое задание в практике.', 1, 'solved'),
      ('five_solutions', 'Пять решений', 'Решите пять разных заданий.', 5, 'solved'),
      ('ten_solutions', 'Десятка', 'Решите десять разных заданий.', 10, 'solved'),
      ('first_blitz_win', 'Первая победа', 'Выиграйте первый матч Блица.', 1, 'wins'),
      ('three_blitz_wins', 'Серия побед', 'Выиграйте три матча Блица.', 3, 'wins'),
      ('twenty_correct', 'Двадцатка', 'Дайте 20 верных ответов в практике.', 20, 'correct'),
      ('three_active_days', 'Три дня', 'Занимайтесь в три разных дня.', 3, 'days')
  ),
  measured as (
    select
      d.code,
      d.title,
      d.description,
      d.target,
      case d.kind
        when 'solved' then least(p.solved, d.target)
        when 'wins' then least(w.total, d.target)
        when 'correct' then least(p.correct, d.target)
        else least(days.total, d.target)
      end::integer as progress
    from definitions d
    cross join practice p
    cross join wins w
    cross join days
  )
  select
    m.code,
    m.title,
    m.description,
    m.progress,
    m.target,
    m.progress >= m.target as earned
  from measured m
  order by m.progress >= m.target, m.code;
$$;

comment on function public.get_my_achievements is
  'Достижения пользователя и прогресс до их получения.';

revoke all on function public.get_my_statistics() from public, anon;
revoke all on function public.get_my_task_number_stats() from public, anon;
revoke all on function public.get_my_achievements() from public, anon;

grant execute on function public.get_my_statistics() to authenticated;
grant execute on function public.get_my_task_number_stats() to authenticated;
grant execute on function public.get_my_achievements() to authenticated;
