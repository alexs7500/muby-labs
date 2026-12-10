'use client';

import React, { useMemo, useState } from 'react';
import {
  BadgeDollarSign,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Plus,
  Receipt,
  Trash2,
  X,
} from 'lucide-react';
import {
  CRM_CURRENCIES,
  CrmClientRow,
  CrmCurrency,
  CrmOpportunityRow,
} from '@/lib/crm';
import {
  computeQuoteTotals,
  CrmQuoteRow,
  CrmSaleRow,
  DiscountType,
  QUOTE_STATUS_BADGE,
  QUOTE_STATUSES,
  QuoteStatus,
  roundMoney,
  SALE_PROJECT_STATUSES,
  SALE_STATUS_BADGE,
  SaleProjectStatus,
  SERVICE_CATALOG_PRESETS,
} from '@/lib/quotesSales';
import { downloadQuotePdf } from '@/lib/quotePdf';

interface QuotesAndSalesModuleProps {
  supabaseConfigured: boolean;
  quotesSalesReady: boolean;
  clients: CrmClientRow[];
  opportunities: CrmOpportunityRow[];
  quotes: CrmQuoteRow[];
  sales: CrmSaleRow[];
  onRefresh: () => Promise<void>;
  onFeedback: (msg: string) => void;
}

interface DraftItem {
  id: string;
  service_name: string;
  description: string;
  quantity: number;
  unit_price: number;
}

