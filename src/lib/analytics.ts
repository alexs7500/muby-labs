import { CRM_STAGES, CrmClientRow, CrmCurrency, CrmOpportunityRow } from '@/lib/crm';
import { CrmQuoteRow, CrmSaleRow, roundMoney } from '@/lib/quotesSales';

export interface AnalyticsLeadInput {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  country: string;
  service: string;
  estimated_budget: string;
  status: string;
  request_source?: string | null;
  created_at: string;
}

export interface CurrencyRevenueSummary {
  currency: CrmCurrency;
  salesCount: number;
  totalAmount: number;
  advancePaid: number;
  pendingBalance: number;
}

export interface BreakdownBucket {
  label: string;
  count: number;
  totalUsd: number;
  totalPen: number;
  totalEur: number;
}

export interface MonthlyBucket {
  month: string; // YYYY-MM
  leadsCount: number;
  salesCount: number;
}

export interface ExecutiveMetricsReport {
  totalLeads: number;
  prospectClients: number;
  activeClients: number;
  totalQuotes: number;
  approvedQuotes: number;
  contractedProjects: number;
  confirmedSalesCount: number;
  openOpportunities: number;
  wonOpportunities: number;
  totalOpportunities: number;
  opportunityWinRatePct: number;
  leadToSaleRatePct: number;
  revenueByCurrency: CurrencyRevenueSummary[];
  salesByCountry: BreakdownBucket[];
  salesByService: BreakdownBucket[];
  prospectsAndSalesByMonth: MonthlyBucket[];
  opportunitiesByStage: Array<{ stage: string; count: number; estimatedUsd: number }>;
}

function inDateRange(dateStr: string | null | undefined, fromDate: string, toDate: string): boolean {
  if (!dateStr) return true;
  const isoDay = dateStr.slice(0, 10);
  if (fromDate && isoDay < fromDate) return false;
  if (toDate && isoDay > toDate) return false;
  return true;
}

