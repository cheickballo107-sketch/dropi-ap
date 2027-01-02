-- DROPI multi-role foundation (additive, backward-compatible)
-- Existing profiles.role remains authoritative for the current application.
-- This migration records role memberships and role activation requests without
-- changing existing profile roles or existing business permissions.

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_code text not null
    check (role_code in ('buyer', 'seller', 'delivery', 'admin')),
  status text not null default 'pending'
    check (status in ('pending', 'active', 'suspended', 'rejected')),
  created_at timestamptz not null default now(),
  activated_at timestamptz,
  updated_at timestamptz not null default now(),
  unique (user_id, role_code),
  check (
    (status = 'active' and activated_at is not null)
    or status <> 'active'
  )
);

create index if not exists user_roles_user_status_idx
  on public.user_roles (user_id, status);

create index if not exists user_roles_role_status_idx
  on public.user_roles (role_code, status);

comment on table public.user_roles is
  'DROPI role memberships. profiles.role remains the compatibility role until application and RPC migration is completed.';

create table if not exists public.role_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role_code text not null
    check (role_code in ('seller', 'delivery')),
  status text not null default 'submitted'
    check (status in ('submitted', 'reviewing', 'approved', 'rejected', 'cancelled')),
  request_note text,
  review_note text,
  reviewed_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

create index if not exists role_requests_user_created_idx
  on public.role_requests (user_id, created_at desc);

create index if not exists role_requests_status_created_idx
  on public.role_requests (status, created_at);

-- Backfill current single-role accounts as active memberships.
-- No profile rows or existing role values are modified.
insert into public.user_roles (user_id, role_code, status, activated_at)
select p.id, p.role, 'active', coalesce(p.created_at, now())
from public.profiles p
where p.role in ('buyer', 'seller', 'delivery', 'admin')
on conflict (user_id, role_code) do nothing;

alter table public.user_roles enable row level security;
alter table public.role_requests enable row level security;

drop policy if exists user_roles_select_own_or_admin on public.user_roles;
create policy user_roles_select_own_or_admin
on public.user_roles
for select
to authenticated
using (
  user_id = (select auth.uid())
  or exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  )
);

drop policy if exists user_roles_admin_insert on public.user_roles;
create policy user_roles_admin_insert
on public.user_roles
for insert
to authenticated
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  )
);

drop policy if exists user_roles_admin_update on public.user_roles;
create policy user_roles_admin_update
on public.user_roles
for update
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  )
);

drop policy if exists role_requests_select_own_or_admin on public.role_requests;
create policy role_requests_select_own_or_admin
on public.role_requests
for select
to authenticated
using (
  user_id = (select auth.uid())
  or exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  )
);

drop policy if exists role_requests_insert_own on public.role_requests;
create policy role_requests_insert_own
on public.role_requests
for insert
to authenticated
with check (
  user_id = (select auth.uid())
  and role_code in ('seller', 'delivery')
  and status = 'submitted'
  and reviewed_by is null
  and reviewed_at is null
);

drop policy if exists role_requests_admin_update on public.role_requests;
create policy role_requests_admin_update
on public.role_requests
for update
to authenticated
using (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  )
)
with check (
  exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.role = 'admin'
  )
);

grant select, insert, update on public.user_roles to authenticated;
grant select, insert, update on public.role_requests to authenticated;
