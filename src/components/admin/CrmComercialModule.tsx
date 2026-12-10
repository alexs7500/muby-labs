'use client';

import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CalendarClock,
  CheckCircle2,
  Circle,
  Columns3,
  List,
  MessageSquare,
  PhoneCall,
  Plus,
  Search,
  Sparkles,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  CLIENT_TYPES,
  ClientType,
  CRM_ACTIVITY_LABELS,
  CRM_ACTIVITY_TYPES,
  CRM_CHANNELS,
  CRM_CURRENCIES,
  CRM_PRIORITIES,
  CRM_STAGE_BADGE_CLASSES,
  CRM_STAGES,
  CrmActivityRow,
  CrmActivityType,
  CrmChannel,
  CrmClientRow,
  CrmCurrency,
  CrmOpportunityRow,
  CrmPriority,
  CrmStage,
} from '@/lib/crm';

export interface AdminLeadSummary {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  country: string;
  phone: string;
  service: string;
  estimated_budget: string;
  status: string;
  client_id?: string | null;
  reference_name?: string | null;
  request_source?: string | null;
  created_at: string;
}

interface CrmComercialModuleProps {
  supabaseConfigured: boolean;
  crmReady: boolean;
  clients: CrmClientRow[];
  opportunities: CrmOpportunityRow[];
  activities: CrmActivityRow[];
  leads: AdminLeadSummary[];
  onRefresh: () => Promise<void>;
  onFeedback: (msg: string) => void;
}

type CrmSubView = 'kanban' | 'opportunities' | 'clients' | 'agenda';

