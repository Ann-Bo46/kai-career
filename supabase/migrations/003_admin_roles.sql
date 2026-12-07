-- Роли и безопасный доступ администратора к результатам тестирования.
alter table public.test_results alter column user_id drop not null;
alter table public.profiles
  add column if not exists role text not null default 'user'
  check (role in ('user', 'admin'));

-- Не позволяем обычному пользователю повысить роль через собственный профиль.
-- Назначение роли выполняется владельцем БД через SQL Editor или service_role.
create or replace function public.prevent_role_escalation()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role
     and current_user not in ('postgres', 'supabase_admin', 'service_role') then
    raise exception 'Changing profile role is not permitted';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role on public.profiles;
create trigger protect_profile_role
  before update on public.profiles
  for each row execute function public.prevent_role_escalation();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- Пользователь видит и меняет только собственный профиль; администратор может
-- просматривать профили для формирования сводки результатов.
drop policy if exists "admin read profiles" on public.profiles;
create policy "admin read profiles" on public.profiles
  for select using (public.is_admin());

drop policy if exists "admin read all results" on public.test_results;
create policy "admin read all results" on public.test_results
  for select using (public.is_admin());

drop policy if exists "admin insert results" on public.test_results;
create policy "admin insert results" on public.test_results
  for insert with check (public.is_admin());

drop policy if exists "admin update results" on public.test_results;
create policy "admin update results" on public.test_results
  for update using (public.is_admin()) with check (public.is_admin());

drop policy if exists "admin delete results" on public.test_results;
create policy "admin delete results" on public.test_results
  for delete using (public.is_admin());

-- После применения миграции назначьте администратора вручную:
-- update public.profiles set role = 'admin' where email = 'ваш-email@example.com';
