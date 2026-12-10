import { CrmCurrency } from '@/lib/crm';

export const QUOTE_STATUSES = [
  'Borrador',
  'Enviada',
  'Aprobada',
  'Rechazada',
  'Vencida',
] as const;

export type QuoteStatus = (typeof QUOTE_STATUSES)[number];

export const DISCOUNT_TYPES = ['percent', 'fixed'] as const;
export type DiscountType = (typeof DISCOUNT_TYPES)[number];

export const SALE_PROJECT_STATUSES = [
  'Por iniciar',
  'En planificación',
  'En diseño',
  'En desarrollo',
  'En pruebas / QA',
  'Entregado',
  'En soporte',
] as const;

export type SaleProjectStatus = (typeof SALE_PROJECT_STATUSES)[number];

export const SERVICE_CATALOG_PRESETS = [
  'Página Web Corporativa',
  'Landing Page de Conversión',
  'Tienda Virtual / E-commerce',
  'Sistema de Inventario a Medida',
  'Sistema CRM / Gestión Comercial',
  'Sistema ERP / Operaciones',
  'Automatización de Procesos e Integraciones API',
  'Mantenimiento, Hosting y Soporte Mensual',
] as const;

export interface QuoteItem {
  id: string;
  service_name: string;
  description: string;
  quantity: number;
  unit_price: number;
  line_total: number;
}

export interface CrmQuoteRow {
  id: string;
  quote_number: string;
  client_id: string | null;
  opportunity_id: string | null;
  title: string;
  status: QuoteStatus;
  currency: CrmCurrency;
  items: QuoteItem[];
  subtotal: number;
  discount_type: DiscountType;
  discount_value: number;
  discount_amount: number;
  tax_rate: number;
  tax_amount: number;
  total: number;
  valid_until: string | null;
  commercial_terms: string | null;
  notes: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface CrmSaleRow {
  id: string;
  sale_code: string;
  quote_id: string | null;
  client_id: string | null;
  opportunity_id: string | null;
  project_name: string;
  service_category: string;
  country: string | null;
  total_amount: number;
  currency: CrmCurrency;
  advance_paid: number;
  pending_balance: number;
  sale_date: string;
  start_date: string | null;
  estimated_delivery_date: string | null;
  project_status: SaleProjectStatus;
  confirmed: boolean;
  payment_notes: string | null;
  created_at: string;
  updated_at: string;
}

export function roundMoney(n: number): number {
  return Math.round((Number.isFinite(n) ? n : 0) * 100) / 100;
}

export function computeQuoteTotals(input: {
  items: Array<{
    id?: string;
    service_name: string;
    description?: string;
    quantity: number;
    unit_price: number;
  }>;
  discountType: DiscountType;
  discountValue: number;
  taxRate: number;
}): {
  items: QuoteItem[];
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  total: number;
} {
  const sanitizedItems: QuoteItem[] = input.items
    .filter((item) => item.service_name.trim().length > 0)
    .map((item, idx) => {
      const qty = Math.max(0, Number(item.quantity) || 0);
      const price = Math.max(0, Number(item.unit_price) || 0);
      return {
        id: item.id || `item-${idx + 1}`,
        service_name: item.service_name.trim(),
        description: (item.description || '').trim(),
        quantity: qty,
        unit_price: roundMoney(price),
        line_total: roundMoney(qty * price),
      };
    });

  const subtotal = roundMoney(
    sanitizedItems.reduce((acc, item) => acc + item.line_total, 0)
  );

  const rawDiscount = Math.max(0, Number(input.discountValue) || 0);
  const discountAmount = roundMoney(
    input.discountType === 'percent'
      ? Math.min(subtotal, subtotal * (Math.min(rawDiscount, 100) / 100))
      : Math.min(subtotal, rawDiscount)
  );

  const taxableBase = Math.max(0, subtotal - discountAmount);
  const safeTaxRate = Math.min(100, Math.max(0, Number(input.taxRate) || 0));
  const taxAmount = roundMoney(taxableBase * (safeTaxRate / 100));
  const total = roundMoney(taxableBase + taxAmount);

  return {
    items: sanitizedItems,
    subtotal,
    discountAmount,
    taxAmount,
    total,
  };
}

export const QUOTE_STATUS_BADGE: Record<QuoteStatus, string> = {
  Borrador: 'bg-slate-100 text-slate-700 border-slate-200',
  Enviada: 'bg-sky-50 text-sky-800 border-sky-200',
  Aprobada: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  Rechazada: 'bg-rose-50 text-rose-800 border-rose-200',
  Vencida: 'bg-amber-50 text-amber-800 border-amber-200',
};

export const SALE_STATUS_BADGE: Record<SaleProjectStatus, string> = {
  'Por iniciar': 'bg-slate-100 text-slate-700 border-slate-200',
  'En planificación': 'bg-indigo-50 text-indigo-800 border-indigo-200',
  'En diseño': 'bg-violet-50 text-violet-800 border-violet-200',
  'En desarrollo': 'bg-blue-50 text-blue-800 border-blue-200',
  'En pruebas / QA': 'bg-amber-50 text-amber-800 border-amber-200',
  Entregado: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  'En soporte': 'bg-cyan-50 text-cyan-800 border-cyan-200',
};
