import { NextResponse } from 'next/server';

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    return NextResponse.json({ settings: {} });
  }

  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/site_settings?select=key,value_en,value_es`, {
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
      },
      cache: 'no-store',
    });

    if (!res.ok) {
      return NextResponse.json({ settings: {} });
    }

    const rows = (await res.json()) as {
      key: string;
      value_en: string | null;
      value_es: string | null;
    }[];

    const settings: Record<string, { en?: string; es?: string }> = {};
    for (const r of rows) {
      settings[r.key] = {
        en: r.value_en || undefined,
        es: r.value_es || undefined,
      };
    }

    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ settings: {} });
  }
}
