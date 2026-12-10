import { NextResponse } from 'next/server';
import { getServerIntegrationStatus } from '@/lib/config';
import { isServerAdminAuthenticated } from '@/lib/security/adminAuth';

const VALID_STATUSES = ['New', 'Contacted', 'In Progress', 'Won', 'Lost'] as const;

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

  const integrationStatus = getServerIntegrationStatus();
  const sb = getSupabaseAdminCreds();

  if (!sb.ready) {
    return NextResponse.json({
      supabaseConfigured: false,
      integrationStatus,
      leads: [],
    });
  }

  try {
    const res = await fetch(`${sb.url}/rest/v1/leads?select=*&order=created_at.desc`, {
      headers: {
        apikey: sb.serviceKey,
        Authorization: `Bearer ${sb.serviceKey}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      return NextResponse.json(
        {
          supabaseConfigured: false,
          integrationStatus,
          leads: [],
          error: 'Could not fetch leads from Supabase. Verify schema.sql has been executed.',
        },
        { status: 200 }
      );
    }

    const leads = await res.json();
    return NextResponse.json({
      supabaseConfigured: true,
      integrationStatus,
      leads,
    });
  } catch {
    return NextResponse.json(
      { error: 'Supabase connection error' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  const authed = await isServerAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const sb = getSupabaseAdminCreds();
  if (!sb.ready) {
    return NextResponse.json(
      { error: 'Supabase service role key is not configured' },
      { status: 503 }
    );
  }

  let body: { id?: string; status?: string };
  try {
    body = (await request.json()) as { id?: string; status?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  if (!body.id || !body.status || !VALID_STATUSES.includes(body.status as (typeof VALID_STATUSES)[number])) {
    return NextResponse.json({ error: 'Invalid id or status' }, { status: 400 });
  }

  const res = await fetch(
    `${sb.url}/rest/v1/leads?id=eq.${encodeURIComponent(body.id)}`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        apikey: sb.serviceKey,
        Authorization: `Bearer ${sb.serviceKey}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify({ status: body.status }),
    }
  );

  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to update lead status' }, { status: 500 });
  }

  const updated = await res.json();
  return NextResponse.json({ ok: true, lead: updated?.[0] || null });
}