export function CrmComercialModule({
  supabaseConfigured,
  crmReady,
  clients,
  opportunities,
  activities,
  leads,
  onRefresh,
  onFeedback,
}: CrmComercialModuleProps) {
  const [subView, setSubView] = useState<CrmSubView>('kanban');
  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState<string>('ALL');
  const [ownerFilter, setOwnerFilter] = useState<string>('ALL');
  const [clientTabFilter, setClientTabFilter] = useState<'ALL' | ClientType>('ALL');
  const [agendaTypeFilter, setAgendaTypeFilter] = useState<'ALL' | CrmActivityType>('ALL');

  const [selectedOppId, setSelectedOppId] = useState<string | null>(null);
  const [draggedOppId, setDraggedOppId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Create Opportunity Modal State
  const [showNewOppModal, setShowNewOppModal] = useState(false);
  const [oppTitle, setOppTitle] = useState('');
  const [oppClientId, setOppClientId] = useState('');
  const [oppOwner, setOppOwner] = useState('Equipo Comercial');
  const [oppStage, setOppStage] = useState<CrmStage>('Nuevo prospecto');
  const [oppValue, setOppValue] = useState('1500');
  const [oppCurrency, setOppCurrency] = useState<CrmCurrency>('USD');
  const [oppPriority, setOppPriority] = useState<CrmPriority>('Media');
  const [oppNextAction, setOppNextAction] = useState('');
  const [oppNextActionDate, setOppNextActionDate] = useState('');

  // Create Prospect / Client Form State
  const [showNewClientForm, setShowNewClientForm] = useState(false);
  const [cliName, setCliName] = useState('');
  const [cliBusiness, setCliBusiness] = useState('');
  const [cliEmail, setCliEmail] = useState('');
  const [cliCountry, setCliCountry] = useState('');
  const [cliPhone, setCliPhone] = useState('');
  const [cliType, setCliType] = useState<ClientType>('Prospect');

  // Activity / Communication / Note / Reminder Form inside Opportunity Detail
  const [actType, setActType] = useState<CrmActivityType>('communication');
  const [actChannel, setActChannel] = useState<CrmChannel>('WhatsApp');
  const [actTitle, setActTitle] = useState('');
  const [actDescription, setActDescription] = useState('');
  const [actDueAt, setActDueAt] = useState('');

  const clientsMap = useMemo(() => {
    const map = new Map<string, CrmClientRow>();
    for (const c of clients) {
      map.set(c.id, c);
    }
    return map;
  }, [clients]);

  const ownersList = useMemo(() => {
    const set = new Set<string>();
    for (const o of opportunities) {
      if (o.owner) set.add(o.owner);
    }
    return Array.from(set);
  }, [opportunities]);

  const convertedLeadIds = useMemo(() => {
    const set = new Set<string>();
    for (const o of opportunities) {
      if (o.lead_id) set.add(o.lead_id);
    }
    return set;
  }, [opportunities]);

  const unconvertedLeads = useMemo(
    () => leads.filter((l) => !convertedLeadIds.has(l.id)),
    [leads, convertedLeadIds]
  );

  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return opportunities.filter((opp) => {
      if (stageFilter !== 'ALL' && opp.stage !== stageFilter) return false;
      if (ownerFilter !== 'ALL' && opp.owner !== ownerFilter) return false;
      if (!q) return true;
      const client = opp.client_id ? clientsMap.get(opp.client_id) : undefined;
      return (
        opp.title.toLowerCase().includes(q) ||
        opp.owner.toLowerCase().includes(q) ||
        (opp.next_action || '').toLowerCase().includes(q) ||
        (client?.full_name || '').toLowerCase().includes(q) ||
        (client?.business_name || '').toLowerCase().includes(q) ||
        (client?.email || '').toLowerCase().includes(q)
      );
    });
  }, [opportunities, stageFilter, ownerFilter, searchQuery, clientsMap]);

  const selectedOpportunity = useMemo(
    () => opportunities.find((o) => o.id === selectedOppId) || null,
    [opportunities, selectedOppId]
  );

  const selectedOppActivities = useMemo(
    () => activities.filter((a) => a.opportunity_id === selectedOppId),
    [activities, selectedOppId]
  );

  const filteredClients = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return clients.filter((c) => {
      if (clientTabFilter !== 'ALL' && c.client_type !== clientTabFilter) return false;
      if (!q) return true;
      return (
        c.full_name.toLowerCase().includes(q) ||
        (c.business_name || '').toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        (c.country || '').toLowerCase().includes(q)
      );
    });
  }, [clients, clientTabFilter, searchQuery]);

  const filteredAgendaActivities = useMemo(() => {
    return activities.filter((a) => {
      if (agendaTypeFilter !== 'ALL' && a.activity_type !== agendaTypeFilter) return false;
      return true;
    });
  }, [activities, agendaTypeFilter]);

  const openPipelineSummary = useMemo(() => {
    const active = opportunities.filter((o) => o.stage !== 'Ganado' && o.stage !== 'Perdido');
    const won = opportunities.filter((o) => o.stage === 'Ganado');
    const pendingTasks = activities.filter(
      (a) =>
        !a.is_completed &&
        (a.activity_type === 'reminder' || a.activity_type === 'next_task')
    );
    return {
      activeCount: active.length,
      wonCount: won.length,
      prospectCount: clients.filter((c) => c.client_type === 'Prospect').length,
      activeClientCount: clients.filter((c) => c.client_type === 'Active Client').length,
      pendingTasksCount: pendingTasks.length,
    };
  }, [opportunities, activities, clients]);

  const callCrmApi = async (
    method: 'POST' | 'PATCH' | 'DELETE',
    bodyOrQuery: Record<string, unknown> | string
  ) => {
    setBusy(true);
    try {
      const res =
        typeof bodyOrQuery === 'string'
          ? await fetch(`/api/admin/crm?${bodyOrQuery}`, { method })
          : await fetch('/api/admin/crm', {
              method,
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(bodyOrQuery),
            });
      const data = await res.json();
      if (!res.ok) {
        onFeedback(data.error || 'Error ejecutando operación CRM.');
        return false;
      }
      await onRefresh();
      return true;
    } finally {
      setBusy(false);
    }
  };

  const handleCreateOpportunity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!oppTitle.trim()) return;
    const ok = await callCrmApi('POST', {
      resource: 'opportunity',
      title: oppTitle.trim(),
      clientId: oppClientId || null,
      owner: oppOwner.trim() || 'Equipo Comercial',
      stage: oppStage,
      estimatedValue: Number(oppValue) || 0,
      currency: oppCurrency,
      priority: oppPriority,
      nextAction: oppNextAction.trim() || null,
      nextActionDate: oppNextActionDate || null,
    });
    if (ok) {
      setShowNewOppModal(false);
      setOppTitle('');
      setOppNextAction('');
      setOppNextActionDate('');
      onFeedback('Oportunidad creada correctamente en CRM.');
    }
  };

  const handleConvertLead = async (lead: AdminLeadSummary) => {
    const ok = await callCrmApi('POST', {
      resource: 'convert_lead',
      leadId: lead.id,
      clientId: lead.client_id || null,
      clientEmail: lead.email,
      clientName: lead.full_name,
      businessName: lead.business_name,
      country: lead.country,
      phone: lead.phone,
      title: `${lead.business_name || lead.full_name} — ${lead.service}`,
      owner: 'Equipo Comercial',
      stage: 'Nuevo prospecto',
      estimatedValue: 0,
      currency: 'USD',
      priority: 'Media',
      nextAction: 'Primer contacto comercial',
      source: lead.request_source === 'configurator' ? 'Configurador Web' : 'Formulario Web',
    });
    if (ok) {
      onFeedback(`Solicitud de ${lead.full_name} convertida en oportunidad CRM.`);
    }
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cliName.trim() || !cliEmail.trim()) return;
    const ok = await callCrmApi('POST', {
      resource: 'client',
      fullName: cliName.trim(),
      businessName: cliBusiness.trim(),
      email: cliEmail.trim(),
      country: cliCountry.trim(),
      phone: cliPhone.trim(),
      clientType: cliType,
    });
    if (ok) {
      setShowNewClientForm(false);
      setCliName('');
      setCliBusiness('');
      setCliEmail('');
      setCliCountry('');
      setCliPhone('');
      onFeedback('Contacto guardado en CRM.');
    }
  };

  const handleStageChange = async (opp: CrmOpportunityRow, nextStage: CrmStage) => {
    if (opp.stage === nextStage) return;
    const ok = await callCrmApi('PATCH', {
      resource: 'opportunity',
      id: opp.id,
      stage: nextStage,
      previousStage: opp.stage,
    });
    if (ok) {
      onFeedback(`Oportunidad movida a "${nextStage}".`);
    }
  };

  const handleUpdateOpportunityMeta = async (
    opp: CrmOpportunityRow,
    patch: {
      owner?: string;
      estimatedValue?: number;
      currency?: CrmCurrency;
      priority?: CrmPriority;
      nextAction?: string;
      nextActionDate?: string;
      lostReason?: string;
    }
  ) => {
    const ok = await callCrmApi('PATCH', {
      resource: 'opportunity',
      id: opp.id,
      ...patch,
    });
    if (ok) {
      onFeedback('Datos de oportunidad actualizados.');
    }
  };

  const handleAddActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOpportunity || !actTitle.trim()) return;
    const ok = await callCrmApi('POST', {
      resource: 'activity',
      opportunityId: selectedOpportunity.id,
      clientId: selectedOpportunity.client_id,
      activityType: actType,
      channel: actChannel,
      title: actTitle.trim(),
      description: actDescription.trim() || null,
      dueAt: actDueAt || null,
      isCompleted: actType === 'communication' || actType === 'internal_note',
      createdBy: selectedOpportunity.owner || 'Admin',
    });
    if (ok) {
      setActTitle('');
      setActDescription('');
      setActDueAt('');
      onFeedback(`${CRM_ACTIVITY_LABELS[actType]} registrada.`);
    }
  };

  const handleToggleActivity = async (act: CrmActivityRow) => {
    await callCrmApi('PATCH', {
      resource: 'activity',
      id: act.id,
      isCompleted: !act.is_completed,
    });
  };

  const handleUpdateClientType = async (client: CrmClientRow, nextType: ClientType) => {
    const ok = await callCrmApi('PATCH', {
      resource: 'client',
      id: client.id,
      clientType: nextType,
    });
    if (ok) {
      onFeedback(`Estado de ${client.full_name} actualizado a ${nextType}.`);
    }
  };

  const handleDeleteOpportunity = async (oppId: string) => {
    const ok = await callCrmApi('DELETE', `resource=opportunity&id=${encodeURIComponent(oppId)}`);
    if (ok) {
      if (selectedOppId === oppId) setSelectedOppId(null);
      onFeedback('Oportunidad eliminada.');
    }
  };

  return (
    <div className="space-y-6">
      {supabaseConfigured && !crmReady && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
          <strong>Tablas CRM pendientes en Supabase:</strong> Ejecuta{' '}
          <code>supabase/migrations/003_requests_and_clients.sql</code> y{' '}
          <code>supabase/migrations/004_crm_module.sql</code> en Supabase SQL Editor para
          habilitar la persistencia del CRM comercial.
        </div>
      )}

      {/* Real KPI Summary Strip (computed strictly from DB state) */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        {[
          { label: 'Prospectos', value: openPipelineSummary.prospectCount },
          { label: 'Clientes Activos', value: openPipelineSummary.activeClientCount },
          { label: 'Oportunidades Abiertas', value: openPipelineSummary.activeCount },
          { label: 'Oportunidades Ganadas', value: openPipelineSummary.wonCount },
          { label: 'Tareas / Recordatorios Pendientes', value: openPipelineSummary.pendingTasksCount },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl bg-white border border-slate-200 p-4 flex flex-col justify-between"
          >
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {kpi.label}
            </span>
            <span className="text-2xl font-extrabold text-[#101827] mt-1">{kpi.value}</span>
          </div>
        ))}
      </div>

      {/* Sub-navigation & Global Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-2xl p-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'kanban', label: 'Tablero Kanban', icon: Columns3 },
            { id: 'opportunities', label: 'Oportunidades', icon: Briefcase },
            { id: 'clients', label: 'Prospectos y Clientes', icon: Users },
            { id: 'agenda', label: 'Actividades y Tareas', icon: CalendarClock },
          ].map((item) => {
            const Icon = item.icon;
            const active = subView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSubView(item.id as CrmSubView)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#101827] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar cliente, oportunidad o responsable..."
              className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs text-slate-800 w-56"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowNewOppModal(true)}
            disabled={!supabaseConfigured}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Nueva Oportunidad</span>
          </button>
        </div>
      </div>

      {/* Quick banner for unconverted incoming web leads */}
      {unconvertedLeads.length > 0 && (
        <div className="rounded-2xl bg-blue-50/70 border border-blue-200 p-4 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-[#101827]">
              <Sparkles className="w-4 h-4 text-[#2563EB]" />
              <span>
                {unconvertedLeads.length} solicitud(es) web pendientes de convertir a oportunidad CRM
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {unconvertedLeads.slice(0, 6).map((lead) => (
              <div
                key={lead.id}
                className="flex items-center gap-3 rounded-xl bg-white border border-blue-200 px-3 py-2 text-xs"
              >
                <div>
                  <span className="font-bold text-[#101827]">{lead.full_name}</span>
                  <span className="text-slate-500"> · {lead.business_name || lead.service}</span>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleConvertLead(lead)}
                  className="px-2.5 py-1 rounded-lg bg-[#2563EB] text-white font-semibold hover:bg-[#1D4ED8] cursor-pointer"
                >
                  Convertir
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 1: KANBAN BOARD (10 exact commercial stages) */}
      {subView === 'kanban' && (
        <div className="overflow-x-auto pb-4">
          <div className="flex gap-4 min-w-max">
            {CRM_STAGES.map((stage) => {
              const stageOpps = filteredOpportunities.filter((o) => o.stage === stage);
              const totalUsd = stageOpps
                .filter((o) => o.currency === 'USD')
                .reduce((acc, o) => acc + Number(o.estimated_value || 0), 0);

              return (
                <div
                  key={stage}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (!draggedOppId) return;
                    const dragged = opportunities.find((o) => o.id === draggedOppId);
                    setDraggedOppId(null);
                    if (dragged) {
                      void handleStageChange(dragged, stage);
                    }
                  }}
                  className="w-72 rounded-2xl bg-white border border-slate-200 flex flex-col max-h-[680px]"
                >
                  <div className="p-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
                    <div>
                      <span
                        className={`inline-flex px-2 py-0.5 rounded-md border text-[11px] font-bold ${CRM_STAGE_BADGE_CLASSES[stage]}`}
                      >
                        {stage}
                      </span>
                      {totalUsd > 0 && (
                        <div className="text-[11px] text-slate-500 font-semibold mt-1">
                          USD {totalUsd.toLocaleString()}
                        </div>
                      )}
                    </div>
                    <span className="text-xs font-extrabold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">
                      {stageOpps.length}
                    </span>
                  </div>

                  <div className="p-3 space-y-2.5 overflow-y-auto flex-1">
                    {stageOpps.length === 0 ? (
                      <div className="text-[11px] text-slate-400 text-center py-6 border border-dashed border-slate-200 rounded-xl">
                        Sin oportunidades
                      </div>
                    ) : (
                      stageOpps.map((opp) => {
                        const client = opp.client_id ? clientsMap.get(opp.client_id) : undefined;
                        return (
                          <div
                            key={opp.id}
                            draggable
                            onDragStart={() => setDraggedOppId(opp.id)}
                            onClick={() => setSelectedOppId(opp.id)}
                            className={`rounded-xl border p-3 cursor-pointer transition-all hover:shadow-sm ${
                              selectedOppId === opp.id
                                ? 'border-[#2563EB] bg-blue-50/40'
                                : 'border-slate-200 bg-[#F8FAFC]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-xs font-bold text-[#101827] leading-snug">
                                {opp.title}
                              </h4>
                              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600 shrink-0">
                                {opp.priority}
                              </span>
                            </div>

                            {client && (
                              <div className="text-[11px] text-slate-600 mt-1 truncate">
                                {client.business_name || client.full_name}
                              </div>
                            )}

                            <div className="mt-2 flex items-center justify-between text-[11px]">
                              <span className="font-bold text-[#2563EB]">
                                {opp.currency} {Number(opp.estimated_value || 0).toLocaleString()}
                              </span>
                              <span className="text-slate-500 truncate max-w-[110px]">
                                {opp.owner}
                              </span>
                            </div>

                            {opp.next_action && (
                              <div className="mt-2 pt-2 border-t border-slate-200/80 text-[10px] text-slate-600">
                                <span className="font-semibold text-slate-700">Próx.: </span>
                                {opp.next_action}
                                {opp.next_action_date && (
                                  <span className="text-slate-400">
                                    {' '}
                                    ({opp.next_action_date.slice(0, 10)})
                                  </span>
                                )}
                              </div>
                            )}

                            <div className="mt-2" onClick={(e) => e.stopPropagation()}>
                              <select
                                aria-label="Cambiar etapa"
                                value={opp.stage}
                                disabled={busy}
                                onChange={(e) =>
                                  void handleStageChange(opp, e.target.value as CrmStage)
                                }
                                className="w-full rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] text-slate-700"
                              >
                                {CRM_STAGES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW 2: OPPORTUNITIES TABLE */}
      {subView === 'opportunities' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
            >
              <option value="ALL">Todos los estados ({opportunities.length})</option>
              {CRM_STAGES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              value={ownerFilter}
              onChange={(e) => setOwnerFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800"
            >
              <option value="ALL">Todos los responsables</option>
              {ownersList.map((ow) => (
                <option key={ow} value={ow}>
                  {ow}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
            {filteredOpportunities.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No hay oportunidades registradas con estos filtros.
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Oportunidad / Cliente</th>
                    <th className="px-4 py-3">Responsable</th>
                    <th className="px-4 py-3">Estado Comercial</th>
                    <th className="px-4 py-3">Importe Est.</th>
                    <th className="px-4 py-3">Próxima Acción</th>
                    <th className="px-4 py-3 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOpportunities.map((opp) => {
                    const client = opp.client_id ? clientsMap.get(opp.client_id) : undefined;
                    return (
                      <tr
                        key={opp.id}
                        onClick={() => setSelectedOppId(opp.id)}
                        className="hover:bg-slate-50 cursor-pointer"
                      >
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#101827]">{opp.title}</div>
                          <div className="text-[11px] text-slate-500">
                            {client
                              ? `${client.full_name} (${client.business_name || client.email})`
                              : 'Sin cliente vinculado'}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-700 font-medium">{opp.owner}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-md border text-[11px] font-bold ${CRM_STAGE_BADGE_CLASSES[opp.stage]}`}
                          >
                            {opp.stage}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-bold text-[#101827]">
                          {opp.currency} {Number(opp.estimated_value || 0).toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {opp.next_action || '—'}
                          {opp.next_action_date && (
                            <span className="block text-[10px] text-slate-400">
                              {opp.next_action_date.slice(0, 10)}
                            </span>
                          )}
                        </td>
                        <td
                          className="px-4 py-3 text-right"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => void handleDeleteOpportunity(opp.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                            title="Eliminar oportunidad"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* VIEW 3: PROSPECTS & CLIENTS */}
      {subView === 'clients' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(['ALL', ...CLIENT_TYPES] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setClientTabFilter(t)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                    clientTabFilter === t
                      ? 'bg-[#101827] text-white'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {t === 'ALL'
                    ? 'Todos'
                    : t === 'Prospect'
                      ? 'Prospectos'
                      : t === 'Active Client'
                        ? 'Clientes Activos'
                        : 'Clientes Anteriores'}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowNewClientForm((v) => !v)}
              disabled={!supabaseConfigured}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Nuevo Prospecto / Cliente</span>
            </button>
          </div>

          {showNewClientForm && (
            <form
              onSubmit={handleCreateClient}
              className="rounded-2xl bg-white border border-slate-200 p-5 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs"
            >
              <input
                type="text"
                required
                value={cliName}
                onChange={(e) => setCliName(e.target.value)}
                placeholder="Nombre completo *"
                className="px-3 py-2 rounded-lg border border-slate-300"
              />
              <input
                type="text"
                value={cliBusiness}
                onChange={(e) => setCliBusiness(e.target.value)}
                placeholder="Empresa / Negocio"
                className="px-3 py-2 rounded-lg border border-slate-300"
              />
              <input
                type="email"
                required
                value={cliEmail}
                onChange={(e) => setCliEmail(e.target.value)}
                placeholder="Correo electrónico *"
                className="px-3 py-2 rounded-lg border border-slate-300"
              />
              <input
                type="text"
                value={cliCountry}
                onChange={(e) => setCliCountry(e.target.value)}
                placeholder="País"
                className="px-3 py-2 rounded-lg border border-slate-300"
              />
              <input
                type="text"
                value={cliPhone}
                onChange={(e) => setCliPhone(e.target.value)}
                placeholder="Teléfono / WhatsApp"
                className="px-3 py-2 rounded-lg border border-slate-300"
              />
              <select
                value={cliType}
                onChange={(e) => setCliType(e.target.value as ClientType)}
                className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                <option value="Prospect">Prospecto</option>
                <option value="Active Client">Cliente Activo</option>
                <option value="Former Client">Cliente Anterior</option>
              </select>
              <div className="md:col-span-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowNewClientForm(false)}
                  className="px-3 py-2 rounded-lg bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="px-4 py-2 rounded-lg bg-[#2563EB] text-white font-bold cursor-pointer"
                >
                  Guardar Contacto
                </button>
              </div>
            </form>
          )}

          <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
            {filteredClients.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No hay prospectos ni clientes registrados todavía.
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Contacto / Empresa</th>
                    <th className="px-4 py-3">Correo / Teléfono</th>
                    <th className="px-4 py-3">País</th>
                    <th className="px-4 py-3">Oportunidades</th>
                    <th className="px-4 py-3">Clasificación</th>
                    <th className="px-4 py-3 text-right">Acción Rápida</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredClients.map((client) => {
                    const clientOpps = opportunities.filter((o) => o.client_id === client.id);
                    return (
                      <tr key={client.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <div className="font-bold text-[#101827]">{client.full_name}</div>
                          <div className="text-[11px] text-slate-500">
                            {client.business_name || 'Independiente'}
                          </div>
                        </td>
                        <td className="px-4 py-3 text-slate-700">
                          <div>{client.email}</div>
                          <div className="text-[11px] text-slate-500">{client.phone || '—'}</div>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{client.country || '—'}</td>
                        <td className="px-4 py-3 font-bold text-[#101827]">{clientOpps.length}</td>
                        <td className="px-4 py-3">
                          <select
                            value={client.client_type}
                            disabled={busy}
                            onChange={(e) =>
                              void handleUpdateClientType(client, e.target.value as ClientType)
                            }
                            className="px-2.5 py-1 rounded-md border border-slate-200 bg-white text-[11px] font-semibold"
                          >
                            <option value="Prospect">Prospecto</option>
                            <option value="Active Client">Cliente Activo</option>
                            <option value="Former Client">Cliente Anterior</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => {
                              setOppClientId(client.id);
                              setOppTitle(`Proyecto — ${client.business_name || client.full_name}`);
                              setShowNewOppModal(true);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-blue-50 text-[#2563EB] font-bold hover:bg-blue-100 cursor-pointer"
                          >
                            + Oportunidad
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* VIEW 4: GLOBAL ACTIVITIES, REMINDERS & NEXT TASKS */}
      {subView === 'agenda' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setAgendaTypeFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                agendaTypeFilter === 'ALL'
                  ? 'bg-[#101827] text-white'
                  : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              Todo ({activities.length})
            </button>
            {CRM_ACTIVITY_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setAgendaTypeFilter(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  agendaTypeFilter === type
                    ? 'bg-[#101827] text-white'
                    : 'bg-white border border-slate-200 text-slate-700'
                }`}
              >
                {CRM_ACTIVITY_LABELS[type]}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 divide-y divide-slate-100">
            {filteredAgendaActivities.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No hay actividades, comunicaciones, recordatorios o tareas registradas.
              </div>
            ) : (
              filteredAgendaActivities.map((act) => {
                const opp = opportunities.find((o) => o.id === act.opportunity_id);
                return (
                  <div
                    key={act.id}
                    className="p-4 flex items-start justify-between gap-4 hover:bg-slate-50"
                  >
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => void handleToggleActivity(act)}
                        className="mt-0.5 text-slate-500 hover:text-[#2563EB] cursor-pointer"
                        title="Marcar como completado"
                      >
                        {act.is_completed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                      </button>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                            {CRM_ACTIVITY_LABELS[act.activity_type]}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] text-[10px] font-bold">
                            {act.channel}
                          </span>
                          <span
                            className={`text-xs font-bold ${
                              act.is_completed ? 'line-through text-slate-400' : 'text-[#101827]'
                            }`}
                          >
                            {act.title}
                          </span>
                        </div>
                        {act.description && (
                          <p className="text-xs text-slate-600 mt-1">{act.description}</p>
                        )}
                        <div className="text-[11px] text-slate-400 mt-1">
                          {opp ? (
                            <button
                              type="button"
                              onClick={() => setSelectedOppId(opp.id)}
                              className="text-[#2563EB] hover:underline font-semibold cursor-pointer"
                            >
                              {opp.title}
                            </button>
                          ) : (
                            'Oportunidad'
                          )}
                          {' · '}
                          {act.created_by}
                          {act.due_at && ` · Programado: ${act.due_at.slice(0, 16).replace('T', ' ')}`}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* OPPORTUNITY DETAIL DRAWER / PANEL */}
      {selectedOpportunity && (
        <div className="rounded-2xl bg-white border border-blue-200 shadow-lg p-6 space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex px-2.5 py-0.5 rounded-md border text-[11px] font-bold ${CRM_STAGE_BADGE_CLASSES[selectedOpportunity.stage]}`}
                >
                  {selectedOpportunity.stage}
                </span>
                <span className="text-xs text-slate-500 font-semibold">
                  Origen: {selectedOpportunity.source}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-[#101827] mt-1">
                {selectedOpportunity.title}
              </h3>
              {selectedOpportunity.client_id && clientsMap.get(selectedOpportunity.client_id) && (
                <p className="text-xs text-slate-600 mt-0.5">
                  Cliente:{' '}
                  <strong>
                    {clientsMap.get(selectedOpportunity.client_id)?.full_name}
                  </strong>{' '}
                  · {clientsMap.get(selectedOpportunity.client_id)?.email}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedOppId(null)}
              className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Opportunity Editable Commercial Parameters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div>
              <label className="block font-semibold text-slate-600 mb-1">Estado Comercial</label>
              <select
                value={selectedOpportunity.stage}
                disabled={busy}
                onChange={(e) =>
                  void handleStageChange(selectedOpportunity, e.target.value as CrmStage)
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
              >
                {CRM_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">Responsable</label>
              <input
                type="text"
                defaultValue={selectedOpportunity.owner}
                key={`owner-${selectedOpportunity.id}-${selectedOpportunity.owner}`}
                onBlur={(e) => {
                  const val = e.target.value.trim();
                  if (val && val !== selectedOpportunity.owner) {
                    void handleUpdateOpportunityMeta(selectedOpportunity, { owner: val });
                  }
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                Importe Estimado ({selectedOpportunity.currency})
              </label>
              <div className="flex gap-1.5">
                <select
                  value={selectedOpportunity.currency}
                  onChange={(e) =>
                    void handleUpdateOpportunityMeta(selectedOpportunity, {
                      currency: e.target.value as CrmCurrency,
                    })
                  }
                  className="px-2 py-2 rounded-lg border border-slate-300 bg-white font-semibold"
                >
                  {CRM_CURRENCIES.map((cur) => (
                    <option key={cur} value={cur}>
                      {cur}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  defaultValue={selectedOpportunity.estimated_value}
                  key={`val-${selectedOpportunity.id}-${selectedOpportunity.estimated_value}`}
                  onBlur={(e) => {
                    const num = Number(e.target.value);
                    if (Number.isFinite(num) && num !== Number(selectedOpportunity.estimated_value)) {
                      void handleUpdateOpportunityMeta(selectedOpportunity, {
                        estimatedValue: num,
                      });
                    }
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">Prioridad</label>
              <select
                value={selectedOpportunity.priority}
                onChange={(e) =>
                  void handleUpdateOpportunityMeta(selectedOpportunity, {
                    priority: e.target.value as CrmPriority,
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              >
                {CRM_PRIORITIES.map((pr) => (
                  <option key={pr} value={pr}>
                    {pr}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block font-semibold text-slate-600 mb-1">Próxima Acción</label>
              <input
                type="text"
                defaultValue={selectedOpportunity.next_action || ''}
                key={`na-${selectedOpportunity.id}-${selectedOpportunity.next_action || ''}`}
                placeholder="Ej: Enviar propuesta técnica revisada"
                onBlur={(e) => {
                  const val = e.target.value.trim();
                  if (val !== (selectedOpportunity.next_action || '')) {
                    void handleUpdateOpportunityMeta(selectedOpportunity, { nextAction: val });
                  }
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">Fecha Próxima Acción</label>
              <input
                type="date"
                defaultValue={
                  selectedOpportunity.next_action_date
                    ? selectedOpportunity.next_action_date.slice(0, 10)
                    : ''
                }
                key={`nad-${selectedOpportunity.id}-${selectedOpportunity.next_action_date || ''}`}
                onChange={(e) =>
                  void handleUpdateOpportunityMeta(selectedOpportunity, {
                    nextActionDate: e.target.value || '',
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-600 mb-1">
                Motivo de pérdida (si aplica)
              </label>
              <input
                type="text"
                defaultValue={selectedOpportunity.lost_reason || ''}
                key={`lr-${selectedOpportunity.id}-${selectedOpportunity.lost_reason || ''}`}
                placeholder="Opcional"
                onBlur={(e) => {
                  const val = e.target.value.trim();
                  if (val !== (selectedOpportunity.lost_reason || '')) {
                    void handleUpdateOpportunityMeta(selectedOpportunity, { lostReason: val });
                  }
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>
          </div>

          {/* Log Activity / Communication / Note / Reminder / Next Task */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-slate-200">
            <form
              onSubmit={handleAddActivity}
              className="lg:col-span-5 space-y-3 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 text-xs"
            >
              <div className="flex items-center gap-2 font-bold text-[#101827]">
                <MessageSquare className="w-4 h-4 text-[#2563EB]" />
                <span>Registrar Seguimiento / Comunicación / Tarea</span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <select
                  value={actType}
                  onChange={(e) => setActType(e.target.value as CrmActivityType)}
                  className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="communication">Comunicación</option>
                  <option value="internal_note">Nota interna</option>
                  <option value="activity">Actividad</option>
                  <option value="reminder">Recordatorio</option>
                  <option value="next_task">Próxima tarea</option>
                </select>
                <select
                  value={actChannel}
                  onChange={(e) => setActChannel(e.target.value as CrmChannel)}
                  className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CRM_CHANNELS.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                required
                value={actTitle}
                onChange={(e) => setActTitle(e.target.value)}
                placeholder="Título breve (ej: Llamada de descubrimiento)"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              />

              <textarea
                rows={3}
                value={actDescription}
                onChange={(e) => setActDescription(e.target.value)}
                placeholder="Detalle de la conversación, acuerdos o nota interna..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
              />

              {(actType === 'reminder' || actType === 'next_task' || actType === 'activity') && (
                <div>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    Fecha / Hora programada
                  </label>
                  <input
                    type="datetime-local"
                    value={actDueAt}
                    onChange={(e) => setActDueAt(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold cursor-pointer"
              >
                Guardar en Historial
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <PhoneCall className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Historial Cronológico de la Oportunidad ({selectedOppActivities.length})</span>
                </h4>
              </div>

              {selectedOppActivities.length === 0 ? (
                <div className="p-6 rounded-xl border border-dashed border-slate-200 text-center text-xs text-slate-400">
                  Aún no hay comunicaciones ni notas registradas en esta oportunidad.
                </div>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {selectedOppActivities.map((act) => (
                    <div
                      key={act.id}
                      className="rounded-xl border border-slate-200 bg-white p-3 text-xs flex items-start justify-between gap-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => void handleToggleActivity(act)}
                          className="mt-0.5 text-slate-400 hover:text-[#2563EB] cursor-pointer"
                        >
                          {act.is_completed ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Circle className="w-4 h-4" />
                          )}
                        </button>
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold text-[10px]">
                              {CRM_ACTIVITY_LABELS[act.activity_type]}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] font-bold text-[10px]">
                              {act.channel}
                            </span>
                            <span className="font-bold text-[#101827]">{act.title}</span>
                          </div>
                          {act.description && (
                            <p className="text-slate-600 mt-1 whitespace-pre-line">
                              {act.description}
                            </p>
                          )}
                          <div className="text-[10px] text-slate-400 mt-1">
                            {act.created_by} · {act.created_at.slice(0, 16).replace('T', ' ')}
                            {act.due_at && ` · Vence: ${act.due_at.slice(0, 16).replace('T', ' ')}`}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* NEW OPPORTUNITY MODAL */}
      {showNewOppModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateOpportunity}
            className="w-full max-w-lg rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#101827]">
                <List className="w-4 h-4 text-[#2563EB]" />
                <span>Nueva Oportunidad Comercial</span>
              </div>
              <button
                type="button"
                onClick={() => setShowNewOppModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Nombre de la oportunidad *
              </label>
              <input
                type="text"
                required
                value={oppTitle}
                onChange={(e) => setOppTitle(e.target.value)}
                placeholder="Ej: Sistema de Inventario + Web Corporativa"
                className="w-full px-3 py-2 rounded-lg border border-slate-300"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Prospecto / Cliente
                </label>
                <select
                  value={oppClientId}
                  onChange={(e) => setOppClientId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  <option value="">-- Seleccionar cliente existente --</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.full_name} ({c.business_name || c.email})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Responsable</label>
                <input
                  type="text"
                  value={oppOwner}
                  onChange={(e) => setOppOwner(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Etapa Inicial</label>
                <select
                  value={oppStage}
                  onChange={(e) => setOppStage(e.target.value as CrmStage)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CRM_STAGES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Moneda</label>
                <select
                  value={oppCurrency}
                  onChange={(e) => setOppCurrency(e.target.value as CrmCurrency)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CRM_CURRENCIES.map((cur) => (
                    <option key={cur} value={cur}>
                      {cur}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Importe</label>
                <input
                  type="number"
                  min={0}
                  step="0.01"
                  value={oppValue}
                  onChange={(e) => setOppValue(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Prioridad</label>
                <select
                  value={oppPriority}
                  onChange={(e) => setOppPriority(e.target.value as CrmPriority)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                >
                  {CRM_PRIORITIES.map((pr) => (
                    <option key={pr} value={pr}>
                      {pr}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Próxima acción</label>
                <input
                  type="text"
                  value={oppNextAction}
                  onChange={(e) => setOppNextAction(e.target.value)}
                  placeholder="Ej: Llamar hoy"
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Fecha límite</label>
                <input
                  type="date"
                  value={oppNextActionDate}
                  onChange={(e) => setOppNextActionDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setShowNewOppModal(false)}
                className="px-4 py-2 rounded-lg bg-slate-100 font-semibold text-slate-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold cursor-pointer"
              >
                Crear Oportunidad
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
