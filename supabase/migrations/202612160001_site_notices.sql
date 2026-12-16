create table public.site_notices (
 id uuid primary key default gen_random_uuid(),
 message text not null check (char_length(message) between 1 and 220 and message ~ '[اآ-ے]' and message !~ '[a-zA-Z]'),
 breaking boolean not null default false,
 published boolean not null default false,
 updated_at timestamptz not null default now()
);
alter table public.site_notices enable row level security;
revoke all on public.site_notices from public, anon, authenticated;
grant select on public.site_notices to anon, authenticated;
grant select,insert,update,delete on public.site_notices to service_role;
create policy published_notices on public.site_notices for select to anon, authenticated using (published);
