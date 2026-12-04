-- Иллюстрации могут лежать в public/images и подключаться путём от корня сайта.
-- Раньше допускались только абсолютные http(s)-URL, из-за чего локальные SVG
-- не проходили проверку при наполнении банка заданий.
alter table public.tasks
  drop constraint if exists tasks_image_url_format;

alter table public.tasks
  add constraint tasks_image_url_format
  check (
    image_url is null
    or image_url ~ '^https?://'
    or image_url ~ '^/[A-Za-z0-9._/-]+$'
  );

comment on column public.tasks.image_url is
  'Абсолютный URL или путь от корня сайта, например /images/tasks/cube.svg.';
