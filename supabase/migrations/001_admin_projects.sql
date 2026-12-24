-- Run once with the Supabase SQL editor or migration CLI. No browser role gets writes.
create table if not exists public.managed_projects (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  status text not null default 'draft' check(status in ('draft','published','unpublished','archived')),
  document jsonb not null,
  published_document jsonb,
  revision integer not null default 1,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (document->>'slug' = slug),
  check (published_document is null or published_document->>'slug' = slug),
  check ((status = 'published') = (published_document is not null))
);
create index if not exists managed_projects_published_order on public.managed_projects(status,created_at);
create table if not exists public.admin_sessions (
  token_hash text primary key,
  admin_id uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null
);
create table if not exists public.admin_request_limits (
  key text primary key, count integer not null, reset_at timestamptz not null
);
create table if not exists public.project_images (
  id uuid primary key, project_id uuid not null references public.managed_projects(id),
  path text not null unique, alt jsonb not null, created_at timestamptz not null default now()
);
alter table public.managed_projects enable row level security;
alter table public.admin_sessions enable row level security;
alter table public.admin_request_limits enable row level security;
alter table public.project_images enable row level security;
revoke all on public.managed_projects, public.admin_sessions, public.admin_request_limits, public.project_images from anon, authenticated;
grant all on public.managed_projects, public.admin_sessions, public.admin_request_limits, public.project_images to service_role;

create or replace function public.admin_rate_limit(bucket_key text, max_requests int, window_seconds int)
returns boolean language plpgsql security definer set search_path = public as $$
declare used int;
begin
  -- Atomic across application instances; old counters and expired sessions are bounded.
  delete from public.admin_request_limits where reset_at < now() - interval '1 day';
  delete from public.admin_sessions where expires_at < now();
  insert into public.admin_request_limits as r(key,count,reset_at)
    values(bucket_key,1,now()+make_interval(secs=>window_seconds))
    on conflict(key) do update set
      count=case when r.reset_at<=now() then 1 else r.count+1 end,
      reset_at=case when r.reset_at<=now() then now()+make_interval(secs=>window_seconds) else r.reset_at end
    returning count into used;
  return used <= max_requests;
end $$;
revoke all on function public.admin_rate_limit(text,int,int) from public,anon,authenticated;
grant execute on function public.admin_rate_limit(text,int,int) to service_role;

create or replace function public.project_image_is_published(image_id uuid)
returns boolean language sql security definer set search_path = public as $$
  select exists (
    select 1 from public.managed_projects p join public.project_images i on i.project_id=p.id
    where i.id=image_id and p.status='published' and (
      p.published_document->>'cover' = '/api/project-images/'||i.id::text
      or exists (select 1 from jsonb_array_elements(p.published_document->'stages') s
        where s->'photos' @> jsonb_build_array('/api/project-images/'||i.id::text))
    )
  );
$$;
revoke all on function public.project_image_is_published(uuid) from public,anon,authenticated;
grant execute on function public.project_image_is_published(uuid) to service_role;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('project-images','project-images',false,5242880,array['image/webp'])
on conflict(id) do update set public=false,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
-- Deliberately no storage.objects policies. Only server service-role requests can access this bucket.
