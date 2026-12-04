-- Раунд Blitz завершается сразу, как только ответили все участники,
-- а не только по истечении серверного таймера. Следующий раунд
-- открывается тем же переходом, что и при истечении времени.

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

  -- Все участники ответили — закрываем раунд досрочно.
  if (
    select count(*)
    from public.blitz_answers
    where round_id = v_round.id
  ) >= (
    select count(*)
    from public.blitz_match_players
    where match_id = p_match_id
  ) then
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
  'Проверяет ответ, начисляет очки и закрывает раунд, когда ответили все.';
