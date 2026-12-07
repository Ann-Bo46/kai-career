-- Схема БД «Профориентация КНИТУ-КАИ»
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, city text, school text,
  created_at timestamptz not null default now()
);
create table public.specialities (
  id text primary key,
  code text unique not null,
  title text not null,
  description text not null,
  forms text[] not null,
  exams text[] not null,
  subjects text[] not null default '{}',
  career text,
  budget_places int,
  image_url text,
  accent_color text not null default '#2563EB'
);
create table public.questions (
  id text primary key,
  text text not null,
  category text not null check (category in ('tech','economy','management','safety')),
  options jsonb not null
);
create table public.recommendations (
  id bigint generated always as identity primary key,
  category text not null check (category in ('tech','economy','management','safety')),
  speciality_id text not null references public.specialities(id) on delete cascade,
  weight numeric not null
);
create table public.test_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  recommended_speciality_id text references public.specialities(id),
  score int not null check (score between 0 and 100),
  answers jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- Профиль создаётся автоматически при регистрации
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.specialities enable row level security;
alter table public.questions enable row level security;
alter table public.recommendations enable row level security;
alter table public.test_results enable row level security;

create policy "read specialities" on public.specialities for select using (true);
create policy "read questions" on public.questions for select using (true);
create policy "read recommendations" on public.recommendations for select using (true);
create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id);
create policy "own results read" on public.test_results for select using (auth.uid() = user_id);
create policy "own results insert" on public.test_results for insert with check (auth.uid() = user_id);
create policy "own results delete" on public.test_results for delete using (auth.uid() = user_id);
