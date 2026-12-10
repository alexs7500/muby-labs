import { NextResponse } from 'next/server';
import { isServerAdminAuthenticated } from '@/lib/security/adminAuth';

function getSupabaseAdminCreds() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  return { url, serviceKey, ready: Boolean(url && serviceKey) };
}

export async function GET() {
  const authed = await isServerAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const sb = getSupabaseAdminCreds();
  if (!sb.ready) {
    return NextResponse.json({
      supabaseConfigured: false,
      blogPosts: [],
      portfolioProjects: [],
      siteSettings: [],
      designReferences: [],
    });
  }

  const headers = {
    apikey: sb.serviceKey,
    Authorization: `Bearer ${sb.serviceKey}`,
  };

  try {
    const [postsRes, projectsRes, settingsRes, refsRes] = await Promise.all([
      fetch(`${sb.url}/rest/v1/blog_posts?select=*&order=published_at.desc`, { headers, cache: 'no-store' }),
      fetch(`${sb.url}/rest/v1/portfolio_projects?select=*&order=sort_order.asc`, { headers, cache: 'no-store' }),
      fetch(`${sb.url}/rest/v1/site_settings?select=*`, { headers, cache: 'no-store' }),
      fetch(`${sb.url}/rest/v1/design_references?select=*&order=sort_order.asc,created_at.desc`, { headers, cache: 'no-store' }),
    ]);

    return NextResponse.json({
      supabaseConfigured: true,
      blogPosts: postsRes.ok ? await postsRes.json() : [],
      portfolioProjects: projectsRes.ok ? await projectsRes.json() : [],
      siteSettings: settingsRes.ok ? await settingsRes.json() : [],
      designReferences: refsRes.ok ? await refsRes.json() : [],
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch CMS content' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const authed = await isServerAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const sb = getSupabaseAdminCreds();
  if (!sb.ready) {
    return NextResponse.json(
      { error: 'Configure NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY first.' },
      { status: 503 }
    );
  }

  const body = (await request.json()) as {
    resource?: 'blog' | 'portfolio' | 'setting' | 'design_reference';
    payload?: Record<string, unknown>;
  };

  const table =
    body.resource === 'blog'
      ? 'blog_posts'
      : body.resource === 'portfolio'
      ? 'portfolio_projects'
      : body.resource === 'setting'
      ? 'site_settings'
      : body.resource === 'design_reference'
      ? 'design_references'
      : null;

  if (!table || !body.payload) {
    return NextResponse.json({ error: 'Invalid resource or payload' }, { status: 400 });
  }

  const res = await fetch(`${sb.url}/rest/v1/${table}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: sb.serviceKey,
      Authorization: `Bearer ${sb.serviceKey}`,
      Prefer: 'resolution=merge-duplicates,return=representation',
    },
    body: JSON.stringify(body.payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json({ error: errText || 'Insert failed' }, { status: 400 });
  }

  const rows = await res.json();
  return NextResponse.json({ ok: true, row: rows?.[0] || null }, { status: 201 });
}

export async function DELETE(request: Request) {
  const authed = await isServerAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const sb = getSupabaseAdminCreds();
  if (!sb.ready) {
    return NextResponse.json({ error: 'Supabase not configured' }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const resource = searchParams.get('resource');
  const id = searchParams.get('id');

  const table =
    resource === 'blog'
      ? 'blog_posts'
      : resource === 'portfolio'
      ? 'portfolio_projects'
      : resource === 'design_reference'
      ? 'design_references'
      : null;

  if (!table || !id) {
    return NextResponse.json({ error: 'Missing resource or id' }, { status: 400 });
  }

  const res = await fetch(`${sb.url}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: {
      apikey: sb.serviceKey,
      Authorization: `Bearer ${sb.serviceKey}`,
    },
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Delete failed' }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
