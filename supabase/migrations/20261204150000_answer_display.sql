-- Показываем правильный ответ после верного ответа: в карточке задания
-- и в практике. До проверки ответа поле остаётся null, чтобы клиент
-- не мог узнать правильный ответ заранее.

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
  v_input text;
  v_expected text;
  v_is_correct boolean := false;
begin
  select ta.correct_answer
    into v_correct
  from public.task_answers ta
  join public.tasks t on t.id = ta.task_id
  where ta.task_id = task_id
    and t.is_published;

  if v_correct is null then
    return jsonb_build_object(
      'is_correct', false,
      'solution_md', null,
      'correct_answer', null
    );
  end if;

  -- Нормализация: регистр, запятая/точка, пробелы, юникодный минус,
  -- ведущий плюс. Это не меняет математический смысл числового ответа.
  v_input := regexp_replace(
    replace(
      replace(lower(btrim(coalesce(answer, ''))), ',', '.'),
      '−',
      '-'
    ),
    '[[:space:]]+',
    '',
    'g'
  );
  v_input := regexp_replace(v_input, '^\+', '');

  v_expected := regexp_replace(
    replace(
      replace(lower(btrim(v_correct)), ',', '.'),
      '−',
      '-'
    ),
    '[[:space:]]+',
    '',
    'g'
  );
  v_expected := regexp_replace(v_expected, '^\+', '');

  v_is_correct := v_input = v_expected;

  -- 0.5, 0,50 и 0.500 — один и тот же числовой ответ.
  if not v_is_correct
    and v_input ~ '^-?[0-9]+([.][0-9]+)?$'
    and v_expected ~ '^-?[0-9]+([.][0-9]+)?$'
  then
    v_is_correct := v_input::numeric = v_expected::numeric;
  end if;

  if v_is_correct then
    select ts.solution_md
      into v_solution
    from public.task_solutions ts
    where ts.task_id = task_id;
  end if;

  return jsonb_build_object(
    'is_correct', v_is_correct,
    'solution_md', case when v_is_correct then v_solution else null end,
    'correct_answer', case when v_is_correct then v_correct else null end
  );
end;
$$;

comment on function public.check_task_answer(uuid, text) is
  'Проверяет ответ и возвращает решение и правильный ответ только при верном ответе.';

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
        'solutionMd', case when st.is_correct then sol.solution_md else null end,
        'correctAnswer', case when st.is_correct then ans.correct_answer else null end
      )
      order by st.position
    ),
    '[]'::jsonb
  )
  into v_tasks
  from public.practice_session_tasks st
  join public.tasks t on t.id = st.task_id
  left join public.task_solutions sol on sol.task_id = st.task_id
  left join public.task_answers ans on ans.task_id = st.task_id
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

comment on function public.get_practice_session(uuid) is
  'Возвращает сессию владельцу; решения и ответы только для решённых заданий.';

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
    select ta.correct_answer
      into v_correct
    from public.task_answers ta
    where ta.task_id = p_task_id;

    select ts.solution_md
      into v_solution
    from public.task_solutions ts
    where ts.task_id = p_task_id;

    return jsonb_build_object(
      'isCorrect', true,
      'alreadySolved', true,
      'solutionMd', v_solution,
      'correctAnswer', v_correct,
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
    'correctAnswer', case when v_is_correct then v_correct else null end,
    'solvedCount', v_solved,
    'taskCount', v_session.task_count,
    'sessionCompleted', v_is_correct and v_solved >= v_session.task_count
  );
end;
$$;

comment on function public.submit_practice_answer(uuid, uuid, text) is
  'Проверяет ответ, сохраняет попытку и возвращает решение и ответ после успеха.';
