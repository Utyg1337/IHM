-- Базовые расширения и общие функции, от которых зависят остальные миграции.

create extension if not exists pg_trgm with schema extensions;

-- Единый триггер обновления служебного поля updated_at.
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

comment on function public.set_updated_at() is
  'Проставляет updated_at при каждом обновлении строки.';
