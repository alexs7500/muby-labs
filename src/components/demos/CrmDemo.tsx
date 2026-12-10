'use client';

import React, { useState } from 'react';
import { BarChart3, CheckSquare, Users, ArrowRight } from 'lucide-react';
import { Locale } from '@/lib/i18n/types';

type DealStage = 'Prospect' | 'Proposal' | 'Negotiation' | 'Won';

interface Deal {
  id: string;
  company: string;
  contact: string;
  value: number;
  stage: DealStage;
}

export const CrmDemo: React.FC<{ locale: Locale }> = ({ locale }) => {
  const isEs = locale === 'es';
  const [deals, setDeals] = useState<Deal[]>([
    { id: 'd1', company: 'Apex Medical Group', contact: 'Rachel Lin', value: 4200, stage: 'Proposal' },
    { id: 'd2', company: 'Andes Distribution', contact: 'Mateo Quispe', value: 6500, stage: 'Negotiation' },
    { id: 'd3', company: 'Northstar Retail', contact: 'Claire Bennett', value: 2800, stage: 'Prospect' },
    { id: 'd4', company: 'Soluciones Pacifico', contact: 'Luis Paredes', value: 3900, stage: 'Won' },
  ]);

  const [tasks, setTasks] = useState([
    { id: 't1', label: isEs ? 'Enviar propuesta técnica a Apex Medical' : 'Send technical proposal to Apex Medical', done: false },
    { id: 't2', label: isEs ? 'Agendar demo de inventario con Andes Distribution' : 'Schedule inventory demo with Andes Distribution', done: true },
  ]);

  const stages: DealStage[] = ['Prospect', 'Proposal', 'Negotiation', 'Won'];

  const advanceStage = (id: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const idx = stages.indexOf(d.stage);
        const nextStage = stages[(idx + 1) % stages.length];
        return { ...d, stage: nextStage };
      })
    );
  };

  const totalPipeline = deals.reduce((acc, d) => acc + d.value, 0);
  const wonRevenue = deals.filter((d) => d.stage === 'Won').reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#101827] flex items-center gap-2.5">
            <Users className="w-6 h-6 text-[#2563EB]" />
            <span>{isEs ? 'Plataforma CRM Empresarial' : 'CRM Business Platform'}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isEs
              ? 'Administra clientes, prospectos, oportunidades comerciales, tareas y métricas en vivo.'
              : 'Manage clients, leads, deal pipeline stages, follow-up tasks, and pipeline metrics.'}
          </p>
        </div>

        <div className="flex gap-3">
          <div className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200">
            <span className="text-[11px] text-slate-500 block">Pipeline</span>
            <span className="text-lg font-extrabold text-[#101827]">${totalPipeline.toLocaleString()}</span>
          </div>
          <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <span className="text-[11px] text-emerald-700 block">{isEs ? 'Ganado' : 'Won'}</span>
            <span className="text-lg font-extrabold text-emerald-700">${wonRevenue.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Pipeline Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stages.map((stage) => {
          const stageDeals = deals.filter((d) => d.stage === stage);
          return (
            <div key={stage} className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-600">
                <span>{stage}</span>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[#101827]">
                  {stageDeals.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {stageDeals.map((deal) => (
                  <div key={deal.id} className="rounded-lg bg-white border border-slate-200 p-3.5 space-y-2 shadow-2xs">
                    <span className="text-sm font-bold text-[#101827] block">{deal.company}</span>
                    <span className="text-xs text-slate-500 block">{deal.contact}</span>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="text-xs font-extrabold text-[#2563EB]">
                        ${deal.value.toLocaleString()}
                      </span>
                      <button
                        type="button"
                        onClick={() => advanceStage(deal.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 hover:text-[#2563EB] cursor-pointer"
                      >
                        <span>{isEs ? 'Mover' : 'Advance'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Follow-up Tasks */}
      <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#101827] flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-[#2563EB]" />
            <span>{isEs ? 'Tareas Comerciales' : 'Commercial Follow-up Tasks'}</span>
          </h2>
          <BarChart3 className="w-4 h-4 text-slate-400" />
        </div>
        <div className="space-y-2">
          {tasks.map((t) => (
            <label
              key={t.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm cursor-pointer"
            >
              <input
                type="checkbox"
                checked={t.done}
                onChange={() =>
                  setTasks((prev) =>
                    prev.map((item) => (item.id === t.id ? { ...item, done: !item.done } : item))
                  )
                }
                className="w-4 h-4 accent-[#2563EB]"
              />
              <span className={t.done ? 'line-through text-slate-400' : 'text-[#101827] font-medium'}>
                {t.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};
