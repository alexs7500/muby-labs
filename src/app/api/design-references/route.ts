import { NextResponse } from 'next/server';
import {
  DesignReference,
  VERIFIED_DESIGN_REFERENCES,
} from '@/lib/designReferences';

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !anonKey) {
    return NextResponse.json({
      source: 'curated',
      references: VERIFIED_DESIGN_REFERENCES,
    });
  }

  try {
    const res = await fetch(
      `${supabaseUrl}/rest/v1/design_references?select=*&published=eq.true&order=sort_order.asc,created_at.desc`,
      {
        headers: {
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
        },
        cache: 'no-store',
      }
    );

    if (!res.ok) {
      return NextResponse.json({
        source: 'curated',
        references: VERIFIED_DESIGN_REFERENCES,
      });
    }

    const rows = (await res.json()) as DesignReference[];
    if (!Array.isArray(rows) || rows.length === 0) {
      return NextResponse.json({
        source: 'curated',
        references: VERIFIED_DESIGN_REFERENCES,
      });
    }

    return NextResponse.json({
      source: 'supabase',
      references: rows,
    });
  } catch {
    return NextResponse.json({
      source: 'curated',
      references: VERIFIED_DESIGN_REFERENCES,
    });
  }
}
