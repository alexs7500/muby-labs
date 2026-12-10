-- =============================================================================
-- MUBY LABS — Migration 006: Schema & Table Grants for Supabase Roles
-- Ensures service_role, authenticated, and anon have proper SQL privileges
-- alongside existing RLS policies.
-- =============================================================================

grant usage on schema public to anon, authenticated, service_role;

grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;

grant select on
  public.blog_posts,
  public.portfolio_projects,
  public.site_settings,
  public.design_references
to anon, authenticated;

grant insert on public.leads to anon, authenticated;
