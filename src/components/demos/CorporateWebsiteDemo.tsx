'use client';

import React, { useState } from 'react';
import { Building2, CheckCircle2, Globe2, ShieldCheck } from 'lucide-react';
import { Locale } from '@/lib/i18n/types';

export const CorporateWebsiteDemo: React.FC<{ locale: Locale }> = ({ locale }) => {
  const isEs = locale === 'es';
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'standards'>('overview');

  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-[#101827] text-white p-8 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="flex items-center gap-2.5">
            <Building2 className="w-6 h-6 text-[#60A5FA]" />
            <span className="text-base font-extrabold tracking-tight">
              {isEs ? 'Vértice Corporativo · Demo Web' : 'Vertex Corporate · Web Demo'}
            </span>
          </div>
          <div className="flex gap-2">
            {[
              { id: 'overview', label: isEs ? 'Empresa' : 'Overview' },
              { id: 'projects', label: isEs ? 'Divisiones' : 'Divisions' },
              { id: 'standards', label: isEs ? 'Estándares' : 'Standards' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id as typeof activeTab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-2xl space-y-3">
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">
            {isEs
              ? 'Ingeniería corporativa, arquitectura digital y presencia global.'
              : 'Executive corporate presence built for international credibility.'}
          </h1>
          <p className="text-sm text-slate-300">
            {isEs
              ? 'Demostración conceptual de sitio web empresarial adaptable a constructoras, consultoras y firmas B2B.'
              : 'Interactive corporate website concept tailored for B2B engineering firms, construction, and advisory groups.'}
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-10">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Globe2,
                title: isEs ? 'Presencia Bilingüe' : 'Bilingual Reach',
                desc: isEs
                  ? 'Rutas independientes ES / EN preparadas para SEO internacional.'
                  : 'Localized EN / ES routes structured for global search engines.',
              },
              {
                icon: ShieldCheck,
                title: isEs ? 'Confianza Institucional' : 'Executive Trust',
                desc: isEs
                  ? 'Jerarquía visual limpia para presentar servicios, licitaciones y alianzas.'
                  : 'Clear visual hierarchy showcasing services, dossiers, and client portals.',
              },
              {
                icon: CheckCircle2,
                title: isEs ? 'Captura de Prospectos' : 'Lead Routing',
                desc: isEs
                  ? 'Formularios validados conectados a correo corporativo y base de datos.'
                  : 'Validated inquiry routing synced with team email and database.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-2">
                  <Icon className="w-5 h-5 text-[#2563EB]" />
                  <h2 className="text-base font-bold text-[#101827]">{item.title}</h2>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'projects' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: isEs ? 'División Infraestructura & Obras' : 'Infrastructure & Engineering Division',
                desc: isEs ? 'Catálogo técnico de obras y requerimientos por sector.' : 'Technical project dossier and sector requirements.',
              },
              {
                title: isEs ? 'División Consultoría Corporativa' : 'Corporate Advisory Division',
                desc: isEs ? 'Agenda de reuniones ejecutivas y descargas PDF.' : 'Executive consultation scheduling and dossier downloads.',
              },
            ].map((d) => (
              <div key={d.title} className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-5 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101827]">{d.title}</h3>
                <p className="text-xs text-slate-600">{d.desc}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'standards' && (
          <div className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-2">
            <h3 className="text-base font-bold text-[#101827]">
              {isEs ? 'Arquitectura Técnica Corporativa' : 'Corporate Technical Standards'}
            </h3>
            <p className="text-sm text-slate-600">
              {isEs
                ? 'Carga rápida, diseño responsivo, Schema.org JSON-LD y políticas estrictas de seguridad HTTPS.'
                : 'Fast loading times, responsive design, Schema.org JSON-LD, and strict HTTPS security headers.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
