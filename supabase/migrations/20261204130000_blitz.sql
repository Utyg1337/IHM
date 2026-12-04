-- 0400. Blitz: быстрый поиск, приватные комнаты, раунды и серверный счёт.
-- Все переходы состояния и начисление очков выполняются только в
-- security definer функциях. Клиент не может изменить счёт или ответы.

create type public.blitz_match_kind as enum ('quick', 'private');
create type public.blitz_match_status as enum ('waiting', 'active', 'completed', 'cancelled');
create type public.blitz_round_status as enum ('pending', 'active', 'finished');

create table public.blitz_matches (
  id uuid primary key default gen_random_uuid(),
  kind public.blitz_match_kind not null,
  status public.blitz_match_status not null default 'waiting',
  host_id uuid not null references public.profiles (id) on delete cascade,
  code text,
  round_count smallint not null default 5,
  round_seconds smallint not null default 30,
  current_round smallint not null default 0,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  completed_at timestamptz,
  constraint blitz_matches_code_format check (code is null or code ~ '^[A-F0-9]{6}$'),
  constraint blitz_matches_round_count_range check (round_count between 1 and 10),
  constraint blitz_matches_round_seconds_range check (round_seconds between 10 and 120),
  constraint blitz_matches_current_round_range check (current_round between 0 and round_count),
  constraint blitz_matches_private_code check (kind <> 'private' or code is not null)
);

comment on table public.blitz_matches is 'Матчи Blitz: быстрые пары и приватные комнаты по коду.';

create unique index blitz_matches_code_idx on public.blitz_matches (code) where code is not null;
create index blitz_matches_status_created_idx on public.blitz_matches (status, created_at desc);

