-- =============================================================================
-- MUBY LABS — Migration 003: Request Reception, Contact Deduplication & Notes
-- Additive migration preserving all existing tables, columns, and RLS rules.
-- =============================================================================

-- 1. TABLA: clients (Deduplicated contacts across multiple project requests)
create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  email_normalized text unique not null,
  full_name text not null,
  business_name text,
  country text,
  phone text,
  preferred_language text not null default 'en' check (preferred_language in ('en', 'es')),
  client_type text not null default 'Prospect' check (client_type in ('Prospect', 'Active Client', 'Former Client')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.clients enable row level security;

create policy "Only admins can manage clients"
  on public.clients
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');

-- 2. EXTEND TABLA: leads (Link to client, design reference & configurator spec)
alter table public.leads
  add column if not exists client_id uuid references public.clients(id) on delete set null,
  add column if not exists reference_id uuid references public.design_references(id) on delete set null,
  add column if not exists reference_slug text,
  add column if not exists reference_name text,
  add column if not exists request_source text not null default 'contact_form',
  add column if not exists configurator_data jsonb;

create index if not exists idx_leads_client_id on public.leads(client_id);
create index if not exists idx_leads_reference_id on public.leads(reference_id);

-- 3. TABLA: lead_notes (Internal commercial & technical notes per request)
create table if not exists public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  author text not null,
  note text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_lead_notes_lead_id on public.lead_notes(lead_id);

alter table public.lead_notes enable row level security;

create policy "Only admins can manage lead notes"
  on public.lead_notes
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');
