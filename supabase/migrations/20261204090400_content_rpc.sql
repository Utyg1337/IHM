-- 0250. RPC для банка заданий: поиск с фильтрами и проверка ответа.
-- check_task_answer — security definer, потому что читает приватные
-- task_answers/task_solutions. Наружу отдаёт только факт верности и решение
-- после верного ответа (до этого solution_md = null).

create or replace function public.search_tasks(
  p_query text default null,
  p_task_number smallint default null,
  p_topic_slug text default null,
  p_difficulty public.task_difficulty default null,
  p_page integer default 1,
  p_page_size integer default 12
)
returns table (
  id uuid,
  slug text,
  task_number smallint,
  difficulty public.task_difficulty,
  statement_md text,
  image_url text,
  source text,
  topics jsonb,
  total_count bigint
)
language sql
stable
security invoker
set search_path = ''
as $$
  with filtered as (
    select
      t.id,
      t.slug,
      t.task_number,
      t.difficulty,
      t.statement_md,
      t.image_url,
      t.source,
      t.created_at
    from public.tasks t
    where t.is_published
      and (p_task_number is null or t.task_number = p_task_number)
      and (p_difficulty is null or t.difficulty = p_difficulty)
      and (
        p_query is null
        or btrim(p_query) = ''
        or t.statement_md ilike '%' || btrim(p_query) || '%'
        or t.slug ilike '%' || btrim(p_query) || '%'
      )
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
  ),
  paged as (
    select *
    from filtered
    order by task_number, slug
    limit greatest(1, least(coalesce(p_page_size, 12), 50))
    offset (
      greatest(1, coalesce(p_page, 1)) - 1
    ) * greatest(1, least(coalesce(p_page_size, 12), 50))
  )
  select
    p.id,
    p.slug,
    p.task_number,
    p.difficulty,
    p.statement_md,
    p.image_url,
    p.source,
    coalesce(
      (
        select jsonb_agg(
          jsonb_build_object(
            'slug', tp.slug,
            'title', tp.title,
            'isPrimary', tt.is_primary
          )
          order by tt.is_primary desc, tp.sort_order, tp.title
        )
        from public.task_topics tt
        join public.topics tp on tp.id = tt.topic_id
        where tt.task_id = p.id
      ),
      '[]'::jsonb
    ) as topics,
    (select count(*) from filtered) as total_count
  from paged p
  order by p.task_number, p.slug;
$$;

comment on function public.search_tasks(text, smallint, text, public.task_difficulty, integer, integer) is
  'Поиск опубликованных заданий по номеру, теме, сложности и тексту с пагинацией.';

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
    return jsonb_build_object('is_correct', false, 'solution_md', null);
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
    'solution_md', case when v_is_correct then v_solution else null end
  );
end;
$$;

comment on function public.check_task_answer(uuid, text) is
  'Проверяет ответ и возвращает решение только при верном ответе.';

revoke all on function public.search_tasks(text, smallint, text, public.task_difficulty, integer, integer) from public;
revoke all on function public.check_task_answer(uuid, text) from public;

grant execute on function public.search_tasks(text, smallint, text, public.task_difficulty, integer, integer) to anon, authenticated;
grant execute on function public.check_task_answer(uuid, text) to anon, authenticated;
