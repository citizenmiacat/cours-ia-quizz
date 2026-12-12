-- ============================================================================
-- Milième Cours IA — Supabase PostgreSQL Schema (cours-ia.milieme.ch/quizz)
-- Run this file once in your Supabase Dashboard -> SQL Editor
-- ============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- 1. Questionnaires table (scalable for multiple quizzes under cours-ia.milieme.ch/quizz)
create table if not exists public.questionnaires (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  is_published boolean not null default true,
  show_on_home boolean not null default false,
  default_language text not null default 'fr' check (default_language in ('fr', 'en', 'es', 'it')),
  translations jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Questions table (ordered per questionnaire, multilingual JSONB)
create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  questionnaire_id uuid not null references public.questionnaires(id) on delete cascade,
  code text not null,
  order_index integer not null,
  correct_option text not null,
  translations jsonb not null,
  created_at timestamptz not null default now(),
  unique (questionnaire_id, code)
);

create index if not exists idx_questions_questionnaire_order
  on public.questions (questionnaire_id, order_index);

-- 3. Anonymous completed submissions table (saved ONLY upon quiz completion)
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  questionnaire_id uuid references public.questionnaires(id) on delete set null,
  questionnaire_slug text not null,
  language text not null check (language in ('fr', 'en', 'es', 'it')),
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions > 0),
  answers jsonb not null,
  comment text,
  comment_token uuid not null default gen_random_uuid(),
  completed_at timestamptz not null default now()
);

create index if not exists idx_submissions_slug_completed
  on public.submissions (questionnaire_slug, completed_at desc);

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================

alter table public.questionnaires enable row level security;
alter table public.questions enable row level security;
alter table public.submissions enable row level security;

-- Questionnaires: public can read published quizzes
drop policy if exists "Public can read published questionnaires" on public.questionnaires;
create policy "Public can read published questionnaires"
  on public.questionnaires for select
  using (is_published = true);

-- Questions: public can read questions of published quizzes
drop policy if exists "Public can read questions of published questionnaires" on public.questions;
create policy "Public can read questions of published questionnaires"
  on public.questions for select
  using (
    exists (
      select 1 from public.questionnaires q
      where q.id = questions.questionnaire_id
        and q.is_published = true
    )
  );

-- Submissions: anyone can INSERT a completed anonymous submission
drop policy if exists "Anyone can insert anonymous completed submissions" on public.submissions;
create policy "Anyone can insert anonymous completed submissions"
  on public.submissions for insert
  to anon, authenticated
  with check (true);

-- Note: Direct SELECT on raw submissions is kept private so comment_token is never leaked.
-- Public statistics read cleanly through the SECURITY DEFINER function get_public_submissions() below.

-- ============================================================================
-- Secure RPC Functions for Anonymous Submission, Comments & Public Statistics
-- ============================================================================

-- Inserts a completed submission and returns id + one-time comment_token
create or replace function public.create_anonymous_submission(
  p_questionnaire_slug text,
  p_language text,
  p_score integer,
  p_total_questions integer,
  p_answers jsonb
)
returns table (id uuid, comment_token uuid)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_questionnaire_id uuid;
  v_id uuid;
  v_token uuid;
begin
  select q.id into v_questionnaire_id
  from public.questionnaires q
  where q.slug = p_questionnaire_slug
  limit 1;

  insert into public.submissions (
    questionnaire_id,
    questionnaire_slug,
    language,
    score,
    total_questions,
    answers
  )
  values (
    v_questionnaire_id,
    p_questionnaire_slug,
    p_language,
    p_score,
    p_total_questions,
    p_answers
  )
  returning submissions.id, submissions.comment_token into v_id, v_token;

  return query select v_id, v_token;
end;
$$;

-- Allows the respondent to attach a comment/question using their one-time token
create or replace function public.add_submission_comment(
  p_submission_id uuid,
  p_token uuid,
  p_comment text
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_updated integer;
begin
  update public.submissions
  set comment = left(trim(p_comment), 2000)
  where id = p_submission_id
    and comment_token = p_token;

  get diagnostics v_updated = row_count;
  return v_updated > 0;
end;
$$;

-- Public read-only access to anonymous statistics (omits private comment_token and private comments)
create or replace function public.get_public_submissions(
  p_slug text default null
)
returns table (
  id uuid,
  questionnaire_slug text,
  language text,
  score integer,
  total_questions integer,
  answers jsonb,
  completed_at timestamptz
)
language sql
security definer
set search_path = public
as $$
  select
    s.id,
    s.questionnaire_slug,
    s.language,
    s.score,
    s.total_questions,
    s.answers,
    s.completed_at
  from public.submissions s
  where p_slug is null or s.questionnaire_slug = p_slug
  order by s.completed_at desc;
$$;

grant execute on function public.create_anonymous_submission(text, text, integer, integer, jsonb) to anon, authenticated;
grant execute on function public.add_submission_comment(uuid, uuid, text) to anon, authenticated;
grant execute on function public.get_public_submissions(text) to anon, authenticated;

-- ============================================================================
-- 4. Anonymous Link Click Tracking (External Resource Links + Share Buttons)
-- ============================================================================

create table if not exists public.link_clicks (
  id uuid primary key default gen_random_uuid(),
  questionnaire_slug text not null,
  link_key text not null,
  link_url text not null default '',
  language text not null default 'fr' check (language in ('fr', 'en', 'es', 'it')),
  clicked_at timestamptz not null default now()
);

create index if not exists idx_link_clicks_slug_key
  on public.link_clicks (questionnaire_slug, link_key);

alter table public.link_clicks enable row level security;

drop policy if exists "Anyone can insert anonymous link clicks" on public.link_clicks;
create policy "Anyone can insert anonymous link clicks"
  on public.link_clicks for insert
  to anon, authenticated
  with check (true);

create or replace function public.record_link_click(
  p_questionnaire_slug text,
  p_link_key text,
  p_link_url text default '',
  p_language text default 'fr'
)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.link_clicks (questionnaire_slug, link_key, link_url, language)
  values (
    left(trim(p_questionnaire_slug), 100),
    left(trim(p_link_key), 60),
    left(trim(coalesce(p_link_url, '')), 500),
    case when p_language in ('fr', 'en', 'es', 'it') then p_language else 'fr' end
  );
end;
$$;

create or replace function public.get_public_link_clicks(
  p_slug text default null
)
returns table (
  questionnaire_slug text,
  link_key text,
  click_count bigint
)
language sql
security definer
set search_path = public
as $$
  select
    lc.questionnaire_slug,
    lc.link_key,
    count(*)::bigint as click_count
  from public.link_clicks lc
  where p_slug is null or lc.questionnaire_slug = p_slug
  group by lc.questionnaire_slug, lc.link_key;
$$;

grant execute on function public.record_link_click(text, text, text, text) to anon, authenticated;
grant execute on function public.get_public_link_clicks(text) to anon, authenticated;
