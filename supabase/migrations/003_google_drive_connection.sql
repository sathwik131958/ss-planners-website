create table if not exists public.admin_integrations (
  name text primary key,
  encrypted_token text not null,
  folder_id text not null,
  created_at timestamptz not null default now()
);
alter table public.admin_integrations enable row level security;
revoke all on public.admin_integrations from anon, authenticated;
grant all on public.admin_integrations to service_role;