export function QuotesAndSalesModule({
  supabaseConfigured,
  quotesSalesReady,
  clients,
  opportunities,
  quotes,
  sales,
  onRefresh,
  onFeedback,
}: QuotesAndSalesModuleProps) {
  const [subTab, setSubTab] = useState<'quotes' | 'sales'>('quotes');
  const [busy, setBusy] = useState(false);

  // New Quote Form Modal
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [qTitle, setQTitle] = useState('');
  const [qClientId, setQClientId] = useState('');
  const [qOpportunityId, setQOpportunityId] = useState('');
  const [qCurrency, setQCurrency] = useState<CrmCurrency>('USD');
  const [qStatus, setQStatus] = useState<QuoteStatus>('Borrador');
  const [qDiscountType, setQDiscountType] = useState<DiscountType>('percent');
  const [qDiscountValue, setQDiscountValue] = useState('0');
  const [qTaxRate, setQTaxRate] = useState('0');
  const [qValidUntil, setQValidUntil] = useState('');
  const [qCommercialTerms, setQCommercialTerms] = useState(
    '50% de adelanto al iniciar el proyecto y 50% contra entrega final aprobada. Incluye garantía técnica por 30 días.'
  );
  const [qNotes, setQNotes] = useState('');
  const [qItems, setQItems] = useState<DraftItem[]>([
    {
      id: 'item-1',
      service_name: SERVICE_CATALOG_PRESETS[0],
      description: 'Diseño UI/UX responsive, optimización SEO técnica y despliegue.',
      quantity: 1,
      unit_price: 1200,
    },
  ]);

  // New Confirmed Sale Modal
  const [showSaleForm, setShowSaleForm] = useState(false);
  const [sQuoteId, setSQuoteId] = useState('');
  const [sClientId, setSClientId] = useState('');
  const [sOpportunityId, setSOpportunityId] = useState('');
  const [sProjectName, setSProjectName] = useState('');
  const [sServiceCategory, setSServiceCategory] = useState<string>(SERVICE_CATALOG_PRESETS[0]);
  const [sCountry, setSCountry] = useState('');
  const [sCurrency, setSCurrency] = useState<CrmCurrency>('USD');
  const [sTotalAmount, setSTotalAmount] = useState('');
  const [sAdvancePaid, setSAdvancePaid] = useState('0');
  const [sSaleDate, setSSaleDate] = useState('');
  const [sStartDate, setSStartDate] = useState('');
  const [sDeliveryDate, setSDeliveryDate] = useState('');
  const [sProjectStatus, setSProjectStatus] = useState<SaleProjectStatus>('Por iniciar');
  const [sPaymentNotes, setSPaymentNotes] = useState('');
  const [sConfirmed, setSConfirmed] = useState(false);

  // Payment Update Modal for an existing Sale
  const [editingSale, setEditingSale] = useState<CrmSaleRow | null>(null);
  const [editAdvance, setEditAdvance] = useState('');
  const [editPaymentNotes, setEditPaymentNotes] = useState('');

  const clientsMap = useMemo(() => {
    const map = new Map<string, CrmClientRow>();
    for (const c of clients) map.set(c.id, c);
    return map;
  }, [clients]);

  const oppsMap = useMemo(() => {
    const map = new Map<string, CrmOpportunityRow>();
    for (const o of opportunities) map.set(o.id, o);
    return map;
  }, [opportunities]);

  const liveTotals = useMemo(
    () =>
      computeQuoteTotals({
        items: qItems,
        discountType: qDiscountType,
        discountValue: Number(qDiscountValue) || 0,
        taxRate: Number(qTaxRate) || 0,
      }),
    [qItems, qDiscountType, qDiscountValue, qTaxRate]
  );

  const saleDraftBalance = useMemo(() => {
    const tot = Number(sTotalAmount) || 0;
    const adv = Number(sAdvancePaid) || 0;
    return roundMoney(Math.max(0, tot - adv));
  }, [sTotalAmount, sAdvancePaid]);

  const summary = useMemo(() => {
    const approvedQuotes = quotes.filter((q) => q.status === 'Aprobada').length;
    const usdSales = sales.filter((s) => s.currency === 'USD');
    const totalUsd = roundMoney(usdSales.reduce((acc, s) => acc + Number(s.total_amount || 0), 0));
    const advanceUsd = roundMoney(
      usdSales.reduce((acc, s) => acc + Number(s.advance_paid || 0), 0)
    );
    const pendingUsd = roundMoney(
      usdSales.reduce((acc, s) => acc + Number(s.pending_balance || 0), 0)
    );
    return {
      quotesCount: quotes.length,
      approvedQuotes,
      salesCount: sales.length,
      totalUsd,
      advanceUsd,
      pendingUsd,
    };
  }, [quotes, sales]);

  const callQuotesSalesApi = async (
    method: 'POST' | 'PATCH' | 'DELETE',
    bodyOrQuery: Record<string, unknown> | string
  ) => {
    setBusy(true);
    try {
      const res =
        typeof bodyOrQuery === 'string'
          ? await fetch(`/api/admin/quotes-sales?${bodyOrQuery}`, { method })
          : await fetch('/api/admin/quotes-sales', {
              method,
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(bodyOrQuery),
            });
      const data = await res.json();
      if (!res.ok) {
        onFeedback(data.error || 'Error procesando cotización o venta.');
        return false;
      }
      await onRefresh();
      return true;
    } finally {
      setBusy(false);
    }
  };

  const handleAddItemRow = () => {
    setQItems((prev) => [
      ...prev,
      {
        id: `item-${prev.length + 1}`,
        service_name: SERVICE_CATALOG_PRESETS[1],
        description: '',
        quantity: 1,
        unit_price: 500,
      },
    ]);
  };

  const handleUpdateItem = (idx: number, patch: Partial<DraftItem>) => {
    setQItems((prev) => prev.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  };

  const handleRemoveItem = (idx: number) => {
    setQItems((prev) => (prev.length > 1 ? prev.filter((_, i) => i !== idx) : prev));
  };

  const handleCreateQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qTitle.trim() || liveTotals.items.length === 0) return;

    const ok = await callQuotesSalesApi('POST', {
      resource: 'quote',
      title: qTitle.trim(),
      clientId: qClientId || null,
      opportunityId: qOpportunityId || null,
      currency: qCurrency,
      status: qStatus,
      items: qItems,
      discountType: qDiscountType,
      discountValue: Number(qDiscountValue) || 0,
      taxRate: Number(qTaxRate) || 0,
      validUntil: qValidUntil || null,
      commercialTerms: qCommercialTerms.trim() || null,
      notes: qNotes.trim() || null,
    });
    if (ok) {
      setShowQuoteForm(false);
      setQTitle('');
      setQNotes('');
      onFeedback('Cotización guardada correctamente.');
    }
  };

  const handleQuoteStatusChange = async (quoteId: string, status: QuoteStatus) => {
    const ok = await callQuotesSalesApi('PATCH', {
      resource: 'quote',
      id: quoteId,
      status,
    });
    if (ok) {
      onFeedback(`Estado de cotización actualizado a "${status}".`);
    }
  };

  const openConfirmedSaleFromQuote = (quote: CrmQuoteRow) => {
    const client = quote.client_id ? clientsMap.get(quote.client_id) : undefined;
    setSQuoteId(quote.id);
    setSClientId(quote.client_id || '');
    setSOpportunityId(quote.opportunity_id || '');
    setSProjectName(quote.title);
    setSServiceCategory(quote.items[0]?.service_name || SERVICE_CATALOG_PRESETS[0]);
    setSCountry(client?.country || '');
    setSCurrency(quote.currency);
    setSTotalAmount(String(quote.total));
    setSAdvancePaid(String(roundMoney(quote.total * 0.5)));
    setSConfirmed(false);
    setShowSaleForm(true);
  };

  const handleCreateSale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sConfirmed) {
      onFeedback('Marca la confirmación de la venta antes de registrarla.');
      return;
    }

    const ok = await callQuotesSalesApi('POST', {
      resource: 'sale',
      confirmed: true,
      quoteId: sQuoteId || null,
      clientId: sClientId || null,
      opportunityId: sOpportunityId || null,
      projectName: sProjectName.trim(),
      serviceCategory: sServiceCategory.trim(),
      country: sCountry.trim() || null,
      currency: sCurrency,
      totalAmount: Number(sTotalAmount) || 0,
      advancePaid: Number(sAdvancePaid) || 0,
      saleDate: sSaleDate || undefined,
      startDate: sStartDate || null,
      estimatedDeliveryDate: sDeliveryDate || null,
      projectStatus: sProjectStatus,
      paymentNotes: sPaymentNotes.trim() || null,
    });
    if (ok) {
      setShowSaleForm(false);
      setSQuoteId('');
      setSProjectName('');
      setSTotalAmount('');
      setSAdvancePaid('0');
      setSPaymentNotes('');
      setSConfirmed(false);
      setSubTab('sales');
      onFeedback('Venta confirmada registrada correctamente.');
    }
  };

  const handleUpdateSaleStatus = async (saleId: string, projectStatus: SaleProjectStatus) => {
    const ok = await callQuotesSalesApi('PATCH', {
      resource: 'sale',
      id: saleId,
      projectStatus,
    });
    if (ok) onFeedback(`Estado del proyecto actualizado a "${projectStatus}".`);
  };

  const handleSaveSalePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSale) return;
    const ok = await callQuotesSalesApi('PATCH', {
      resource: 'sale',
      id: editingSale.id,
      totalAmount: editingSale.total_amount,
      advancePaid: Number(editAdvance) || 0,
      paymentNotes: editPaymentNotes.trim() || null,
    });
    if (ok) {
      setEditingSale(null);
      onFeedback('Adelanto y saldo actualizado.');
    }
  };

  return (
    <div className="space-y-6">
      {supabaseConfigured && !quotesSalesReady && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
          <strong>Tablas de Cotizaciones y Ventas pendientes en Supabase:</strong> Ejecuta{' '}
          <code>supabase/migrations/005_quotes_and_sales.sql</code> en Supabase SQL Editor.
        </div>
      )}

      {/* Real KPI Summary */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Cotizaciones Emitidas', value: String(summary.quotesCount) },
          { label: 'Cotizaciones Aprobadas', value: String(summary.approvedQuotes) },
          { label: 'Ventas Confirmadas', value: String(summary.salesCount) },
          {
            label: 'Ingresos Contratados (USD)',
            value: `$${summary.totalUsd.toLocaleString()}`,
          },
          {
            label: 'Saldo por Cobrar (USD)',
            value: `$${summary.pendingUsd.toLocaleString()}`,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {kpi.label}
            </span>
            <span className="text-xl font-extrabold text-[#101827] mt-1">{kpi.value}</span>
          </div>
        ))}
      </div>

      {/* Sub-navigation + Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSubTab('quotes')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              subTab === 'quotes'
                ? 'bg-[#101827] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Cotizaciones ({quotes.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('sales')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
              subTab === 'sales'
                ? 'bg-[#101827] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BadgeDollarSign className="w-3.5 h-3.5" />
            <span>Ventas Confirmadas ({sales.length})</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowQuoteForm(true)}
            disabled={!supabaseConfigured}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nueva Cotización</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSQuoteId('');
              setSConfirmed(false);
              setShowSaleForm(true);
            }}
            disabled={!supabaseConfigured}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>Registrar Venta Confirmada</span>
          </button>
        </div>
      </div>

      {/* TAB 1: QUOTES */}
      {subTab === 'quotes' && (
        <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
          {quotes.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No hay cotizaciones registradas todavía. Crea la primera para generar su PDF comercial.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                <tr>
                  <th className="px-4 py-3">N° / Título</th>
                  <th className="px-4 py-3">Cliente / Oportunidad</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Vigencia</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {quotes.map((q) => {
                  const client = q.client_id ? clientsMap.get(q.client_id) : undefined;
                  const opp = q.opportunity_id ? oppsMap.get(q.opportunity_id) : undefined;
                  return (
                    <tr key={q.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="font-mono font-bold text-[#2563EB]">{q.quote_number}</div>
                        <div className="font-bold text-[#101827]">{q.title}</div>
                        <div className="text-[11px] text-slate-500">
                          {q.items.length} concepto(s)
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-800">
                          {client ? client.full_name : 'Sin cliente'}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {opp ? opp.title : 'Sin oportunidad vinculada'}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-extrabold text-[#101827]">
                        {q.currency} {Number(q.total).toLocaleString()}
                        {Number(q.discount_amount) > 0 && (
                          <span className="block text-[10px] font-normal text-slate-500">
                            Desc: -{q.currency} {Number(q.discount_amount).toLocaleString()}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{q.valid_until || '—'}</td>
                      <td className="px-4 py-3">
                        <select
                          value={q.status}
                          disabled={busy}
                          onChange={(e) =>
                            void handleQuoteStatusChange(q.id, e.target.value as QuoteStatus)
                          }
                          className={`px-2 py-1 rounded-md border text-[11px] font-bold ${QUOTE_STATUS_BADGE[q.status]}`}
                        >
                          {QUOTE_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => void downloadQuotePdf(q, client, opp)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#101827] text-white font-semibold hover:bg-slate-800 cursor-pointer"
                            title="Descargar PDF Profesional"
                          >
                            <Download className="w-3 h-3" />
                            <span>PDF</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => openConfirmedSaleFromQuote(q)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold hover:bg-emerald-100 cursor-pointer"
                            title="Registrar Venta Confirmada desde esta cotización"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Confirmar Venta</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void callQuotesSalesApi(
                                'DELETE',
                                `resource=quote&id=${encodeURIComponent(q.id)}`
                              )
                            }
                            className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                            title="Eliminar cotización"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* TAB 2: CONFIRMED SALES */}
      {subTab === 'sales' && (
        <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
          {sales.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No hay ventas confirmadas registradas todavía.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                <tr>
                  <th className="px-4 py-3">Código / Proyecto</th>
                  <th className="px-4 py-3">Cliente / País</th>
                  <th className="px-4 py-3">Importe / Adelanto / Saldo</th>
                  <th className="px-4 py-3">Fechas</th>
                  <th className="px-4 py-3">Estado del Proyecto</th>
                  <th className="px-4 py-3 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sales.map((s) => {
                  const client = s.client_id ? clientsMap.get(s.client_id) : undefined;
                  return (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="font-mono font-bold text-emerald-700">{s.sale_code}</div>
                        <div className="font-bold text-[#101827]">{s.project_name}</div>
                        <div className="text-[11px] text-slate-500">{s.service_category}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-800">
                          {client ? client.full_name : 'Cliente directo'}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {s.country || client?.country || '—'}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-extrabold text-[#101827]">
                          Total: {s.currency} {Number(s.total_amount).toLocaleString()}
                        </div>
                        <div className="text-[11px] text-emerald-700 font-semibold">
                          Adelanto: {s.currency} {Number(s.advance_paid).toLocaleString()}
                        </div>
                        <div className="text-[11px] text-amber-700 font-semibold">
                          Saldo: {s.currency} {Number(s.pending_balance).toLocaleString()}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-slate-600 space-y-0.5">
                        <div>Venta: {s.sale_date}</div>
                        {s.start_date && <div>Inicio: {s.start_date}</div>}
                        {s.estimated_delivery_date && (
                          <div>Entrega Est.: {s.estimated_delivery_date}</div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={s.project_status}
                          disabled={busy}
                          onChange={(e) =>
                            void handleUpdateSaleStatus(
                              s.id,
                              e.target.value as SaleProjectStatus
                            )
                          }
                          className={`px-2 py-1 rounded-md border text-[11px] font-bold ${SALE_STATUS_BADGE[s.project_status]}`}
                        >
                          {SALE_PROJECT_STATUSES.map((ps) => (
                            <option key={ps} value={ps}>
                              {ps}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingSale(s);
                              setEditAdvance(String(s.advance_paid));
                              setEditPaymentNotes(s.payment_notes || '');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                          >
                            Abonar
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              void callQuotesSalesApi(
                                'DELETE',
                                `resource=sale&id=${encodeURIComponent(s.id)}`
                              )
                            }
                            className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                            title="Eliminar venta"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* MODAL: NEW QUOTE */}
      {showQuoteForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleCreateQuote}
            className="w-full max-w-3xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4 text-xs my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-[#101827]">
                Crear Cotización Comercial
              </h3>
              <button
                type="button"
                onClick={() => setShowQuoteForm(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Título del proyecto / cotización *
                </label>
                <input
                  type="text"
                  required
                  value={qTitle}
                  onChange={(e) => setQTitle(e.target.value)}
                  placeholder="Ej: Plataforma Web + Sistema de Reservas"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Estado</label>
                <select
                  value={qStatus}
                  onChange={(e) => setQStatus(e.target.value as QuoteStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {QUOTE_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Cliente</label>
                <select
                  value={qClientId}
                  onChange={(e) => setQClientId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="">-- Sin cliente --</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.full_name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Oportunidad CRM</label>
                <select
                  value={qOpportunityId}
                  onChange={(e) => setQOpportunityId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="">-- Ninguna --</option>
                  {opportunities.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Moneda</label>
                <select
                  value={qCurrency}
                  onChange={(e) => setQCurrency(e.target.value as CrmCurrency)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CRM_CURRENCIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Vigencia hasta</label>
                <input
                  type="date"
                  value={qValidUntil}
                  onChange={(e) => setQValidUntil(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            {/* Services / Line Items */}
            <div className="space-y-2 border-t border-slate-200 pt-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#101827]">Servicios y Conceptos</span>
                <button
                  type="button"
                  onClick={handleAddItemRow}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 text-[#2563EB] font-bold hover:bg-blue-100 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Agregar Servicio</span>
                </button>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {qItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-12 gap-2 items-start bg-[#F8FAFC] p-2.5 rounded-xl border border-slate-200"
                  >
                    <div className="col-span-12 sm:col-span-5 space-y-1">
                      <select
                        value={
                          SERVICE_CATALOG_PRESETS.includes(
                            item.service_name as (typeof SERVICE_CATALOG_PRESETS)[number]
                          )
                            ? item.service_name
                            : '__custom__'
                        }
                        onChange={(e) => {
                          if (e.target.value !== '__custom__') {
                            handleUpdateItem(idx, { service_name: e.target.value });
                          }
                        }}
                        className="w-full px-2 py-1.5 rounded border border-slate-300 bg-white font-semibold"
                      >
                        {SERVICE_CATALOG_PRESETS.map((svc) => (
                          <option key={svc} value={svc}>
                            {svc}
                          </option>
                        ))}
                        <option value="__custom__">Personalizado...</option>
                      </select>
                      <input
                        type="text"
                        value={item.service_name}
                        onChange={(e) => handleUpdateItem(idx, { service_name: e.target.value })}
                        placeholder="Nombre del servicio"
                        className="w-full px-2 py-1 rounded border border-slate-200 bg-white"
                      />
                    </div>
                    <div className="col-span-12 sm:col-span-3">
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => handleUpdateItem(idx, { description: e.target.value })}
                        placeholder="Alcance / detalle"
                        className="w-full px-2 py-1.5 rounded border border-slate-300 bg-white"
                      />
                    </div>
                    <div className="col-span-4 sm:col-span-1">
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          handleUpdateItem(idx, { quantity: Number(e.target.value) || 1 })
                        }
                        placeholder="Cant."
                        className="w-full px-2 py-1.5 rounded border border-slate-300 bg-white"
                      />
                    </div>
                    <div className="col-span-6 sm:col-span-2">
                      <input
                        type="number"
                        min={0}
                        step="0.01"
                        value={item.unit_price}
                        onChange={(e) =>
                          handleUpdateItem(idx, { unit_price: Number(e.target.value) || 0 })
                        }
                        placeholder="Precio"
                        className="w-full px-2 py-1.5 rounded border border-slate-300 bg-white"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1 flex justify-end pt-1">
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(idx)}
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Discounts, Taxes & Computed Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-2 border-t border-slate-200">
              <div className="sm:col-span-7 space-y-2">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Tipo Desc.</label>
                    <select
                      value={qDiscountType}
                      onChange={(e) => setQDiscountType(e.target.value as DiscountType)}
                      className="w-full px-2 py-1.5 rounded border border-slate-300 bg-white"
                    >
                      <option value="percent">Porcentaje (%)</option>
                      <option value="fixed">Monto fijo</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Descuento</label>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      value={qDiscountValue}
                      onChange={(e) => setQDiscountValue(e.target.value)}
                      className="w-full px-2 py-1.5 rounded border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Impuesto (%)</label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      step="0.1"
                      value={qTaxRate}
                      onChange={(e) => setQTaxRate(e.target.value)}
                      className="w-full px-2 py-1.5 rounded border border-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Condiciones comerciales
                  </label>
                  <textarea
                    rows={2}
                    value={qCommercialTerms}
                    onChange={(e) => setQCommercialTerms(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded border border-slate-300"
                  />
                </div>
              </div>

              <div className="sm:col-span-5 rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-1.5">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal:</span>
                  <span>
                    {qCurrency} {liveTotals.subtotal.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Descuento:</span>
                  <span>
                    - {qCurrency} {liveTotals.discountAmount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Impuestos ({qTaxRate || 0}%):</span>
                  <span>
                    {qCurrency} {liveTotals.taxAmount.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-[#2563EB]">
                  <span>TOTAL:</span>
                  <span>
                    {qCurrency} {liveTotals.total.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowQuoteForm(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold cursor-pointer"
              >
                Guardar Cotización
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: NEW CONFIRMED SALE */}
      {showSaleForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleCreateSale}
            className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4 text-xs my-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-[#101827]">
                Registrar Venta Confirmada
              </h3>
              <button
                type="button"
                onClick={() => setShowSaleForm(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Proyecto contratado *
              </label>
              <input
                type="text"
                required
                value={sProjectName}
                onChange={(e) => setSProjectName(e.target.value)}
                placeholder="Ej: Sistema ERP + Portal Corporativo"
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Cliente</label>
                <select
                  value={sClientId}
                  onChange={(e) => setSClientId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="">-- Seleccionar --</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.full_name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Servicio</label>
                <select
                  value={sServiceCategory}
                  onChange={(e) => setSServiceCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {SERVICE_CATALOG_PRESETS.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">País</label>
                <input
                  type="text"
                  value={sCountry}
                  onChange={(e) => setSCountry(e.target.value)}
                  placeholder="Ej: Perú, México..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Moneda</label>
                <select
                  value={sCurrency}
                  onChange={(e) => setSCurrency(e.target.value as CrmCurrency)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CRM_CURRENCIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Importe Total *</label>
                <input
                  type="number"
                  required
                  min={1}
                  step="0.01"
                  value={sTotalAmount}
                  onChange={(e) => setSTotalAmount(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Adelanto *</label>
                <input
                  type="number"
                  required
                  min={0}
                  step="0.01"
                  value={sAdvancePaid}
                  onChange={(e) => setSAdvancePaid(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Saldo pendiente</label>
                <div className="px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 font-extrabold text-amber-800">
                  {sCurrency} {saleDraftBalance.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Fecha de venta</label>
                <input
                  type="date"
                  value={sSaleDate}
                  onChange={(e) => setSSaleDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Inicio proyecto</label>
                <input
                  type="date"
                  value={sStartDate}
                  onChange={(e) => setSStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Entrega estimada</label>
                <input
                  type="date"
                  value={sDeliveryDate}
                  onChange={(e) => setSDeliveryDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Estado del proyecto
                </label>
                <select
                  value={sProjectStatus}
                  onChange={(e) => setSProjectStatus(e.target.value as SaleProjectStatus)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {SALE_PROJECT_STATUSES.map((ps) => (
                    <option key={ps} value={ps}>
                      {ps}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notas de pago</label>
                <input
                  type="text"
                  value={sPaymentNotes}
                  onChange={(e) => setSPaymentNotes(e.target.value)}
                  placeholder="Ej: Transferencia BCP / Stripe"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 cursor-pointer">
              <input
                type="checkbox"
                checked={sConfirmed}
                onChange={(e) => setSConfirmed(e.target.checked)}
                className="mt-0.5"
              />
              <span className="font-semibold text-emerald-900">
                Confirmo que esta es una venta formalmente aprobada / contratada (solo se registran
                ventas confirmadas).
              </span>
            </label>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowSaleForm(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={busy || !sConfirmed}
                className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold cursor-pointer"
              >
                Registrar Venta Confirmada
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: UPDATE ADVANCE PAYMENT */}
      {editingSale && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSalePayment}
            className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-sm font-extrabold text-[#101827]">
                Actualizar Cobro — {editingSale.sale_code}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSale(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-slate-600">
              Importe contratado:{' '}
              <strong>
                {editingSale.currency} {Number(editingSale.total_amount).toLocaleString()}
              </strong>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Total abonado / adelanto acumulado
              </label>
              <input
                type="number"
                min={0}
                max={editingSale.total_amount}
                step="0.01"
                value={editAdvance}
                onChange={(e) => setEditAdvance(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Notas de pago</label>
              <input
                type="text"
                value={editPaymentNotes}
                onChange={(e) => setEditPaymentNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSale(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-4 py-2 rounded-lg bg-[#2563EB] text-white font-bold cursor-pointer"
              >
                Guardar Pago
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
