-- =============================================================================
-- MUBY LABS — Migration 005: Quotes (Cotizaciones) & Confirmed Sales (Ventas)
-- Additive migration preserving all existing tables, columns, and RLS rules.
-- =============================================================================

-- 1. TABLA: crm_quotes (Cotizaciones profesionales vinculadas a clientes y oportunidades)
create table if not exists public.crm_quotes (
  id uuid primary key default gen_random_uuid(),
  quote_number text unique not null,
  client_id uuid references public.clients(id) on delete set null,
  opportunity_id uuid references public.crm_opportunities(id) on delete set null,
  title text not null,
  status text not null default 'Borrador' check (
    status in ('Borrador', 'Enviada', 'Aprobada', 'Rechazada', 'Vencida')
  ),
  currency text not null default 'USD' check (currency in ('USD', 'PEN', 'EUR')),
  items jsonb not null default '[]'::jsonb,
  subtotal numeric(12, 2) not null default 0,
  discount_type text not null default 'percent' check (discount_type in ('percent', 'fixed')),
  discount_value numeric(12, 2) not null default 0,
  discount_amount numeric(12, 2) not null default 0,
  tax_rate numeric(5, 2) not null default 0,
  tax_amount numeric(12, 2) not null default 0,
  total numeric(12, 2) not null default 0,
  valid_until date,
  commercial_terms text,
  notes text,
  created_by text not null default 'Admin',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_quotes_client_id on public.crm_quotes(client_id);
create index if not exists idx_crm_quotes_opportunity_id on public.crm_quotes(opportunity_id);
create index if not exists idx_crm_quotes_status on public.crm_quotes(status);

alter table public.crm_quotes enable row level security;

create policy "Only admins can manage crm quotes"
  on public.crm_quotes
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');

-- 2. TABLA: crm_sales (Solo ventas confirmadas y proyectos contratados)
create table if not exists public.crm_sales (
  id uuid primary key default gen_random_uuid(),
  sale_code text unique not null,
  quote_id uuid references public.crm_quotes(id) on delete set null,
  client_id uuid references public.clients(id) on delete set null,
  opportunity_id uuid references public.crm_opportunities(id) on delete set null,
  project_name text not null,
  service_category text not null default 'Desarrollo Web',
  country text,
  total_amount numeric(12, 2) not null check (total_amount >= 0),
  currency text not null default 'USD' check (currency in ('USD', 'PEN', 'EUR')),
  advance_paid numeric(12, 2) not null default 0 check (advance_paid >= 0),
  pending_balance numeric(12, 2) not null default 0 check (pending_balance >= 0),
  sale_date date not null default current_date,
  start_date date,
  estimated_delivery_date date,
  project_status text not null default 'Por iniciar' check (
    project_status in (
      'Por iniciar',
      'En planificación',
      'En diseño',
      'En desarrollo',
      'En pruebas / QA',
      'Entregado',
      'En soporte'
    )
  ),
  confirmed boolean not null default true check (confirmed = true),
  payment_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_crm_sales_client_id on public.crm_sales(client_id);
create index if not exists idx_crm_sales_opportunity_id on public.crm_sales(opportunity_id);
create index if not exists idx_crm_sales_quote_id on public.crm_sales(quote_id);
create index if not exists idx_crm_sales_date on public.crm_sales(sale_date);

alter table public.crm_sales enable row level security;

create policy "Only admins can manage crm sales"
  on public.crm_sales
  for all
  to authenticated
  using (auth.jwt() ->> 'role' = 'admin' or auth.role() = 'service_role');
