-- Показ правильного ответа в банке заданий после трёх неудачных попыток.
-- Функция не возвращает ответ, пока клиент не подтвердил три ошибки.
-- Это учебная подсказка, а не проверка ответа: решение по-прежнему
-- открывается только после верного ответа.

create or replace function public.reveal_task_answer(
  p_task_id uuid,
  p_wrong_attempts integer
)
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_correct text;
begin
  if coalesce(p_wrong_attempts, 0) < 3 then
    return jsonb_build_object('correct_answer', null);
  end if;

  select ta.correct_answer
    into v_correct
  from public.task_answers ta
  join public.tasks t on t.id = ta.task_id
  where ta.task_id = p_task_id
    and t.is_published;

  return jsonb_build_object('correct_answer', v_correct);
end;
$$;

comment on function public.reveal_task_answer(uuid, integer) is
  'Показывает правильный ответ после трёх неудачных попыток.';

revoke all on function public.reveal_task_answer(uuid, integer) from public;
grant execute on function public.reveal_task_answer(uuid, integer) to anon, authenticated;
