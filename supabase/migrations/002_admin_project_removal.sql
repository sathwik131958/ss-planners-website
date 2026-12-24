alter table public.managed_projects
  drop constraint if exists managed_projects_status_check;

alter table public.managed_projects
  add constraint managed_projects_status_check
  check (status in ('draft', 'published', 'unpublished', 'archived', 'removed'));
