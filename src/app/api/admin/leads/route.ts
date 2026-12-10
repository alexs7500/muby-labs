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
    const headers = {
      apikey: sb.serviceKey,
      Authorization: `Bearer ${sb.serviceKey}`,
    };

    const [res, notesRes, clientsRes] = await Promise.all([
      fetch(`${sb.url}/rest/v1/leads?select=*&order=created_at.desc`, {
        headers,
        cache: 'no-store',
      }),
      fetch(`${sb.url}/rest/v1/lead_notes?select=*&order=created_at.desc`, {
        headers,
        cache: 'no-store',
      }),
      fetch(`${sb.url}/rest/v1/clients?select=*&order=updated_at.desc`, {
        headers,
        cache: 'no-store',
      }),
    ]);

    if (!res.ok) {
      return NextResponse.json(
        {
          supabaseConfigured: false,
          integrationStatus,
          leads: [],
          notes: [],
          clients: [],
          error: 'Could not fetch leads from Supabase. Verify schema.sql has been executed.',
        },
        { status: 200 }
      );
    }

    const leads = await res.json();
    const notes = notesRes.ok ? await notesRes.json() : [];
    const clients = clientsRes.ok ? await clientsRes.json() : [];

    return NextResponse.json({
      supabaseConfigured: true,
      integrationStatus,
      leads,
      notes,
      clients,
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

export async function POST(request: Request) {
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

  let body: { leadId?: string; note?: string };
  try {
    body = (await request.json()) as { leadId?: string; note?: string };
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const leadId = String(body.leadId || '').trim();
  const note = String(body.note || '').trim();
  if (!leadId || !note) {
    return NextResponse.json({ error: 'leadId and note are required' }, { status: 400 });
  }

  const author = process.env.ADMIN_USERNAME || 'admin';
  const res = await fetch(`${sb.url}/rest/v1/lead_notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: sb.serviceKey,
      Authorization: `Bearer ${sb.serviceKey}`,
      Prefer: 'return=representation',
    },
    body: JSON.stringify({
      lead_id: leadId,
      author,
      note,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    return NextResponse.json(
      { error: errText || 'Could not add internal note (verify migration 003)' },
      { status: 400 }
    );
  }

  const rows = await res.json();
  return NextResponse.json({ ok: true, note: rows?.[0] || null }, { status: 201 });
}
