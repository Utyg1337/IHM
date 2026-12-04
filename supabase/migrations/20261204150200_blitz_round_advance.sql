-- Матч Blitz: если раунд закрылся досрочно (ответили все участники),
-- get_blitz_match сразу открывает следующий раунд, не дожидаясь
-- истечения серверного таймера. Иначе клиент продолжал показывать
-- обратный отсчёт уже завершённого раунда.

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
      elsif v_round.status = 'finished' then
        -- Раунд уже закрыт (например, ответили все): открываем следующий.
        if v_match.current_round < v_match.round_count then
          perform public.blitz_activate_round(p_match_id, v_match.current_round + 1);
        else
          update public.blitz_matches
          set status = 'completed',
              completed_at = now()
          where id = p_match_id;
        end if;
      elsif now() >= v_round.ends_at then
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
      and r.round_number = v_match.current_round
      and r.status = 'active';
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
  'Состояние матча для участника; двигает раунды по времени и после досрочного завершения.';
