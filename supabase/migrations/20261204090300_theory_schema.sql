-- 0200. Теория: разделы и статьи с Markdown + KaTeX.
-- Контент хранится в БД, чтобы /theory работал на опубликованных данных,
-- а не на файлах из бандла.

create table public.theory_sections (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  title text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint theory_sections_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint theory_sections_title_length check (char_length(title) between 1 and 120),
  constraint theory_sections_description_length check (description is null or char_length(description) <= 500),
  constraint theory_sections_sort_order_range check (sort_order between 0 and 100000)
);

create unique index theory_sections_slug_key on public.theory_sections (slug);
create index theory_sections_sort_idx on public.theory_sections (sort_order, title);

comment on table public.theory_sections is
  'Крупные разделы теории: алгебра, вероятность и статистика и т. п.';

create table public.theory_articles (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references public.theory_sections (id) on delete cascade,
  slug text not null,
  title text not null,
  description text,
  content_md text not null,
  related_topic_slugs text[] not null default '{}',
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint theory_articles_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  constraint theory_articles_title_length check (char_length(title) between 1 and 160),
  constraint theory_articles_description_length check (description is null or char_length(description) <= 500),
  constraint theory_articles_content_length check (char_length(content_md) between 1 and 200000),
  constraint theory_articles_sort_order_range check (sort_order between 0 and 100000)
);

create unique index theory_articles_section_slug_key
  on public.theory_articles (section_id, slug);
create index theory_articles_section_sort_idx
  on public.theory_articles (section_id, sort_order, title);
create index theory_articles_published_idx
  on public.theory_articles (is_published, section_id, sort_order);

comment on table public.theory_articles is
  'Статьи теории в Markdown. Формулы рендерятся на клиенте через KaTeX.';

create trigger theory_sections_set_updated_at
  before update on public.theory_sections
  for each row
  execute function public.set_updated_at();

create trigger theory_articles_set_updated_at
  before update on public.theory_articles
  for each row
  execute function public.set_updated_at();

alter table public.theory_sections enable row level security;
alter table public.theory_articles enable row level security;

create policy theory_sections_select_public
  on public.theory_sections
  for select
  to anon, authenticated
  using (true);

create policy theory_sections_admin_manage
  on public.theory_sections
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy theory_articles_select_published
  on public.theory_articles
  for select
  to anon, authenticated
  using (is_published);

create policy theory_articles_admin_manage
  on public.theory_articles
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

revoke all on public.theory_sections from anon, authenticated;
revoke all on public.theory_articles from anon, authenticated;

grant select on public.theory_sections to anon, authenticated;
grant insert, update, delete on public.theory_sections to authenticated;

grant select on public.theory_articles to anon, authenticated;
grant insert, update, delete on public.theory_articles to authenticated;
