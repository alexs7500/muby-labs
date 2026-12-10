import { NextResponse } from 'next/server';
import { isServerAdminAuthenticated } from '@/lib/security/adminAuth';
import { isValidUuid } from '@/lib/security/validation';
import {
  CLIENT_TYPES,
  CRM_ACTIVITY_TYPES,
  CRM_CHANNELS,
  CRM_CURRENCIES,
  CRM_PRIORITIES,
  CRM_STAGES,
} from '@/lib/crm';

function getSupabaseAdminCreds() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  return { url, serviceKey, ready: Boolean(url && serviceKey) };
}

function makeHeaders(serviceKey: string, extra?: Record<string, string>) {
  return {
    apikey: serviceKey,
    Authorization: `Bearer ${serviceKey}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

async function sbInsert<T>(
  url: string,
  serviceKey: string,
  table: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; row?: T; errorText?: string }> {
  const res = await fetch(`${url}/rest/v1/${table}`, {
    method: 'POST',
    headers: makeHeaders(serviceKey, { Prefer: 'return=representation' }),
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    return { ok: false, errorText: await res.text() };
  }
  const rows = (await res.json()) as T[];
  return { ok: true, row: rows[0] };
}

async function ensureClientForEmail(
  url: string,
  serviceKey: string,
  input: {
    email: string;
    fullName: string;
    businessName?: string;
    country?: string;
    phone?: string;
    language?: 'en' | 'es';
  }
): Promise<string | null> {
  const emailNormalized = input.email.trim().toLowerCase();
  const lookup = await fetch(
    `${url}/rest/v1/clients?email_normalized=eq.${encodeURIComponent(emailNormalized)}&select=id&limit=1`,
    { headers: makeHeaders(serviceKey), cache: 'no-store' }
  );
  if (lookup.ok) {
    const existing = (await lookup.json()) as Array<{ id: string }>;
    if (existing[0]?.id) return existing[0].id;
  }

  const created = await sbInsert<{ id: string }>(url, serviceKey, 'clients', {
    email: input.email.trim(),
    email_normalized: emailNormalized,
    full_name: input.fullName.trim(),
    business_name: input.businessName?.trim() || null,
    country: input.country?.trim() || null,
    phone: input.phone?.trim() || null,
    preferred_language: input.language === 'es' ? 'es' : 'en',
    client_type: 'Prospect',
  });
  return created.ok ? created.row?.id ?? null : null;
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
      crmReady: false,
      clients: [],
      opportunities: [],
      activities: [],
    });
  }

  try {
    const headers = makeHeaders(sb.serviceKey);
    const [clientsRes, oppsRes, actsRes] = await Promise.all([
      fetch(`${sb.url}/rest/v1/clients?select=*&order=updated_at.desc`, {
        headers,
        cache: 'no-store',
      }),
      fetch(`${sb.url}/rest/v1/crm_opportunities?select=*&order=updated_at.desc`, {
        headers,
        cache: 'no-store',
      }),
      fetch(`${sb.url}/rest/v1/crm_activities?select=*&order=created_at.desc`, {
        headers,
        cache: 'no-store',
      }),
    ]);

    if (!oppsRes.ok || !actsRes.ok) {
      return NextResponse.json({
        supabaseConfigured: true,
        crmReady: false,
        clients: clientsRes.ok ? await clientsRes.json() : [],
        opportunities: [],
        activities: [],
        error:
          'CRM tables not found in Supabase. Execute supabase/migrations/003_requests_and_clients.sql and 004_crm_module.sql.',
      });
    }

    const [clients, opportunities, activities] = await Promise.all([
      clientsRes.ok ? clientsRes.json() : Promise.resolve([]),
      oppsRes.json(),
      actsRes.json(),
    ]);

    return NextResponse.json({
      supabaseConfigured: true,
      crmReady: true,
      clients,
      opportunities,
      activities,
    });
  } catch {
    return NextResponse.json({ error: 'Supabase connection error' }, { status: 500 });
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
      { error: 'Supabase service role key is not configured' },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const resource = String(body.resource || '');

  if (resource === 'client') {
    const email = String(body.email || '').trim();
    const fullName = String(body.fullName || '').trim();
    if (!email || !fullName) {
      return NextResponse.json({ error: 'email and fullName are required' }, { status: 400 });
    }
    const clientType = CLIENT_TYPES.includes(body.clientType as (typeof CLIENT_TYPES)[number])
      ? String(body.clientType)
      : 'Prospect';

    const emailNormalized = email.toLowerCase();
    const res = await fetch(`${sb.url}/rest/v1/clients?on_conflict=email_normalized`, {
      method: 'POST',
      headers: makeHeaders(sb.serviceKey, {
        Prefer: 'resolution=merge-duplicates,return=representation',
      }),
      body: JSON.stringify({
        email,
        email_normalized: emailNormalized,
        full_name: fullName,
        business_name: body.businessName ? String(body.businessName).trim() : null,
        country: body.country ? String(body.country).trim() : null,
        phone: body.phone ? String(body.phone).trim() : null,
        preferred_language: body.preferredLanguage === 'es' ? 'es' : 'en',
        client_type: clientType,
        updated_at: new Date().toISOString(),
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ error: await res.text() }, { status: 500 });
    }
    const rows = await res.json();
    return NextResponse.json({ ok: true, client: rows[0] }, { status: 201 });
  }

  if (resource === 'opportunity' || resource === 'convert_lead') {
    const title = String(body.title || '').trim();
    if (!title) {
      return NextResponse.json({ error: 'Opportunity title is required' }, { status: 400 });
    }

    const stage = CRM_STAGES.includes(body.stage as (typeof CRM_STAGES)[number])
      ? String(body.stage)
      : 'Nuevo prospecto';
    const currency = CRM_CURRENCIES.includes(body.currency as (typeof CRM_CURRENCIES)[number])
      ? String(body.currency)
      : 'USD';
    const priority = CRM_PRIORITIES.includes(body.priority as (typeof CRM_PRIORITIES)[number])
      ? String(body.priority)
      : 'Media';
    const owner = String(body.owner || 'Equipo Comercial').trim() || 'Equipo Comercial';
    const parsedVal = Number(body.estimatedValue ?? 0);
    const estimatedValue = Number.isFinite(parsedVal) && parsedVal >= 0 ? parsedVal : 0;

    let clientId = body.clientId ? String(body.clientId) : null;
    const leadId = body.leadId ? String(body.leadId) : null;

    if (!clientId && body.clientEmail && body.clientName) {
      clientId = await ensureClientForEmail(sb.url, sb.serviceKey, {
        email: String(body.clientEmail),
        fullName: String(body.clientName),
        businessName: body.businessName ? String(body.businessName) : undefined,
        country: body.country ? String(body.country) : undefined,
        phone: body.phone ? String(body.phone) : undefined,
      });

      if (clientId && leadId) {
        await fetch(`${sb.url}/rest/v1/leads?id=eq.${encodeURIComponent(leadId)}`, {
          method: 'PATCH',
          headers: makeHeaders(sb.serviceKey),
          body: JSON.stringify({ client_id: clientId }),
        });
      }
    }

    const oppRes = await sbInsert<{ id: string }>(sb.url, sb.serviceKey, 'crm_opportunities', {
      client_id: clientId,
      lead_id: leadId,
      title,
      owner,
      stage,
      estimated_value: estimatedValue,
      currency,
      next_action: body.nextAction ? String(body.nextAction).trim() : null,
      next_action_date: body.nextActionDate ? String(body.nextActionDate) : null,
      priority,
      source: body.source ? String(body.source).trim() : resource === 'convert_lead' ? 'Solicitud Web' : 'Manual',
      updated_at: new Date().toISOString(),
    });

    if (!oppRes.ok || !oppRes.row) {
      return NextResponse.json(
        { error: oppRes.errorText || 'Could not create opportunity' },
        { status: 500 }
      );
    }

    await sbInsert(sb.url, sb.serviceKey, 'crm_activities', {
      opportunity_id: oppRes.row.id,
      client_id: clientId,
      activity_type: 'stage_change',
      channel: 'Interno',
      title: `Oportunidad creada en "${stage}"`,
      description:
        resource === 'convert_lead'
          ? 'Convertida desde solicitud web recibida.'
          : 'Oportunidad registrada manualmente en CRM.',
      is_completed: true,
      created_by: owner,
    });

    if (stage === 'Ganado' && clientId) {
      await fetch(`${sb.url}/rest/v1/clients?id=eq.${encodeURIComponent(clientId)}`, {
        method: 'PATCH',
        headers: makeHeaders(sb.serviceKey),
        body: JSON.stringify({ client_type: 'Active Client', updated_at: new Date().toISOString() }),
      });
    }

    return NextResponse.json({ ok: true, opportunity: oppRes.row }, { status: 201 });
  }

  if (resource === 'activity') {
    const opportunityId = String(body.opportunityId || '').trim();
    const title = String(body.title || '').trim();
    if (!opportunityId || !title) {
      return NextResponse.json(
        { error: 'opportunityId and title are required' },
        { status: 400 }
      );
    }

    const activityType = CRM_ACTIVITY_TYPES.includes(
      body.activityType as (typeof CRM_ACTIVITY_TYPES)[number]
    )
      ? String(body.activityType)
      : 'activity';

    const channel = CRM_CHANNELS.includes(body.channel as (typeof CRM_CHANNELS)[number])
      ? String(body.channel)
      : 'Interno';

    const actRes = await sbInsert(sb.url, sb.serviceKey, 'crm_activities', {
      opportunity_id: opportunityId,
      client_id: body.clientId ? String(body.clientId) : null,
      activity_type: activityType,
      channel,
      title,
      description: body.description ? String(body.description).trim() : null,
      due_at: body.dueAt ? String(body.dueAt) : null,
      is_completed: Boolean(body.isCompleted),
      created_by: String(body.createdBy || 'Admin').trim() || 'Admin',
    });

    if (!actRes.ok) {
      return NextResponse.json(
        { error: actRes.errorText || 'Could not create activity' },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, activity: actRes.row }, { status: 201 });
  }

  return NextResponse.json({ error: 'Unsupported CRM resource' }, { status: 400 });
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

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const resource = String(body.resource || '');
  const id = String(body.id || '').trim();
  if (!isValidUuid(id)) {
    return NextResponse.json({ error: 'Valid UUID id is required' }, { status: 400 });
  }

  if (resource === 'client') {
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (body.clientType && CLIENT_TYPES.includes(body.clientType as (typeof CLIENT_TYPES)[number])) {
      patch.client_type = body.clientType;
    }
    if (typeof body.fullName === 'string' && body.fullName.trim()) patch.full_name = body.fullName.trim();
    if (typeof body.businessName === 'string') patch.business_name = body.businessName.trim() || null;
    if (typeof body.country === 'string') patch.country = body.country.trim() || null;
    if (typeof body.phone === 'string') patch.phone = body.phone.trim() || null;

    const res = await fetch(`${sb.url}/rest/v1/clients?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: makeHeaders(sb.serviceKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      return NextResponse.json({ error: await res.text() }, { status: 500 });
    }
    const rows = await res.json();
    return NextResponse.json({ ok: true, client: rows[0] });
  }

  if (resource === 'opportunity') {
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    let newStage: string | null = null;

    if (body.stage !== undefined) {
      if (!CRM_STAGES.includes(body.stage as (typeof CRM_STAGES)[number])) {
        return NextResponse.json({ error: 'Invalid CRM stage' }, { status: 400 });
      }
      newStage = String(body.stage);
      patch.stage = newStage;
    }
    if (typeof body.title === 'string' && body.title.trim()) patch.title = body.title.trim();
    if (typeof body.owner === 'string' && body.owner.trim()) patch.owner = body.owner.trim();
    if (body.estimatedValue !== undefined) {
      const val = Number(body.estimatedValue);
      if (Number.isFinite(val) && val >= 0) patch.estimated_value = val;
    }
    if (body.currency && CRM_CURRENCIES.includes(body.currency as (typeof CRM_CURRENCIES)[number])) {
      patch.currency = body.currency;
    }
    if (body.priority && CRM_PRIORITIES.includes(body.priority as (typeof CRM_PRIORITIES)[number])) {
      patch.priority = body.priority;
    }
    if (body.nextAction !== undefined) {
      patch.next_action = body.nextAction ? String(body.nextAction).trim() : null;
    }
    if (body.nextActionDate !== undefined) {
      patch.next_action_date = body.nextActionDate ? String(body.nextActionDate) : null;
    }
    if (body.lostReason !== undefined) {
      patch.lost_reason = body.lostReason ? String(body.lostReason).trim() : null;
    }

    const res = await fetch(`${sb.url}/rest/v1/crm_opportunities?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: makeHeaders(sb.serviceKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(patch),
    });

    if (!res.ok) {
      return NextResponse.json({ error: await res.text() }, { status: 500 });
    }
    const rows = (await res.json()) as Array<{ client_id: string | null; owner: string; stage: string }>;
    const updated = rows[0];

    if (newStage && updated) {
      const prevStage = body.previousStage ? String(body.previousStage) : null;
      await sbInsert(sb.url, sb.serviceKey, 'crm_activities', {
        opportunity_id: id,
        client_id: updated.client_id,
        activity_type: 'stage_change',
        channel: 'Interno',
        title: prevStage
          ? `Estado: ${prevStage} → ${newStage}`
          : `Estado actualizado a "${newStage}"`,
        description:
          newStage === 'Perdido' && patch.lost_reason
            ? `Motivo: ${String(patch.lost_reason)}`
            : null,
        is_completed: true,
        created_by: updated.owner || 'Admin',
      });

      if (newStage === 'Ganado' && updated.client_id) {
        await fetch(
          `${sb.url}/rest/v1/clients?id=eq.${encodeURIComponent(updated.client_id)}`,
          {
            method: 'PATCH',
            headers: makeHeaders(sb.serviceKey),
            body: JSON.stringify({
              client_type: 'Active Client',
              updated_at: new Date().toISOString(),
            }),
          }
        );
      }
    }

    return NextResponse.json({ ok: true, opportunity: updated });
  }

  if (resource === 'activity') {
    const patch: Record<string, unknown> = {};
    if (typeof body.isCompleted === 'boolean') patch.is_completed = body.isCompleted;
    if (typeof body.title === 'string' && body.title.trim()) patch.title = body.title.trim();
    if (body.description !== undefined) {
      patch.description = body.description ? String(body.description).trim() : null;
    }
    if (body.dueAt !== undefined) {
      patch.due_at = body.dueAt ? String(body.dueAt) : null;
    }

    const res = await fetch(`${sb.url}/rest/v1/crm_activities?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: makeHeaders(sb.serviceKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(patch),
    });
    if (!res.ok) {
      return NextResponse.json({ error: await res.text() }, { status: 500 });
    }
    const rows = await res.json();
    return NextResponse.json({ ok: true, activity: rows[0] });
  }

  return NextResponse.json({ error: 'Unsupported CRM resource' }, { status: 400 });
}

export async function DELETE(request: Request) {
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

  const { searchParams } = new URL(request.url);
  const resource = searchParams.get('resource') || '';
  const id = searchParams.get('id') || '';

  if (!isValidUuid(id) || (resource !== 'opportunity' && resource !== 'activity')) {
    return NextResponse.json({ error: 'Valid resource and UUID id are required' }, { status: 400 });
  }

  const table = resource === 'opportunity' ? 'crm_opportunities' : 'crm_activities';
  const res = await fetch(`${sb.url}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: makeHeaders(sb.serviceKey),
  });

  if (!res.ok) {
    return NextResponse.json({ error: await res.text() }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
