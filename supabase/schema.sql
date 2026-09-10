create extension if not exists pgcrypto;

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'unsubscribed')),
  confirm_token text not null,
  created_at timestamptz not null default now(),
  confirmed_at timestamptz
);

alter table public.subscribers enable row level security;

revoke all on public.subscribers from anon, authenticated;
grant all on public.subscribers to service_role;
