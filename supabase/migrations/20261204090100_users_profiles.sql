-- Профили, настройки и роли пользователей.
-- Профиль создаётся автоматически при регистрации через Supabase Auth.

create type public.app_role as enum ('student', 'teacher', 'admin');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  display_name text,
  avatar_url text,
  grade smallint,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_username_format check (username ~ '^[A-Za-z0-9_]{3,32}$'),
  constraint profiles_display_name_length check (display_name is null or char_length(display_name) <= 64),
  constraint profiles_grade_range check (grade is null or grade between 8 and 12)
);

comment on table public.profiles is 'Публичная и личная информация о пользователе.';
comment on column public.profiles.username is
  'Уникальный логин (без учёта регистра). Формат: латиница, цифры и подчёркивание, 3–32 символа.';
comment on column public.profiles.grade is 'Класс обучения (8–12), необязательное поле.';

create unique index profiles_username_lower_key on public.profiles (lower(username));

create table public.user_settings (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  theme text not null default 'system',
  blitz_sound boolean not null default true,
  email_notifications boolean not null default true,
  updated_at timestamptz not null default now(),
  constraint user_settings_theme_allowed check (theme in ('light', 'dark', 'system'))
);

comment on table public.user_settings is 'Личные настройки интерфейса и уведомлений.';

create table public.user_roles (
  user_id uuid not null references public.profiles (id) on delete cascade,
  role public.app_role not null default 'student',
  granted_at timestamptz not null default now(),
  primary key (user_id, role)
);

comment on table public.user_roles is
  'Роли пользователя. Роль admin даёт доступ к модерации контента.';

create index user_roles_role_idx on public.user_roles (role);

-- Проверка прав администратора. security definer нужен, чтобы политики RLS
-- могли обращаться к user_roles без рекурсии и без прав на таблицу.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.user_roles r
    where r.user_id = auth.uid()
      and r.role = 'admin'
  );
$$;

comment on function public.is_admin() is 'true, если текущий пользователь имеет роль admin.';

-- Создание профиля, настроек и базовой роли при регистрации.
-- Логин берётся из метаданных регистрации; если он занят или некорректен,
-- генерируется значение на основе идентификатора пользователя.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  base_username text;
  candidate text;
  suffix integer := 0;
begin
  base_username := coalesce(
    nullif(btrim(new.raw_user_meta_data ->> 'username'), ''),
    'user_' || left(replace(new.id::text, '-', ''), 8)
  );

  if base_username !~ '^[A-Za-z0-9_]{3,32}$' then
    base_username := 'user_' || left(replace(new.id::text, '-', ''), 8);
  end if;

  candidate := base_username;
  while exists (
    select 1 from public.profiles p where lower(p.username) = lower(candidate)
  ) loop
    suffix := suffix + 1;
    candidate := left(base_username, 31 - length(suffix::text)) || '_' || suffix::text;
  end loop;

  insert into public.profiles (id, username) values (new.id, candidate);
  insert into public.user_settings (user_id) values (new.id);
  insert into public.user_roles (user_id, role) values (new.id, 'student');

  return new;
end;
$$;

comment on function public.handle_new_user() is
  'Триггер auth.users: создаёт профиль, настройки и роль student.';

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();

create trigger profiles_set_updated_at
before update on public.profiles
for each row
execute function public.set_updated_at();

create trigger user_settings_set_updated_at
before update on public.user_settings
for each row
execute function public.set_updated_at();

-- Публичные данные профиля для списков, таблиц лидеров и Blitz.
-- Представление создаётся владельцем схемы и показывает только безопасные поля,
-- поэтому RLS на profiles для остальных пользователей не ослабляется.
create view public.public_profiles as
select
  p.id,
  p.username,
  p.display_name,
  p.avatar_url,
  p.created_at
from public.profiles p;

comment on view public.public_profiles is
  'Публичные поля профиля: id, логин, отображаемое имя, аватар, дата регистрации.';

alter table public.profiles enable row level security;
alter table public.user_settings enable row level security;
alter table public.user_roles enable row level security;

create policy profiles_select_own
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

create policy profiles_update_own
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy profiles_select_admin
  on public.profiles
  for select
  to authenticated
  using (public.is_admin());

create policy user_settings_select_own
  on public.user_settings
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy user_settings_update_own
  on public.user_settings
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy user_roles_select_own
  on public.user_roles
  for select
  to authenticated
  using (auth.uid() = user_id);

create policy user_roles_admin_manage
  on public.user_roles
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- Проверка свободного логина на форме регистрации.
create or replace function public.is_username_available(candidate text)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    candidate ~ '^[A-Za-z0-9_]{3,32}$'
    and not exists (
      select 1
      from public.profiles p
      where lower(p.username) = lower(btrim(candidate))
    );
$$;

comment on function public.is_username_available(text) is
  'true, если логин корректен по формату и ещё не занят.';

-- Права: Supabase выдаёт anon/authenticated полный доступ к новым таблицам public,
-- поэтому явно оставляем только необходимое.
revoke all on public.profiles from anon, authenticated;
revoke all on public.user_settings from anon, authenticated;
revoke all on public.user_roles from anon, authenticated;

grant select on public.profiles to authenticated;
grant update (username, display_name, avatar_url, grade) on public.profiles to authenticated;

grant select on public.user_settings to authenticated;
grant update (theme, blitz_sound, email_notifications) on public.user_settings to authenticated;

grant select on public.user_roles to authenticated;

grant select on public.public_profiles to anon, authenticated;

revoke all on function public.handle_new_user() from public, anon, authenticated;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

revoke all on function public.is_username_available(text) from public;
grant execute on function public.is_username_available(text) to anon, authenticated;
