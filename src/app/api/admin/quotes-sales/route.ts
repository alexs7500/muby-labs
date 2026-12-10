import { NextResponse } from 'next/server';
import { isServerAdminAuthenticated } from '@/lib/security/adminAuth';
import { isValidUuid } from '@/lib/security/validation';
import { CRM_CURRENCIES } from '@/lib/crm';
import {
  computeQuoteTotals,
  DISCOUNT_TYPES,
  DiscountType,
  QUOTE_STATUSES,
  roundMoney,
  SALE_PROJECT_STATUSES,
} from '@/lib/quotesSales';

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

function generateDocumentCode(prefix: 'COT' | 'VTA'): string {
  const year = new Date().getUTCFullYear();
  const suffix = String(Date.now()).slice(-5);
  const rand = Math.floor(10 + Math.random() * 90);
  return `${prefix}-${year}-${suffix}${rand}`;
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
      quotesSalesReady: false,
      quotes: [],
      sales: [],
    });
  }

  try {
    const headers = makeHeaders(sb.serviceKey);
    const [quotesRes, salesRes] = await Promise.all([
      fetch(`${sb.url}/rest/v1/crm_quotes?select=*&order=created_at.desc`, {
        headers,
        cache: 'no-store',
      }),
      fetch(`${sb.url}/rest/v1/crm_sales?select=*&order=sale_date.desc,created_at.desc`, {
        headers,
        cache: 'no-store',
      }),
    ]);

    if (!quotesRes.ok || !salesRes.ok) {
      return NextResponse.json({
        supabaseConfigured: true,
        quotesSalesReady: false,
        quotes: [],
        sales: [],
        error:
          'Quotes/Sales tables not found. Execute supabase/migrations/005_quotes_and_sales.sql.',
      });
    }

    const [quotes, sales] = await Promise.all([quotesRes.json(), salesRes.json()]);
    return NextResponse.json({
      supabaseConfigured: true,
      quotesSalesReady: true,
      quotes,
      sales,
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

  if (resource === 'quote') {
    const title = String(body.title || '').trim();
    if (!title) {
      return NextResponse.json({ error: 'El título de la cotización es obligatorio' }, { status: 400 });
    }

    const rawItems = Array.isArray(body.items) ? body.items : [];
    const discountType: DiscountType = DISCOUNT_TYPES.includes(
      body.discountType as DiscountType
    )
      ? (body.discountType as DiscountType)
      : 'percent';
    const discountValue = Number(body.discountValue ?? 0);
    const taxRate = Number(body.taxRate ?? 0);

    const calc = computeQuoteTotals({
      items: rawItems.map((it: Record<string, unknown>) => ({
        id: it.id ? String(it.id) : undefined,
        service_name: String(it.service_name || ''),
        description: it.description ? String(it.description) : '',
        quantity: Number(it.quantity ?? 1),
        unit_price: Number(it.unit_price ?? 0),
      })),
      discountType,
      discountValue,
      taxRate,
    });

    if (calc.items.length === 0) {
      return NextResponse.json(
        { error: 'Agrega al menos un servicio o concepto a la cotización' },
        { status: 400 }
      );
    }

    const currency = CRM_CURRENCIES.includes(body.currency as (typeof CRM_CURRENCIES)[number])
      ? String(body.currency)
      : 'USD';
    const status = QUOTE_STATUSES.includes(body.status as (typeof QUOTE_STATUSES)[number])
      ? String(body.status)
      : 'Borrador';
    const quoteNumber = generateDocumentCode('COT');

    const payload = {
      quote_number: quoteNumber,
      client_id: body.clientId ? String(body.clientId) : null,
      opportunity_id: body.opportunityId ? String(body.opportunityId) : null,
      title,
      status,
      currency,
      items: calc.items,
      subtotal: calc.subtotal,
      discount_type: discountType,
      discount_value: roundMoney(Math.max(0, discountValue || 0)),
      discount_amount: calc.discountAmount,
      tax_rate: roundMoney(Math.max(0, taxRate || 0)),
      tax_amount: calc.taxAmount,
      total: calc.total,
      valid_until: body.validUntil ? String(body.validUntil) : null,
      commercial_terms: body.commercialTerms ? String(body.commercialTerms).trim() : null,
      notes: body.notes ? String(body.notes).trim() : null,
      created_by: String(body.createdBy || 'Admin').trim() || 'Admin',
      updated_at: new Date().toISOString(),
    };

    const res = await fetch(`${sb.url}/rest/v1/crm_quotes`, {
      method: 'POST',
      headers: makeHeaders(sb.serviceKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json({ error: await res.text() }, { status: 500 });
    }
    const rows = await res.json();
    const createdQuote = rows[0];

    if (payload.opportunity_id) {
      await fetch(`${sb.url}/rest/v1/crm_activities`, {
        method: 'POST',
        headers: makeHeaders(sb.serviceKey),
        body: JSON.stringify({
          opportunity_id: payload.opportunity_id,
          client_id: payload.client_id,
          activity_type: 'activity',
          channel: 'Interno',
          title: `Cotización ${quoteNumber} generada (${currency} ${calc.total.toLocaleString()})`,
          description: `Estado: ${status}`,
          is_completed: true,
          created_by: payload.created_by,
        }),
      });
    }

    return NextResponse.json({ ok: true, quote: createdQuote }, { status: 201 });
  }

  if (resource === 'sale') {
    if (body.confirmed !== true) {
      return NextResponse.json(
        { error: 'Solo se permiten registrar ventas explícitamente confirmadas.' },
        { status: 400 }
      );
    }

    const projectName = String(body.projectName || '').trim();
    if (!projectName) {
      return NextResponse.json({ error: 'El nombre del proyecto contratado es obligatorio' }, { status: 400 });
    }

    const totalAmount = roundMoney(Number(body.totalAmount ?? 0));
    const advancePaid = roundMoney(Number(body.advancePaid ?? 0));
    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      return NextResponse.json({ error: 'El importe total debe ser mayor a 0' }, { status: 400 });
    }
    if (!Number.isFinite(advancePaid) || advancePaid < 0 || advancePaid > totalAmount) {
      return NextResponse.json(
        { error: 'El adelanto no puede ser negativo ni mayor al importe total' },
        { status: 400 }
      );
    }

    const pendingBalance = roundMoney(Math.max(0, totalAmount - advancePaid));
    const currency = CRM_CURRENCIES.includes(body.currency as (typeof CRM_CURRENCIES)[number])
      ? String(body.currency)
      : 'USD';
    const projectStatus = SALE_PROJECT_STATUSES.includes(
      body.projectStatus as (typeof SALE_PROJECT_STATUSES)[number]
    )
      ? String(body.projectStatus)
      : 'Por iniciar';
    const saleCode = generateDocumentCode('VTA');

    const quoteId = body.quoteId ? String(body.quoteId) : null;
    const clientId = body.clientId ? String(body.clientId) : null;
    const opportunityId = body.opportunityId ? String(body.opportunityId) : null;

    const payload = {
      sale_code: saleCode,
      quote_id: quoteId,
      client_id: clientId,
      opportunity_id: opportunityId,
      project_name: projectName,
      service_category: String(body.serviceCategory || 'Desarrollo Web').trim() || 'Desarrollo Web',
      country: body.country ? String(body.country).trim() : null,
      total_amount: totalAmount,
      currency,
      advance_paid: advancePaid,
      pending_balance: pendingBalance,
      sale_date: body.saleDate ? String(body.saleDate) : new Date().toISOString().slice(0, 10),
      start_date: body.startDate ? String(body.startDate) : null,
      estimated_delivery_date: body.estimatedDeliveryDate
        ? String(body.estimatedDeliveryDate)
        : null,
      project_status: projectStatus,
      confirmed: true,
      payment_notes: body.paymentNotes ? String(body.paymentNotes).trim() : null,
      updated_at: new Date().toISOString(),
    };

    const res = await fetch(`${sb.url}/rest/v1/crm_sales`, {
      method: 'POST',
      headers: makeHeaders(sb.serviceKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      return NextResponse.json({ error: await res.text() }, { status: 500 });
    }
    const rows = await res.json();
    const createdSale = rows[0];

    // Sync related quote, opportunity & client upon confirmed sale
    const syncTasks: Promise<unknown>[] = [];
    if (quoteId) {
      syncTasks.push(
        fetch(`${sb.url}/rest/v1/crm_quotes?id=eq.${encodeURIComponent(quoteId)}`, {
          method: 'PATCH',
          headers: makeHeaders(sb.serviceKey),
          body: JSON.stringify({ status: 'Aprobada', updated_at: new Date().toISOString() }),
        })
      );
    }
    if (opportunityId) {
      syncTasks.push(
        fetch(`${sb.url}/rest/v1/crm_opportunities?id=eq.${encodeURIComponent(opportunityId)}`, {
          method: 'PATCH',
          headers: makeHeaders(sb.serviceKey),
          body: JSON.stringify({ stage: 'Ganado', updated_at: new Date().toISOString() }),
        }),
        fetch(`${sb.url}/rest/v1/crm_activities`, {
          method: 'POST',
          headers: makeHeaders(sb.serviceKey),
          body: JSON.stringify({
            opportunity_id: opportunityId,
            client_id: clientId,
            activity_type: 'stage_change',
            channel: 'Interno',
            title: `Venta confirmada ${saleCode} (${currency} ${totalAmount.toLocaleString()})`,
            description: `Adelanto: ${currency} ${advancePaid.toLocaleString()} | Saldo: ${currency} ${pendingBalance.toLocaleString()}`,
            is_completed: true,
            created_by: 'Admin',
          }),
        })
      );
    }
    if (clientId) {
      syncTasks.push(
        fetch(`${sb.url}/rest/v1/clients?id=eq.${encodeURIComponent(clientId)}`, {
          method: 'PATCH',
          headers: makeHeaders(sb.serviceKey),
          body: JSON.stringify({ client_type: 'Active Client', updated_at: new Date().toISOString() }),
        })
      );
    }
    await Promise.all(syncTasks);

    return NextResponse.json({ ok: true, sale: createdSale }, { status: 201 });
  }

  return NextResponse.json({ error: 'Unsupported resource' }, { status: 400 });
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

  if (resource === 'quote') {
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (body.status && QUOTE_STATUSES.includes(body.status as (typeof QUOTE_STATUSES)[number])) {
      patch.status = body.status;
    }
    if (typeof body.title === 'string' && body.title.trim()) patch.title = body.title.trim();
    if (body.validUntil !== undefined) {
      patch.valid_until = body.validUntil ? String(body.validUntil) : null;
    }
    if (body.commercialTerms !== undefined) {
      patch.commercial_terms = body.commercialTerms ? String(body.commercialTerms).trim() : null;
    }

    if (Array.isArray(body.items)) {
      const discountType: DiscountType = DISCOUNT_TYPES.includes(body.discountType as DiscountType)
        ? (body.discountType as DiscountType)
        : 'percent';
      const discountValue = Number(body.discountValue ?? 0);
      const taxRate = Number(body.taxRate ?? 0);
      const calc = computeQuoteTotals({
        items: body.items.map((it: Record<string, unknown>) => ({
          id: it.id ? String(it.id) : undefined,
          service_name: String(it.service_name || ''),
          description: it.description ? String(it.description) : '',
          quantity: Number(it.quantity ?? 1),
          unit_price: Number(it.unit_price ?? 0),
        })),
        discountType,
        discountValue,
        taxRate,
      });
      patch.items = calc.items;
      patch.subtotal = calc.subtotal;
      patch.discount_type = discountType;
      patch.discount_value = roundMoney(Math.max(0, discountValue));
      patch.discount_amount = calc.discountAmount;
      patch.tax_rate = roundMoney(Math.max(0, taxRate));
      patch.tax_amount = calc.taxAmount;
      patch.total = calc.total;
    }

    const res = await fetch(`${sb.url}/rest/v1/crm_quotes?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: makeHeaders(sb.serviceKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(patch),
    });
    if (!res.ok) return NextResponse.json({ error: await res.text() }, { status: 500 });
    const rows = await res.json();
    return NextResponse.json({ ok: true, quote: rows[0] });
  }

  if (resource === 'sale') {
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (
      body.projectStatus &&
      SALE_PROJECT_STATUSES.includes(body.projectStatus as (typeof SALE_PROJECT_STATUSES)[number])
    ) {
      patch.project_status = body.projectStatus;
    }
    if (body.advancePaid !== undefined && body.totalAmount !== undefined) {
      const tot = roundMoney(Number(body.totalAmount));
      const adv = roundMoney(Number(body.advancePaid));
      if (!Number.isFinite(tot) || tot < 0 || !Number.isFinite(adv) || adv < 0 || adv > tot) {
        return NextResponse.json(
          { error: 'Adelanto inválido respecto al importe total' },
          { status: 400 }
        );
      }
      patch.total_amount = tot;
      patch.advance_paid = adv;
      patch.pending_balance = roundMoney(Math.max(0, tot - adv));
    }
    if (body.startDate !== undefined) patch.start_date = body.startDate ? String(body.startDate) : null;
    if (body.estimatedDeliveryDate !== undefined) {
      patch.estimated_delivery_date = body.estimatedDeliveryDate
        ? String(body.estimatedDeliveryDate)
        : null;
    }
    if (body.paymentNotes !== undefined) {
      patch.payment_notes = body.paymentNotes ? String(body.paymentNotes).trim() : null;
    }

    const res = await fetch(`${sb.url}/rest/v1/crm_sales?id=eq.${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: makeHeaders(sb.serviceKey, { Prefer: 'return=representation' }),
      body: JSON.stringify(patch),
    });
    if (!res.ok) return NextResponse.json({ error: await res.text() }, { status: 500 });
    const rows = await res.json();
    return NextResponse.json({ ok: true, sale: rows[0] });
  }

  return NextResponse.json({ error: 'Unsupported resource' }, { status: 400 });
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

  if (!isValidUuid(id) || (resource !== 'quote' && resource !== 'sale')) {
    return NextResponse.json({ error: 'Valid resource and UUID id are required' }, { status: 400 });
  }

  const table = resource === 'quote' ? 'crm_quotes' : 'crm_sales';
  const res = await fetch(`${sb.url}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: makeHeaders(sb.serviceKey),
  });

  if (!res.ok) return NextResponse.json({ error: await res.text() }, { status: 500 });
  return NextResponse.json({ ok: true });
}
