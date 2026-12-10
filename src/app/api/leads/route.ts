import { NextResponse } from 'next/server';
import { getServerIntegrationStatus } from '@/lib/config';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`leads:${ip}`, 5, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: 'Too many requests. Please wait before submitting again.',
      },
      {
        status: 429,
        headers: { 'Retry-After': String(limit.retryAfterSeconds) },
      }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  // Anti-spam honeypot & fast-bot timing verification
  if (typeof body.website_url === 'string' && body.website_url.trim().length > 0) {
    return NextResponse.json({ error: 'Spam check failed' }, { status: 400 });
  }
  if (typeof body.startedAt === 'number' && Date.now() - body.startedAt < 800) {
    return NextResponse.json({ error: 'Submission too fast' }, { status: 400 });
  }

  const fullName = String(body.fullName || '').trim();
  const businessName = String(body.businessName || '').trim();
  const email = String(body.email || '').trim();
  const country = String(body.country || '').trim();
  const phone = String(body.phone || '').trim();
  const service = String(body.service || '').trim();
  const projectDescription = String(body.projectDescription || '').trim();
  const estimatedBudget = String(body.estimatedBudget || '').trim();
  const contactMethod = String(body.contactMethod || '').trim();
  const language = body.language === 'es' ? 'es' : 'en';

  if (
    !fullName ||
    !businessName ||
    !email ||
    !country ||
    !phone ||
    !service ||
    !estimatedBudget ||
    !contactMethod
  ) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
  }

  if (projectDescription.length < 20 || projectDescription.length > 4000) {
    return NextResponse.json(
      { error: 'Project description must be between 20 and 4000 characters' },
      { status: 400 }
    );
  }

  const statusInfo = getServerIntegrationStatus();
  const missingIntegrations: string[] = [];
  let savedToSupabase = false;
  let emailSent = false;

  // 1. Persist to Supabase PostgreSQL if configured
  if (statusInfo.hasSupabase) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    try {
      const sbRes = await fetch(`${supabaseUrl}/rest/v1/leads`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          full_name: fullName,
          business_name: businessName,
          email,
          country,
          phone,
          service,
          project_description: projectDescription,
          estimated_budget: estimatedBudget,
          contact_method: contactMethod,
          language,
          status: 'New',
        }),
      });

      if (sbRes.ok) {
        savedToSupabase = true;
      } else {
        missingIntegrations.push('Supabase insert failed (verify schema.sql and keys)');
      }
    } catch {
      missingIntegrations.push('Supabase network error');
    }
  } else {
    missingIntegrations.push(
      'Supabase not configured (set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY)'
    );
  }

  // 2. Send Transactional Notification via Resend if configured
  if (statusInfo.hasResend) {
    const resendKey = process.env.RESEND_API_KEY!;
    const toEmail = process.env.CONTACT_NOTIFICATION_EMAIL!;
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'MUBY LABS <notifications@mubylabs.com>';

    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${resendKey}`,
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[MUBY LABS Lead] ${service} — ${businessName} (${country})`,
          html: `
            <h2>New Project Inquiry (${escapeHtml(language.toUpperCase())})</h2>
            <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Business:</strong> ${escapeHtml(businessName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Country:</strong> ${escapeHtml(country)}</p>
            <p><strong>Phone / WhatsApp:</strong> ${escapeHtml(phone)}</p>
            <p><strong>Service:</strong> ${escapeHtml(service)}</p>
            <p><strong>Budget:</strong> ${escapeHtml(estimatedBudget)}</p>
            <p><strong>Preferred Contact:</strong> ${escapeHtml(contactMethod)}</p>
            <hr />
            <p><strong>Project Description:</strong></p>
            <p>${escapeHtml(projectDescription).replace(/\n/g, '<br/>')}</p>
          `,
        }),
      });

      if (emailRes.ok) {
        emailSent = true;
      } else {
        missingIntegrations.push('Resend API delivery failed (check RESEND_API_KEY / sender domain)');
      }
    } catch {
      missingIntegrations.push('Resend network error');
    }
  } else {
    missingIntegrations.push(
      'Resend not configured (set RESEND_API_KEY and CONTACT_NOTIFICATION_EMAIL)'
    );
  }

  return NextResponse.json(
    {
      ok: true,
      savedToSupabase,
      emailSent,
      missingIntegrations,
    },
    { status: 201 }
  );
}
