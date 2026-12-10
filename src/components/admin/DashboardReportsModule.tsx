'use client';

import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Download,
  Filter,
  Globe2,
  Layers,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  AnalyticsLeadInput,
  buildCsvContent,
  computeExecutiveReport,
  downloadCsvFile,
} from '@/lib/analytics';
import { CrmClientRow, CrmOpportunityRow } from '@/lib/crm';
import { CrmQuoteRow, CrmSaleRow } from '@/lib/quotesSales';

interface DashboardReportsModuleProps {
  supabaseConfigured: boolean;
  leads: AnalyticsLeadInput[];
  clients: CrmClientRow[];
  opportunities: CrmOpportunityRow[];
  quotes: CrmQuoteRow[];
  sales: CrmSaleRow[];
}

export function DashboardReportsModule({
  supabaseConfigured,
  leads,
  clients,
  opportunities,
  quotes,
  sales,
}: DashboardReportsModuleProps) {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');

  const report = useMemo(
    () =>
      computeExecutiveReport({
        leads,
        clients,
        opportunities,
        quotes,
        sales,
        fromDate,
        toDate,
      }),
    [leads, clients, opportunities, quotes, sales, fromDate, toDate]
  );

  const maxMonthlyLeads = useMemo(
    () => Math.max(1, ...report.prospectsAndSalesByMonth.map((m) => m.leadsCount)),
    [report.prospectsAndSalesByMonth]
  );

  const maxCountryCount = useMemo(
    () => Math.max(1, ...report.salesByCountry.map((b) => b.count)),
    [report.salesByCountry]
  );

  const maxServiceCount = useMemo(
    () => Math.max(1, ...report.salesByService.map((b) => b.count)),
    [report.salesByService]
  );

  const maxStageCount = useMemo(
    () => Math.max(1, ...report.opportunitiesByStage.map((s) => s.count)),
    [report.opportunitiesByStage]
  );

  const handleExportSummaryCsv = () => {
    const rows: Array<Array<unknown>> = [
      ['Solicitudes / Prospectos Web', report.totalLeads],
      ['Clientes Clasificados como Prospecto', report.prospectClients],
      ['Clientes Activos', report.activeClients],
      ['Cotizaciones Totales', report.totalQuotes],
      ['Cotizaciones Aprobadas', report.approvedQuotes],
      ['Proyectos Contratados / Ventas Confirmadas', report.confirmedSalesCount],
      ['Oportunidades Abiertas', report.openOpportunities],
      ['Oportunidades Ganadas', report.wonOpportunities],
      ['Tasa Conversión Oportunidades (%)', `${report.opportunityWinRatePct}%`],
      ['Tasa Conversión Lead a Venta (%)', `${report.leadToSaleRatePct}%`],
      ['', ''],
      ['--- INGRESOS POR MONEDA ---', ''],
      ...report.revenueByCurrency.map((r) => [
        `Ingresos ${r.currency} (${r.salesCount} ventas)`,
        `Total: ${r.totalAmount} | Adelanto: ${r.advancePaid} | Saldo: ${r.pendingBalance}`,
      ]),
      ['', ''],
      ['--- VENTAS POR PAÍS ---', ''],
      ...report.salesByCountry.map((c) => [
        c.label,
        `${c.count} venta(s) | USD ${c.totalUsd} | PEN ${c.totalPen} | EUR ${c.totalEur}`,
      ]),
      ['', ''],
      ['--- VENTAS POR SERVICIO ---', ''],
      ...report.salesByService.map((s) => [
        s.label,
        `${s.count} venta(s) | USD ${s.totalUsd} | PEN ${s.totalPen} | EUR ${s.totalEur}`,
      ]),
      ['', ''],
      ['--- PROSPECTOS POR MES ---', ''],
      ...report.prospectsAndSalesByMonth.map((m) => [
        m.month,
        `Prospectos: ${m.leadsCount} | Ventas: ${m.salesCount}`,
      ]),
    ];

    downloadCsvFile(
      'mubylabs-resumen-ejecutivo.csv',
      buildCsvContent(['Indicador / Segmento', 'Valor / Detalle'], rows)
    );
  };

  const handleExportSalesCsv = () => {
    const clientsMap = new Map(clients.map((c) => [c.id, c]));
    const rows = sales.map((s) => {
      const cli = s.client_id ? clientsMap.get(s.client_id) : undefined;
      return [
        s.sale_code,
        s.project_name,
        cli?.full_name || 'Cliente directo',
        s.country || cli?.country || '',
        s.service_category,
        s.currency,
        s.total_amount,
        s.advance_paid,
        s.pending_balance,
        s.sale_date,
        s.start_date || '',
        s.estimated_delivery_date || '',
        s.project_status,
      ];
    });
    downloadCsvFile(
      'mubylabs-ventas-confirmadas.csv',
      buildCsvContent(
        [
          'Codigo',
          'Proyecto Contratado',
          'Cliente',
          'Pais',
          'Servicio',
          'Moneda',
          'Importe Total',
          'Adelanto',
          'Saldo Pendiente',
          'Fecha Venta',
          'Inicio',
          'Entrega Estimada',
          'Estado Proyecto',
        ],
        rows
      )
    );
  };

  const handleExportQuotesCsv = () => {
    const clientsMap = new Map(clients.map((c) => [c.id, c]));
    const rows = quotes.map((q) => [
      q.quote_number,
      q.title,
      (q.client_id ? clientsMap.get(q.client_id)?.full_name : '') || '',
      q.status,
      q.currency,
      q.subtotal,
      q.discount_amount,
      q.tax_amount,
      q.total,
      q.valid_until || '',
      q.created_at.slice(0, 10),
    ]);
    downloadCsvFile(
      'mubylabs-cotizaciones.csv',
      buildCsvContent(
        [
          'Numero',
          'Titulo',
          'Cliente',
          'Estado',
          'Moneda',
          'Subtotal',
          'Descuento',
          'Impuestos',
          'Total',
          'Vigencia',
          'Creada',
        ],
        rows
      )
    );
  };

  const handleExportLeadsCsv = () => {
    const rows = leads.map((l) => [
      l.created_at.slice(0, 10),
      l.full_name,
      l.business_name,
      l.email,
      l.country,
      l.service,
      l.estimated_budget,
      l.status,
      l.request_source || 'contact_form',
    ]);
    downloadCsvFile(
      'mubylabs-prospectos.csv',
      buildCsvContent(
        [
          'Fecha',
          'Nombre',
          'Empresa',
          'Email',
          'Pais',
          'Servicio',
          'Presupuesto',
          'Estado',
          'Origen',
        ],
        rows
      )
    );
  };

  const handleExportOpportunitiesCsv = () => {
    const clientsMap = new Map(clients.map((c) => [c.id, c]));
    const rows = opportunities.map((o) => [
      o.title,
      (o.client_id ? clientsMap.get(o.client_id)?.full_name : '') || '',
      o.owner,
      o.stage,
      o.currency,
      o.estimated_value,
      o.priority,
      o.next_action || '',
      o.next_action_date || '',
      o.created_at.slice(0, 10),
    ]);
    downloadCsvFile(
      'mubylabs-oportunidades-crm.csv',
      buildCsvContent(
        [
          'Oportunidad',
          'Cliente',
          'Responsable',
          'Etapa Comercial',
          'Moneda',
          'Valor Estimado',
          'Prioridad',
          'Proxima Accion',
          'Fecha Limite',
          'Creada',
        ],
        rows
      )
    );
  };

  return (
    <div className="space-y-6">
      {!supabaseConfigured && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
          <strong>Modo sin base de datos conectada:</strong> Los indicadores muestran{' '}
          <code>0</code> porque reflejan exclusivamente datos reales almacenados en Supabase (sin
          cifras simuladas ni ficticias).
        </div>
      )}

      {/* Filter Bar & CSV Export Toolbar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-[#101827]">
            <Filter className="w-3.5 h-3.5 text-[#2563EB]" />
            <span>Rango de fechas:</span>
          </div>
          <input
            type="date"
            aria-label="Desde"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
          <span className="text-slate-400">a</span>
          <input
            type="date"
            aria-label="Hasta"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
          {(fromDate || toDate) && (
            <button
              type="button"
              onClick={() => {
                setFromDate('');
                setToDate('');
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
            >
              Limpiar
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={handleExportSummaryCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#101827] hover:bg-slate-800 text-white font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV Resumen</span>
          </button>
          <button
            type="button"
            onClick={handleExportSalesCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV Ventas</span>
          </button>
          <button
            type="button"
            onClick={handleExportQuotesCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV Cotizaciones</span>
          </button>
          <button
            type="button"
            onClick={handleExportOpportunitiesCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV Oportunidades</span>
          </button>
          <button
            type="button"
            onClick={handleExportLeadsCsv}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV Prospectos</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Grid (Strictly real data) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Prospectos (Solicitudes)', value: String(report.totalLeads) },
          { label: 'Clientes Activos', value: String(report.activeClients) },
          { label: 'Cotizaciones', value: String(report.totalQuotes) },
          { label: 'Proyectos Contratados', value: String(report.contractedProjects) },
          { label: 'Ventas Confirmadas', value: String(report.confirmedSalesCount) },
          { label: 'Oportunidades Abiertas', value: String(report.openOpportunities) },
          { label: 'Conv. Oportunidades', value: `${report.opportunityWinRatePct}%` },
          { label: 'Conv. Lead → Venta', value: `${report.leadToSaleRatePct}%` },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between"
          >
            <span className="text-[11px] font-semibold text-slate-500 leading-tight">
              {kpi.label}
            </span>
            <span className="text-2xl font-extrabold text-[#101827] mt-2">{kpi.value}</span>
          </div>
        ))}
      </div>

      {/* Real Revenue Breakdown by Currency */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {report.revenueByCurrency.map((rev) => (
          <div
            key={rev.currency}
            className="rounded-2xl bg-white border border-slate-200 p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Ingresos en {rev.currency}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#2563EB] text-[11px] font-bold">
                {rev.salesCount} venta(s)
              </span>
            </div>
            <div className="text-2xl font-extrabold text-[#101827]">
              {rev.currency} {rev.totalAmount.toLocaleString()}
            </div>
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 text-xs">
              <div>
                <span className="text-slate-500 block">Cobrado (Adelantos)</span>
                <span className="font-bold text-emerald-700">
                  {rev.currency} {rev.advancePaid.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Saldo Pendiente</span>
                <span className="font-bold text-amber-700">
                  {rev.currency} {rev.pendingBalance.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Prospectos por Mes */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#101827] flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#2563EB]" />
              <span>Prospectos y Ventas por Mes</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-semibold">
              {report.prospectsAndSalesByMonth.length} mes(es)
            </span>
          </div>

          {report.prospectsAndSalesByMonth.length === 0 ? (
            <div className="h-44 flex items-center justify-center rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
              Sin prospectos ni ventas registradas en este rango.
            </div>
          ) : (
            <div className="h-48 flex items-end gap-3 pt-4 border-b border-slate-200 pb-2 overflow-x-auto">
              {report.prospectsAndSalesByMonth.map((m) => {
                const leadHeightPct = Math.round((m.leadsCount / maxMonthlyLeads) * 100);
                const saleHeightPct = Math.round((m.salesCount / maxMonthlyLeads) * 100);
                return (
                  <div
                    key={m.month}
                    className="flex flex-col items-center gap-1.5 min-w-[54px] h-full justify-end"
                  >
                    <div className="flex items-end gap-1 h-32">
                      <div className="flex flex-col items-center justify-end h-full">
                        <span className="text-[10px] font-bold text-[#2563EB] mb-0.5">
                          {m.leadsCount}
                        </span>
                        <div
                          style={{ height: `${Math.max(4, leadHeightPct)}%` }}
                          className="w-4 rounded-t bg-[#2563EB]"
                          title={`${m.month}: ${m.leadsCount} prospectos`}
                        />
                      </div>
                      <div className="flex flex-col items-center justify-end h-full">
                        <span className="text-[10px] font-bold text-emerald-700 mb-0.5">
                          {m.salesCount}
                        </span>
                        <div
                          style={{ height: `${m.salesCount > 0 ? Math.max(4, saleHeightPct) : 0}%` }}
                          className="w-4 rounded-t bg-emerald-500"
                          title={`${m.month}: ${m.salesCount} ventas`}
                        />
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-slate-500">{m.month}</span>
                  </div>
                );
              })}
            </div>
          )}
          <div className="flex items-center gap-4 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-[#2563EB]" /> Prospectos
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500" /> Ventas confirmadas
            </span>
          </div>
        </div>

        {/* Chart 2: Embudo CRM por Etapa */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#101827] flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#2563EB]" />
              <span>Embudo Comercial por Etapa CRM</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-semibold">
              {report.totalOpportunities} oportunidad(es)
            </span>
          </div>

          <div className="space-y-2">
            {report.opportunitiesByStage.map((st) => {
              const pct = Math.round((st.count / maxStageCount) * 100);
              return (
                <div key={st.stage} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-700">{st.stage}</span>
                    <span className="text-[11px] text-slate-500">
                      <strong>{st.count}</strong>
                      {st.estimatedUsd > 0 && ` · USD ${st.estimatedUsd.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      style={{ width: `${st.count > 0 ? Math.max(4, pct) : 0}%` }}
                      className="h-full rounded-full bg-[#2563EB]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 3: Ventas por País */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#101827] flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-[#2563EB]" />
              <span>Ventas por País</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-semibold">
              {report.salesByCountry.length} país(es)
            </span>
          </div>

          {report.salesByCountry.length === 0 ? (
            <div className="h-36 flex items-center justify-center rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
              Aún no hay ventas confirmadas para desglosar por país.
            </div>
          ) : (
            <div className="space-y-3">
              {report.salesByCountry.map((b) => {
                const pct = Math.round((b.count / maxCountryCount) * 100);
                return (
                  <div key={b.label} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#101827]">{b.label}</span>
                      <span className="text-[11px] text-slate-600">
                        {b.count} venta(s)
                        {b.totalUsd > 0 && ` · USD ${b.totalUsd.toLocaleString()}`}
                        {b.totalPen > 0 && ` · PEN ${b.totalPen.toLocaleString()}`}
                        {b.totalEur > 0 && ` · EUR ${b.totalEur.toLocaleString()}`}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        style={{ width: `${Math.max(6, pct)}%` }}
                        className="h-full rounded-full bg-emerald-600"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Chart 4: Ventas por Servicio */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#101827] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#2563EB]" />
              <span>Ventas por Servicio</span>
            </h3>
            <span className="text-[11px] text-slate-500 font-semibold">
              {report.salesByService.length} servicio(s)
            </span>
          </div>

          {report.salesByService.length === 0 ? (
            <div className="h-36 flex items-center justify-center rounded-xl border border-dashed border-slate-200 text-xs text-slate-400">
              Aún no hay ventas confirmadas para desglosar por servicio.
            </div>
          ) : (
            <div className="space-y-3">
              {report.salesByService.map((b) => {
                const pct = Math.round((b.count / maxServiceCount) * 100);
                return (
                  <div key={b.label} className="space-y-1 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#101827]">{b.label}</span>
                      <span className="text-[11px] text-slate-600">
                        {b.count} venta(s)
                        {b.totalUsd > 0 && ` · USD ${b.totalUsd.toLocaleString()}`}
                        {b.totalPen > 0 && ` · PEN ${b.totalPen.toLocaleString()}`}
                        {b.totalEur > 0 && ` · EUR ${b.totalEur.toLocaleString()}`}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        style={{ width: `${Math.max(6, pct)}%` }}
                        className="h-full rounded-full bg-[#101827]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Footer Transparency Note */}
      <div className="rounded-xl bg-slate-100 border border-slate-200 px-4 py-3 text-[11px] text-slate-600 flex items-center gap-2">
        <Users className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
        <span>
          Todos los indicadores y exportaciones CSV de este módulo se calculan en tiempo real a
          partir de registros reales en Supabase (`leads`, `clients`, `crm_opportunities`,
          `crm_quotes`, `crm_sales`).
        </span>
      </div>
    </div>
  );
}