export function computeExecutiveReport(params: {
  leads: AnalyticsLeadInput[];
  clients: CrmClientRow[];
  opportunities: CrmOpportunityRow[];
  quotes: CrmQuoteRow[];
  sales: CrmSaleRow[];
  fromDate?: string;
  toDate?: string;
}): ExecutiveMetricsReport {
  const fromDate = params.fromDate || '';
  const toDate = params.toDate || '';

  const leads = params.leads.filter((l) => inDateRange(l.created_at, fromDate, toDate));
  const clients = params.clients.filter((c) => inDateRange(c.created_at, fromDate, toDate));
  const opportunities = params.opportunities.filter((o) =>
    inDateRange(o.created_at, fromDate, toDate)
  );
  const quotes = params.quotes.filter((q) => inDateRange(q.created_at, fromDate, toDate));
  const sales = params.sales.filter(
    (s) => s.confirmed !== false && inDateRange(s.sale_date || s.created_at, fromDate, toDate)
  );

  const clientCountryMap = new Map<string, string>();
  for (const c of params.clients) {
    if (c.country) clientCountryMap.set(c.id, c.country);
  }

  const currencies: CrmCurrency[] = ['USD', 'PEN', 'EUR'];
  const revenueByCurrency: CurrencyRevenueSummary[] = currencies.map((cur) => {
    const matching = sales.filter((s) => s.currency === cur);
    return {
      currency: cur,
      salesCount: matching.length,
      totalAmount: roundMoney(matching.reduce((acc, s) => acc + Number(s.total_amount || 0), 0)),
      advancePaid: roundMoney(matching.reduce((acc, s) => acc + Number(s.advance_paid || 0), 0)),
      pendingBalance: roundMoney(
        matching.reduce((acc, s) => acc + Number(s.pending_balance || 0), 0)
      ),
    };
  });

  const accumulateBucket = (
    map: Map<string, BreakdownBucket>,
    key: string,
    sale: CrmSaleRow
  ) => {
    const cleanKey = key.trim() || 'Sin especificar';
    const existing = map.get(cleanKey) || {
      label: cleanKey,
      count: 0,
      totalUsd: 0,
      totalPen: 0,
      totalEur: 0,
    };
    existing.count += 1;
    const amt = Number(sale.total_amount || 0);
    if (sale.currency === 'USD') existing.totalUsd = roundMoney(existing.totalUsd + amt);
    if (sale.currency === 'PEN') existing.totalPen = roundMoney(existing.totalPen + amt);
    if (sale.currency === 'EUR') existing.totalEur = roundMoney(existing.totalEur + amt);
    map.set(cleanKey, existing);
  };

  const countryMap = new Map<string, BreakdownBucket>();
  const serviceMap = new Map<string, BreakdownBucket>();
  for (const sale of sales) {
    const country =
      sale.country || (sale.client_id ? clientCountryMap.get(sale.client_id) : undefined) || 'Sin país';
    accumulateBucket(countryMap, country, sale);
    accumulateBucket(serviceMap, sale.service_category || 'Otro', sale);
  }

  const sortBuckets = (map: Map<string, BreakdownBucket>) =>
    Array.from(map.values()).sort(
      (a, b) =>
        b.count - a.count || b.totalUsd - a.totalUsd || b.totalPen - a.totalPen
    );

  const monthMap = new Map<string, MonthlyBucket>();
  for (const lead of leads) {
    const month = (lead.created_at || '').slice(0, 7);
    if (!month) continue;
    const cur = monthMap.get(month) || { month, leadsCount: 0, salesCount: 0 };
    cur.leadsCount += 1;
    monthMap.set(month, cur);
  }
  for (const sale of sales) {
    const month = (sale.sale_date || sale.created_at || '').slice(0, 7);
    if (!month) continue;
    const cur = monthMap.get(month) || { month, leadsCount: 0, salesCount: 0 };
    cur.salesCount += 1;
    monthMap.set(month, cur);
  }
  const prospectsAndSalesByMonth = Array.from(monthMap.values()).sort((a, b) =>
    a.month.localeCompare(b.month)
  );

  const opportunitiesByStage = CRM_STAGES.map((stage) => {
    const stageOpps = opportunities.filter((o) => o.stage === stage);
    const estimatedUsd = roundMoney(
      stageOpps
        .filter((o) => o.currency === 'USD')
        .reduce((acc, o) => acc + Number(o.estimated_value || 0), 0)
    );
    return { stage, count: stageOpps.length, estimatedUsd };
  });

  const openOpportunities = opportunities.filter(
    (o) => o.stage !== 'Ganado' && o.stage !== 'Perdido'
  ).length;
  const wonOpportunities = opportunities.filter((o) => o.stage === 'Ganado').length;
  const totalOpportunities = opportunities.length;

  const opportunityWinRatePct =
    totalOpportunities > 0
      ? Math.round((wonOpportunities / totalOpportunities) * 1000) / 10
      : 0;

  const leadToSaleRatePct =
    leads.length > 0 ? Math.round((sales.length / leads.length) * 1000) / 10 : 0;

  return {
    totalLeads: leads.length,
    prospectClients: clients.filter((c) => c.client_type === 'Prospect').length,
    activeClients: clients.filter((c) => c.client_type === 'Active Client').length,
    totalQuotes: quotes.length,
    approvedQuotes: quotes.filter((q) => q.status === 'Aprobada').length,
    contractedProjects: sales.length,
    confirmedSalesCount: sales.length,
    openOpportunities,
    wonOpportunities,
    totalOpportunities,
    opportunityWinRatePct,
    leadToSaleRatePct,
    revenueByCurrency,
    salesByCountry: sortBuckets(countryMap),
    salesByService: sortBuckets(serviceMap),
    prospectsAndSalesByMonth,
    opportunitiesByStage,
  };
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvContent(headers: string[], rows: Array<Array<unknown>>): string {
  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) => row.map(escapeCsvCell).join(',')),
  ];
  return `\uFEFF${lines.join('\r\n')}`;
}

export function downloadCsvFile(filename: string, csvContent: string): void {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
