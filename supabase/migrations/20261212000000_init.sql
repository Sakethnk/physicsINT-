-- PhysicsINT phase 1 schema: syllabus content (realms, units, concepts, problems)
-- and per-student progress. Content is readable by everyone; progress is private.

-- ---------------------------------------------------------------------------
-- Content
-- ---------------------------------------------------------------------------

create table public.realms (
  id    text primary key,
  name  text not null,
  color text not null,
  sort  int  not null
);

create table public.units (
  id          text primary key,
  number      int  not null unique,
  realm_id    text not null references public.realms (id),
  name        text not null,
  region_name text not null,
  broken_law  text not null,
  boss        text not null,
  traps       text[] not null default '{}',
  power       text not null,
  status      text not null default 'sealed' check (status in ('open', 'sealed'))
);

create table public.concepts (
  id      text primary key,
  unit_id text not null references public.units (id),
  title   text not null,
  summary text not null,
  formula text,
  sort    int  not null
);

create index concepts_unit_id_idx on public.concepts (unit_id);

create table public.concept_prerequisites (
  concept_id      text not null references public.concepts (id) on delete cascade,
  prerequisite_id text not null references public.concepts (id) on delete cascade,
  primary key (concept_id, prerequisite_id),
  check (concept_id <> prerequisite_id)
);

-- Problems are filled in from phase 3. The answer and solution live in a separate
-- table so they can later be served only after the student submits.
create table public.problems (
  id         uuid primary key default gen_random_uuid(),
  unit_id    text not null references public.units (id),
  level      text not null check (level in ('warm_up', 'core', 'stretch')),
  kind       text not null check (kind in ('mcq', 'numerical')),
  body       jsonb not null,
  trap       text,
  verified   boolean not null default false,
  created_at timestamptz not null default now()
);

create index problems_unit_id_idx on public.problems (unit_id);

create table public.problem_solutions (
  problem_id uuid primary key references public.problems (id) on delete cascade,
  answer     jsonb not null,
  solution   text  not null
);

create table public.problem_concepts (
  problem_id uuid not null references public.problems (id) on delete cascade,
  concept_id text not null references public.concepts (id),
  primary key (problem_id, concept_id)
);

-- ---------------------------------------------------------------------------
-- Students
-- ---------------------------------------------------------------------------

create table public.profiles (
  id           uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  exam_date    date,
  created_at   timestamptz not null default now()
);

create table public.concept_mastery (
  user_id    uuid not null references auth.users (id) on delete cascade,
  concept_id text not null references public.concepts (id),
  mastery    real not null default 0 check (mastery between 0 and 1),
  updated_at timestamptz not null default now(),
  primary key (user_id, concept_id)
);

create table public.problem_attempts (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  problem_id uuid not null references public.problems (id) on delete cascade,
  correct    boolean not null,
  used_guru  boolean not null default false,
  created_at timestamptz not null default now()
);

create index problem_attempts_user_idx on public.problem_attempts (user_id, created_at desc);

-- Create a profile row whenever someone signs up.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row level security
-- ---------------------------------------------------------------------------

alter table public.realms                enable row level security;
alter table public.units                 enable row level security;
alter table public.concepts              enable row level security;
alter table public.concept_prerequisites enable row level security;
alter table public.problems              enable row level security;
alter table public.problem_solutions     enable row level security;
alter table public.problem_concepts      enable row level security;
alter table public.profiles              enable row level security;
alter table public.concept_mastery       enable row level security;
alter table public.problem_attempts      enable row level security;

create policy "content is public" on public.realms                for select using (true);
create policy "content is public" on public.units                 for select using (true);
create policy "content is public" on public.concepts              for select using (true);
create policy "content is public" on public.concept_prerequisites for select using (true);
create policy "verified problems are public" on public.problems   for select using (verified);
create policy "content is public" on public.problem_concepts      for select using (true);
-- problem_solutions has no client policy: only server functions read it.

create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own mastery" on public.concept_mastery
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own attempts" on public.problem_attempts
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
