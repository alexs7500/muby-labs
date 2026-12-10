-- =============================================================================
-- MUBY LABS — Migration 002: Public Design References Gallery ("Explora diseños")
-- Preserves all existing tables and RLS policies in supabase/schema.sql.
-- =============================================================================

create table if not exists public.design_references (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  country_en text not null,
  country_es text not null,
  category text not null check (category in (
    'Restaurantes',
    'Clínicas dentales',
    'Inmobiliarias',
    'Gimnasios',
    'Abogados',
    'Ecommerce',
    'Hoteles',
    'Educación',
    'Belleza y estética',
    'Empresas de servicios'
  )),
  original_url text not null,
  preview_image text not null,
  description_en text not null,
  description_es text not null,
  design_features_en text[] not null default '{}',
  design_features_es text[] not null default '{}',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.design_references enable row level security;

create policy "Public can read published design references"
  on public.design_references
  for select
  to anon, authenticated
  using (published = true);

create policy "Admins manage design references"
  on public.design_references
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');