create table public.blitz_match_players (
  match_id uuid not null references public.blitz_matches (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  position smallint not null,
  score integer not null default 0,
  correct_count smallint not null default 0,
  joined_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  primary key (match_id, user_id),
  constraint blitz_match_players_position_range check (position between 1 and 2),
  constraint blitz_match_players_score_nonnegative check (score >= 0),
  constraint blitz_match_players_correct_nonnegative check (correct_count >= 0),
  unique (match_id, position)
);

comment on table public.blitz_match_players is 'Участники матча, счёт и время последней активности.';

create index blitz_match_players_user_idx on public.blitz_match_players (user_id, joined_at desc);

create table public.blitz_rounds (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.blitz_matches (id) on delete cascade,
  round_number smallint not null,
  task_id uuid not null references public.tasks (id) on delete cascade,
  status public.blitz_round_status not null default 'pending',
  started_at timestamptz,
  ends_at timestamptz,
  constraint blitz_rounds_match_number_unique unique (match_id, round_number),
  constraint blitz_rounds_number_range check (round_number between 1 and 10)
);

comment on table public.blitz_rounds is 'Раунды матча: одно задание и серверное окно ответа.';

create table public.blitz_answers (
  round_id uuid not null references public.blitz_rounds (id) on delete cascade,
  match_id uuid not null references public.blitz_matches (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  answer text not null,
  is_correct boolean not null default false,
  points integer not null default 0,
  submitted_at timestamptz not null default now(),
  primary key (round_id, user_id),
  constraint blitz_answers_length check (char_length(answer) between 1 and 200),
  constraint blitz_answers_points_nonnegative check (points >= 0)
);

comment on table public.blitz_answers is 'Ответы игроков. Очки начисляет только серверная функция.';

create index blitz_answers_user_idx on public.blitz_answers (user_id, submitted_at desc);

create table public.blitz_queue (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  enqueued_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

comment on table public.blitz_queue is 'Очередь быстрого поиска. Закрыта от прямого доступа.';

-- Участник ли текущий пользователь в матче. Security definer нужен, чтобы
-- политики RLS не рекурсировали по blitz_match_players.
create or replace function public.is_blitz_participant(p_match_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.blitz_match_players p
    where p.match_id = p_match_id
      and p.user_id = auth.uid()
  );
$$;

comment on function public.is_blitz_participant(uuid) is
  'Проверяет, участвует ли текущий пользователь в матче.';

alter table public.blitz_matches enable row level security;
alter table public.blitz_match_players enable row level security;
alter table public.blitz_rounds enable row level security;
alter table public.blitz_answers enable row level security;
alter table public.blitz_queue enable row level security;

create policy blitz_matches_select_participant
  on public.blitz_matches
  for select
  to authenticated
  using (public.is_blitz_participant(id));

create policy blitz_match_players_select_participant
  on public.blitz_match_players
  for select
  to authenticated
  using (public.is_blitz_participant(match_id));

revoke all on public.blitz_matches from anon, authenticated;
revoke all on public.blitz_match_players from anon, authenticated;
revoke all on public.blitz_rounds from anon, authenticated;
revoke all on public.blitz_answers from anon, authenticated;
revoke all on public.blitz_queue from anon, authenticated;

grant select on public.blitz_matches to authenticated;
grant select on public.blitz_match_players to authenticated;

revoke all on function public.is_blitz_participant(uuid) from public, anon;
grant execute on function public.is_blitz_participant(uuid) to authenticated;

/** Набирает задания для матча и выставляет фактическое число раундов. */
create or replace function public.blitz_seed_rounds(p_match_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
  v_rounds integer;
begin
  select round_count
    into v_count
  from public.blitz_matches
  where id = p_match_id;

  insert into public.blitz_rounds (match_id, round_number, task_id)
  select p_match_id, row_number() over (order by random()), picked.id
  from (
    select t.id
    from public.tasks t
    join public.task_answers ta on ta.task_id = t.id
    where t.is_published
    order by random()
    limit v_count
  ) as picked;

  select count(*)
    into v_rounds
  from public.blitz_rounds
  where match_id = p_match_id;

  if v_rounds = 0 then
    raise exception 'В банке недостаточно заданий для матча' using errcode = 'P0001';
  end if;

  update public.blitz_matches
  set round_count = v_rounds
  where id = p_match_id;
end;
$$;

/** Запускает раунд и открывает серверное окно ответа. */
create or replace function public.blitz_activate_round(p_match_id uuid, p_round integer)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.blitz_rounds
  set status = 'active',
      started_at = now(),
      ends_at = now() + make_interval(
        secs => (select round_seconds from public.blitz_matches where id = p_match_id)
      )
  where match_id = p_match_id
    and round_number = p_round;

  update public.blitz_matches
  set current_round = p_round
  where id = p_match_id;
end;
$$;

/**
 * Встаёт в очередь быстрого поиска и, если есть соперник, создаёт матч.
 * Возвращает id матча или null, пока соперник не найден.
 */
create or replace function public.enter_blitz_queue()
returns uuid
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_match uuid;
  v_opponent uuid;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт, чтобы играть' using errcode = '42501';
  end if;

  -- Сериализуем подбор пары, чтобы два игрока не создали матчи одновременно.
  perform pg_advisory_xact_lock(hashtext('public.blitz_queue'));

  -- Активный или ожидающий матч важнее очереди: возвращаемся в него.
  select m.id
    into v_match
  from public.blitz_match_players p
  join public.blitz_matches m on m.id = p.match_id
  where p.user_id = v_user
    and m.status in ('waiting', 'active')
  order by m.created_at desc
  limit 1;

  if v_match is not null then
    return v_match;
  end if;

  delete from public.blitz_queue
  where last_seen_at < now() - interval '10 minutes';

  insert into public.blitz_queue (user_id, enqueued_at, last_seen_at)
  values (v_user, now(), now())
  on conflict (user_id) do update set last_seen_at = now();

  select user_id
    into v_opponent
  from public.blitz_queue
  where user_id <> v_user
    and last_seen_at > now() - interval '20 seconds'
  order by enqueued_at
  limit 1;

  if v_opponent is null then
    return null;
  end if;

  insert into public.blitz_matches (
    kind, status, host_id, round_count, round_seconds, current_round, started_at
  ) values (
    'quick', 'active', v_opponent, 5, 30, 0, now()
  )
  returning id into v_match;

  insert into public.blitz_match_players (match_id, user_id, position)
  values (v_match, v_opponent, 1), (v_match, v_user, 2);

  delete from public.blitz_queue
  where user_id in (v_opponent, v_user);

  perform public.blitz_seed_rounds(v_match);
  perform public.blitz_activate_round(v_match, 1);

  return v_match;
end;
$$;

comment on function public.enter_blitz_queue is
  'Ищет соперника по FIFO-очереди и создаёт быстрый матч.';

/** Убирает пользователя из очереди. */
create or replace function public.leave_blitz_queue()
returns void
language plpgsql
volatile
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Войдите в аккаунт' using errcode = '42501';
  end if;

  delete from public.blitz_queue where user_id = auth.uid();
end;
$$;

/** Создаёт приватную комнату и возвращает её id и код. */
create or replace function public.create_blitz_room()
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_match uuid;
  v_code text;
  v_existing_code text;
  v_attempt integer := 0;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт, чтобы создать комнату' using errcode = '42501';
  end if;

  select m.id, m.code
    into v_match, v_existing_code
  from public.blitz_match_players p
  join public.blitz_matches m on m.id = p.match_id
  where p.user_id = v_user
    and m.status in ('waiting', 'active')
  order by m.created_at desc
  limit 1;

  if v_match is not null then
    return jsonb_build_object('matchId', v_match, 'code', v_existing_code);
  end if;

  loop
    v_attempt := v_attempt + 1;
    v_code := upper(substr(
      md5(random()::text || clock_timestamp()::text || v_attempt::text),
      1,
      6
    ));

    begin
      insert into public.blitz_matches (
        kind, status, host_id, code, round_count, round_seconds
      ) values (
        'private', 'waiting', v_user, v_code, 5, 30
      )
      returning id into v_match;
      exit;
    exception when unique_violation then
      if v_attempt >= 20 then
        raise;
      end if;
    end;
  end loop;

  insert into public.blitz_match_players (match_id, user_id, position)
  values (v_match, v_user, 1);

  return jsonb_build_object('matchId', v_match, 'code', v_code);
end;
$$;

/** Присоединяет пользователя к приватной комнате по коду. */
create or replace function public.join_blitz_room(p_code text)
returns uuid
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_match public.blitz_matches;
  v_count integer;
  v_position integer;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт, чтобы присоединиться' using errcode = '42501';
  end if;

  if nullif(btrim(coalesce(p_code, '')), '') is null then
    raise exception 'Введите код комнаты' using errcode = 'P0001';
  end if;

  select *
    into v_match
  from public.blitz_matches
  where code = upper(btrim(p_code))
    and status in ('waiting', 'active')
  order by created_at desc
  limit 1
  for update;

  if not found then
    raise exception 'Комната не найдена или уже закрыта' using errcode = 'P0001';
  end if;

  if exists (
    select 1
    from public.blitz_match_players
    where match_id = v_match.id and user_id = v_user
  ) then
    return v_match.id;
  end if;

  if v_match.status <> 'waiting' then
    raise exception 'Матч уже начался' using errcode = 'P0001';
  end if;

  select count(*), coalesce(max(position), 0)
    into v_count, v_position
  from public.blitz_match_players
  where match_id = v_match.id;

  if v_count >= 2 then
    raise exception 'Комната заполнена' using errcode = 'P0001';
  end if;

  insert into public.blitz_match_players (match_id, user_id, position)
  values (v_match.id, v_user, v_position + 1);

  return v_match.id;
end;
$$;

/** Запускает приватный матч. Доступно только хозяину комнаты. */
create or replace function public.start_blitz_match(p_match_id uuid)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_match public.blitz_matches;
  v_count integer;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт' using errcode = '42501';
  end if;

  select *
    into v_match
  from public.blitz_matches
  where id = p_match_id
  for update;

  if not found then
    raise exception 'Матч не найден' using errcode = 'P0001';
  end if;

  if v_match.host_id <> v_user then
    raise exception 'Начать матч может только создатель комнаты' using errcode = '42501';
  end if;

  if v_match.status <> 'waiting' then
    return jsonb_build_object('status', v_match.status);
  end if;

  select count(*)
    into v_count
  from public.blitz_match_players
  where match_id = p_match_id;

  if v_count < 2 then
    raise exception 'Дождитесь второго игрока' using errcode = 'P0001';
  end if;

  perform public.blitz_seed_rounds(p_match_id);

  update public.blitz_matches
  set status = 'active',
      started_at = now(),
      current_round = 1
  where id = p_match_id;

  perform public.blitz_activate_round(p_match_id, 1);

  return jsonb_build_object('status', 'active');
end;
$$;

/** Отменяет комнату (хозяин) или выводит гостя из ожидания. */
create or replace function public.cancel_blitz_match(p_match_id uuid)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
declare
  v_user uuid := auth.uid();
  v_match public.blitz_matches;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт' using errcode = '42501';
  end if;

  select *
    into v_match
  from public.blitz_matches
  where id = p_match_id
  for update;

  if not found then
    raise exception 'Матч не найден' using errcode = 'P0001';
  end if;

  if not exists (
    select 1
    from public.blitz_match_players
    where match_id = p_match_id and user_id = v_user
  ) then
    raise exception 'Вы не участвуете в этом матче' using errcode = '42501';
  end if;

  if v_match.status <> 'waiting' then
    raise exception 'Матч уже начался' using errcode = 'P0001';
  end if;

  if v_match.host_id = v_user then
    update public.blitz_matches
    set status = 'cancelled',
        completed_at = now()
    where id = p_match_id;
    return jsonb_build_object('result', 'cancelled');
  end if;

  delete from public.blitz_match_players
  where match_id = p_match_id and user_id = v_user;

  return jsonb_build_object('result', 'left');
end;
$$;

/**
 * Возвращает состояние матча и лениво двигает раунды по серверному времени.
 * Клиент опрашивает функцию, поэтому отдельный планировщик не нужен.
 */
create or replace function public.get_blitz_match(p_match_id uuid)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
#variable_conflict use_variable
declare
  v_user uuid := auth.uid();
  v_match public.blitz_matches;
  v_round public.blitz_rounds;
  v_players jsonb;
  v_active jsonb;
  v_last jsonb;
  v_can_start boolean := false;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт' using errcode = '42501';
  end if;

  select *
    into v_match
  from public.blitz_matches
  where id = p_match_id
  for update;

  if not found then
    return null;
  end if;

  if not exists (
    select 1
    from public.blitz_match_players
    where match_id = p_match_id and user_id = v_user
  ) then
    return null;
  end if;

  update public.blitz_match_players
  set last_seen_at = now()
  where match_id = p_match_id and user_id = v_user;

  if v_match.status = 'active' then
    select *
      into v_round
    from public.blitz_rounds
    where match_id = p_match_id
      and round_number = v_match.current_round;

    if found then
      if v_round.status = 'pending' then
        perform public.blitz_activate_round(p_match_id, v_round.round_number);
      elsif v_round.status = 'active' and now() >= v_round.ends_at then
        update public.blitz_rounds
        set status = 'finished'
        where id = v_round.id;

        if v_match.current_round < v_match.round_count then
          perform public.blitz_activate_round(p_match_id, v_match.current_round + 1);
        else
          update public.blitz_matches
          set status = 'completed',
              completed_at = now()
          where id = p_match_id;
        end if;
      end if;
    end if;

    select *
      into v_match
    from public.blitz_matches
    where id = p_match_id;
  end if;

  select coalesce(
    jsonb_agg(
      jsonb_build_object(
        'userId', mp.user_id,
        'username', pr.username,
        'displayName', pr.display_name,
        'position', mp.position,
        'score', mp.score,
        'correctCount', mp.correct_count,
        'isMe', mp.user_id = v_user,
        'online', mp.last_seen_at > now() - interval '15 seconds'
      )
      order by mp.position
    ),
    '[]'::jsonb
  )
  into v_players
  from public.blitz_match_players mp
  join public.profiles pr on pr.id = mp.user_id
  where mp.match_id = p_match_id;

  if v_match.status = 'active' then
    select jsonb_build_object(
      'number', r.round_number,
      'task', jsonb_build_object(
        'slug', t.slug,
        'taskNumber', t.task_number,
        'difficulty', t.difficulty,
        'statementMd', t.statement_md,
        'answerType', t.answer_type,
        'imageUrl', t.image_url,
        'source', t.source
      ),
      'startedAt', r.started_at,
      'endsAt', r.ends_at,
      'myAnswer', (
        select jsonb_build_object(
          'answer', a.answer,
          'isCorrect', a.is_correct,
          'points', a.points
        )
        from public.blitz_answers a
        where a.round_id = r.id and a.user_id = v_user
      )
    )
    into v_active
    from public.blitz_rounds r
    join public.tasks t on t.id = r.task_id
    where r.match_id = p_match_id
      and r.round_number = v_match.current_round;
  end if;

  select jsonb_build_object(
    'number', r.round_number,
    'taskNumber', t.task_number,
    'statementMd', t.statement_md,
    'correctAnswer', ta.correct_answer,
    'solutionMd', ts.solution_md,
    'myAnswer', (
      select jsonb_build_object(
        'answer', a.answer,
        'isCorrect', a.is_correct,
        'points', a.points
      )
      from public.blitz_answers a
      where a.round_id = r.id and a.user_id = v_user
    ),
    'opponentAnswer', (
      select jsonb_build_object(
        'answer', a.answer,
        'isCorrect', a.is_correct,
        'points', a.points
      )
      from public.blitz_answers a
      where a.round_id = r.id and a.user_id <> v_user
      limit 1
    ),
    'myPoints', coalesce((
      select a.points from public.blitz_answers a
      where a.round_id = r.id and a.user_id = v_user
    ), 0),
    'opponentPoints', coalesce((
      select a.points from public.blitz_answers a
      where a.round_id = r.id and a.user_id <> v_user
      limit 1
    ), 0)
  )
  into v_last
  from public.blitz_rounds r
  join public.tasks t on t.id = r.task_id
  left join public.task_answers ta on ta.task_id = r.task_id
  left join public.task_solutions ts on ts.task_id = r.task_id
  where r.match_id = p_match_id
    and r.status = 'finished'
  order by r.round_number desc
  limit 1;

  if v_match.status = 'waiting' then
    select v_match.host_id = v_user
      and (select count(*) from public.blitz_match_players where match_id = p_match_id) >= 2
      into v_can_start;
  end if;

  return jsonb_build_object(
    'id', v_match.id,
    'kind', v_match.kind,
    'status', v_match.status,
    'code', v_match.code,
    'roundCount', v_match.round_count,
    'roundSeconds', v_match.round_seconds,
    'currentRound', v_match.current_round,
    'createdAt', v_match.created_at,
    'startedAt', v_match.started_at,
    'completedAt', v_match.completed_at,
    'myUserId', v_user,
    'isHost', v_match.host_id = v_user,
    'canStart', v_can_start,
    'players', v_players,
    'activeRound', v_active,
    'lastRound', v_last
  );
end;
$$;

comment on function public.get_blitz_match(uuid) is
  'Состояние матча для участника; двигает раунды по серверному времени.';

/** Проверяет ответ в текущем раунде и начисляет очки только на сервере. */
create or replace function public.submit_blitz_answer(p_match_id uuid, p_answer text)
returns jsonb
language plpgsql
volatile
security definer
set search_path = ''
as $$
#variable_conflict use_variable
declare
  v_user uuid := auth.uid();
  v_match public.blitz_matches;
  v_round public.blitz_rounds;
  v_correct text;
  v_is_correct boolean := false;
  v_answer text;
  v_points integer := 0;
  v_total integer;
  v_correct_count smallint;
  v_remaining numeric;
begin
  if v_user is null then
    raise exception 'Войдите в аккаунт, чтобы ответить' using errcode = '42501';
  end if;

  v_answer := btrim(coalesce(p_answer, ''));
  if v_answer = '' then
    raise exception 'Введите ответ' using errcode = 'P0001';
  end if;

  if char_length(v_answer) > 200 then
    raise exception 'Ответ слишком длинный' using errcode = 'P0001';
  end if;

  select *
    into v_match
  from public.blitz_matches
  where id = p_match_id
  for update;

  if not found then
    raise exception 'Матч не найден' using errcode = 'P0001';
  end if;

  if not exists (
    select 1
    from public.blitz_match_players
    where match_id = p_match_id and user_id = v_user
  ) then
    raise exception 'Вы не участвуете в этом матче' using errcode = '42501';
  end if;

  if v_match.status <> 'active' then
    raise exception 'Матч уже завершён' using errcode = 'P0001';
  end if;

  select *
    into v_round
  from public.blitz_rounds
  where match_id = p_match_id
    and round_number = v_match.current_round
  for update;

  if not found or v_round.status <> 'active' then
    raise exception 'Раунд недоступен' using errcode = 'P0001';
  end if;

  if now() >= v_round.ends_at then
    raise exception 'Время раунда истекло' using errcode = 'P0001';
  end if;

  if exists (
    select 1
    from public.blitz_answers
    where round_id = v_round.id and user_id = v_user
  ) then
    raise exception 'Ответ уже отправлен' using errcode = 'P0001';
  end if;

  select ta.correct_answer
    into v_correct
  from public.task_answers ta
  where ta.task_id = v_round.task_id;

  if v_correct is null then
    raise exception 'У задания нет правильного ответа' using errcode = 'P0001';
  end if;

  v_is_correct := public.answers_match(v_correct, v_answer);

  if v_is_correct then
    v_remaining := greatest(
      0,
      least(
        extract(epoch from (v_round.ends_at - clock_timestamp())),
        v_match.round_seconds
      )
    );
    v_points := 100 + round(100 * v_remaining / v_match.round_seconds)::integer;
  end if;

  insert into public.blitz_answers (
    round_id, match_id, user_id, answer, is_correct, points
  ) values (
    v_round.id, p_match_id, v_user, v_answer, v_is_correct, v_points
  );

  if v_is_correct then
    update public.blitz_match_players
    set score = score + v_points,
        correct_count = correct_count + 1
    where match_id = p_match_id and user_id = v_user;
  end if;

  select score, correct_count
    into v_total, v_correct_count
  from public.blitz_match_players
  where match_id = p_match_id and user_id = v_user;

  return jsonb_build_object(
    'isCorrect', v_is_correct,
    'points', v_points,
    'totalScore', v_total,
    'correctCount', v_correct_count
  );
end;
$$;

comment on function public.submit_blitz_answer(uuid, text) is
  'Проверяет ответ раунда и начисляет очки; повторный ответ запрещён.';

/** История и активные матчи текущего пользователя. */
create or replace function public.get_my_blitz_matches(p_limit integer default 5)
returns table (
  id uuid,
  kind public.blitz_match_kind,
  status public.blitz_match_status,
  played_at timestamptz,
  my_score integer,
  opponent_score integer,
  opponent_name text,
  result text
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    m.id,
    m.kind,
    m.status,
    coalesce(m.completed_at, m.started_at, m.created_at) as played_at,
    mp.score as my_score,
    coalesce(opp.score, 0) as opponent_score,
    coalesce(pr.display_name, pr.username, 'Соперник') as opponent_name,
    case
      when m.status <> 'completed' then 'in_progress'
      when mp.score > coalesce(opp.score, 0) then 'win'
      when mp.score < coalesce(opp.score, 0) then 'loss'
      else 'draw'
    end as result
  from public.blitz_match_players mp
  join public.blitz_matches m on m.id = mp.match_id
  left join public.blitz_match_players opp
    on opp.match_id = m.id and opp.user_id <> mp.user_id
  left join public.profiles pr on pr.id = opp.user_id
  where mp.user_id = auth.uid()
    and m.status in ('waiting', 'active', 'completed')
  order by m.created_at desc
  limit greatest(1, least(coalesce(p_limit, 5), 20));
$$;

comment on function public.get_my_blitz_matches(integer) is
  'Последние матчи Blitz: активные, ожидающие и завершённые.';

revoke all on function public.blitz_seed_rounds(uuid) from public, anon, authenticated;
revoke all on function public.blitz_activate_round(uuid, integer) from public, anon, authenticated;
revoke all on function public.enter_blitz_queue() from public, anon;
revoke all on function public.leave_blitz_queue() from public, anon;
revoke all on function public.create_blitz_room() from public, anon;
revoke all on function public.join_blitz_room(text) from public, anon;
revoke all on function public.start_blitz_match(uuid) from public, anon;
revoke all on function public.cancel_blitz_match(uuid) from public, anon;
revoke all on function public.get_blitz_match(uuid) from public, anon;
revoke all on function public.submit_blitz_answer(uuid, text) from public, anon;
revoke all on function public.get_my_blitz_matches(integer) from public, anon;

grant execute on function public.enter_blitz_queue() to authenticated;
grant execute on function public.leave_blitz_queue() to authenticated;
grant execute on function public.create_blitz_room() to authenticated;
grant execute on function public.join_blitz_room(text) to authenticated;
grant execute on function public.start_blitz_match(uuid) to authenticated;
grant execute on function public.cancel_blitz_match(uuid) to authenticated;
grant execute on function public.get_blitz_match(uuid) to authenticated;
grant execute on function public.submit_blitz_answer(uuid, text) to authenticated;
grant execute on function public.get_my_blitz_matches(integer) to authenticated;

-- Realtime для матчей и счёта. Клиент только инвалидирует кэш по событиям.
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin
      alter publication supabase_realtime add table public.blitz_matches;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.blitz_match_players;
    exception when duplicate_object then null;
    end;
  end if;
end;
$$;
