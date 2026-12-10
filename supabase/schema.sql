-- =============================================================================
-- MUBY LABS — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. TABLA: leads (Intelligent Quote Requests)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  business_name text not null,
  email text not null,
  country text not null,
  phone text not null,
  service text not null,
  project_description text not null,
  estimated_budget text not null,
  contact_method text not null,
  language text not null check (language in ('en', 'es')),
  status text not null default 'New' check (status in ('New', 'Contacted', 'In Progress', 'Won', 'Lost')),
  created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

-- Public visitors can insert leads (via validated backend / API route)
create policy "Allow validated public lead submission"
  on public.leads
  for insert
  to anon, authenticated
  with check (true);

-- Only authenticated administrators (or service_role backend) can read/update leads
create policy "Only authenticated admins can read leads"
  on public.leads
  for select
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');

create policy "Only authenticated admins can update leads"
  on public.leads
  for update
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');

-- 2. TABLA: blog_posts (Bilingual Content Marketing)
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null,
  language text not null check (language in ('en', 'es')),
  title text not null,
  description text not null,
  content text not null,
  category text not null check (category in (
    'Web Development',
    'Business Software',
    'Digital Transformation',
    'Business Automation',
    'Technology Trends'
  )),
  featured_image text,
  seo_title text not null,
  meta_description text not null,
  is_example boolean not null default true,
  published boolean not null default true,
  published_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (slug, language)
);

alter table public.blog_posts enable row level security;

create policy "Public can read published blog posts"
  on public.blog_posts
  for select
  to anon, authenticated
  using (published = true);

create policy "Admins manage blog posts"
  on public.blog_posts
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');

-- 3. TABLA: portfolio_projects (Demo & Concept Projects)
create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title_en text not null,
  title_es text not null,
  summary_en text not null,
  summary_es text not null,
  badge_type text not null default 'Demo Project',
  demo_url text,
  tech_stack text[] not null default '{}',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.portfolio_projects enable row level security;

create policy "Public can read published portfolio projects"
  on public.portfolio_projects
  for select
  to anon, authenticated
  using (published = true);

create policy "Admins manage portfolio projects"
  on public.portfolio_projects
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');

-- 4. TABLA: site_settings (Bilingual Copy & WhatsApp Config)
create table if not exists public.site_settings (
  key text primary key,
  value_en text,
  value_es text,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;

create policy "Public can read site settings"
  on public.site_settings
  for select
  to anon, authenticated
  using (true);

create policy "Admins manage site settings"
  on public.site_settings
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');
