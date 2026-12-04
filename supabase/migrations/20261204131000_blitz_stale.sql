-- 0410. Blitz: закрытие брошенных матчей.
-- Если оба игрока перестали опрашивать матч, он не должен навсегда
-- блокировать новые игры. Матч без активности закрывается автоматически.

create or replace function public.blitz_close_stale_matches(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.blitz_matches m
  set status = case
        when m.status = 'waiting' then 'cancelled'::public.blitz_match_status
        else 'completed'::public.blitz_match_status
      end,
      completed_at = now()
  where m.status in ('waiting', 'active')
    and exists (
      select 1
      from public.blitz_match_players p
      where p.match_id = m.id and p.user_id = p_user_id
    )
    and coalesce(
      (
        select max(p.last_seen_at)
        from public.blitz_match_players p
        where p.match_id = m.id
      ),
      m.created_at
    ) < now() - interval '2 minutes';
end;
$$;

comment on function public.blitz_close_stale_matches(uuid) is
  'Закрывает брошенные матчи пользователя, чтобы они не блокировали новые игры.';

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

  perform public.blitz_close_stale_matches(v_user);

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

  perform public.blitz_close_stale_matches(v_user);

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

revoke all on function public.blitz_close_stale_matches(uuid) from public, anon, authenticated;
