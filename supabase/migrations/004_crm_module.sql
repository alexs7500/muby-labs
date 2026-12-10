-- =============================================================================
-- MUBY LABS — Migration 004: Commercial CRM (Opportunities, Kanban, Activities)
-- Additive migration preserving all existing tables, columns, and RLS rules.
-- =============================================================================

-- 1. TABLA: crm_opportunities
create table if not exists public.crm_opportunities (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  title text not null,
  owner text not null default 'Equipo Comercial',
  stage text not null default 'Nuevo prospecto' check (
    stage in (
      'Nuevo prospecto',
      'Pendiente de contacto',
      'Contactado',
      'Reunión programada',
      'Análisis de necesidades',
      'Cotización en preparación',
      'Cotización enviada',
      'En negociación',
      'Ganado',
      'Perdido'
    )
  ),
  estimated_value numeric(12, 2) not null default 0,
  currency text not null default 'USD' check (currency in ('USD', 'PEN', 'EUR')),
  next_action text,
  next_action_date timestamptz,
  priority text not null default 'Media' check (priority in ('Baja', 'Media', 'Alta')),
  source text not null default 'Manual',
  lost_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_opportunities_client_id on public.crm_opportunities(client_id);
create index if not exists idx_crm_opportunities_lead_id on public.crm_opportunities(lead_id);
create index if not exists idx_crm_opportunities_stage on public.crm_opportunities(stage);

alter table public.crm_opportunities enable row level security;

create policy "Only admins can manage crm opportunities"
  on public.crm_opportunities
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');

-- 2. TABLA: crm_activities (Activities, Communication History, Internal Notes, Reminders, Next Tasks, Stage Changes)
create table if not exists public.crm_activities (
  id uuid primary key default gen_random_uuid(),
  opportunity_id uuid not null references public.crm_opportunities(id) on delete cascade,
  client_id uuid references public.clients(id) on delete set null,
  activity_type text not null check (
    activity_type in (
      'activity',
      'communication',
      'internal_note',
      'reminder',
      'next_task',
      'stage_change'
    )
  ),
  channel text not null default 'Interno' check (
    channel in ('WhatsApp', 'Email', 'Llamada', 'Videollamada', 'Reunión', 'Interno')
  ),
  title text not null,
  description text,
  due_at timestamptz,
  is_completed boolean not null default false,
  created_by text not null default 'Admin',
  created_at timestamptz not null default now()
);

create index if not exists idx_crm_activities_opportunity_id on public.crm_activities(opportunity_id);
create index if not exists idx_crm_activities_client_id on public.crm_activities(client_id);
create index if not exists idx_crm_activities_type on public.crm_activities(activity_type);

alter table public.crm_activities enable row level security;

create policy "Only admins can manage crm activities"
  on public.crm_activities
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');
