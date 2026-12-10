'use client';

import React, { useState } from 'react';
import {
  Wrench,
  Activity,
  Palette,
  Globe,
  ArrowRight,
  Copy,
  Check,
  Rocket,
  Compass,
  Sparkles
} from 'lucide-react';
import { LabToolId } from './mubylabsData';

interface MubyLabsLabHeroProps {
  activeTool: LabToolId;
  onSelectTool: (tool: LabToolId) => void;
}

type IntentFilter = 'all' | 'start' | 'assess' | 'brand';

export const MubyLabsLabHero: React.FC<MubyLabsLabHeroProps> = ({
  activeTool,
  onSelectTool,
}) => {
  const [intentFilter, setIntentFilter] = useState<IntentFilter>('all');
  const [copiedMini, setCopiedMini] = useState(false);

  const handleIntentClick = (filter: IntentFilter, targetTool?: LabToolId) => {
    setIntentFilter(filter);
    if (targetTool) {
      onSelectTool(targetTool);
    }
  };

  const handleCardSelect = (tool: LabToolId) => {
    onSelectTool(tool);
    const el = document.getElementById('herramienta-activa');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleCopyDemoCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText('MUBY-WEB-S30-169-R4K');
    setCopiedMini(true);
    setTimeout(() => setCopiedMini(false), 1800);
  };

  const isVisible = (cardIntent: IntentFilter) =>
    intentFilter === 'all' || intentFilter === cardIntent;

  return (
    <section
      id="lab"
      className="relative bg-[#0a0a0d] bg-lab-grid pt-8 pb-14 lg:pt-12 lg:pb-16 overflow-hidden"
    >
      {/* Brillos radiales rojo carmesí sutiles estilo WebClic */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[480px] h-[480px] rounded-full bg-red-600/15 blur-[140px]" />
      <div className="pointer-events-none absolute top-12 right-0 w-[440px] h-[440px] rounded-full bg-rose-700/12 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb superior */}
        <div className="text-xs text-zinc-500 flex items-center gap-2 mb-5">
          <span>Inicio</span>
          <span>/</span>
          <span className="text-zinc-300 font-medium">Lab</span>
        </div>

        {/* Pill Superior */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131419] border border-white/10 text-xs font-medium text-zinc-300 mb-6 shadow-md">
          <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse" />
          <span>MubyLabs Lab · Gratis y sin registro</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Columna Izquierda: Titular, Subtítulo, Filtros y Stats */}
          <div className="lg:col-span-6 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.45rem] font-black text-white leading-[1.06] tracking-tight">
              Herramientas
              <br />
              que trabajan
              <br />
              <span className="text-[#ef4444]">para tu negocio</span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-400 max-w-lg leading-relaxed">
              Arma tu proyecto y llévate tu código de resumen, diagnostica tu madurez digital, crea la paleta de tu marca y mira cómo te verías en Google. Todo en tu navegador, en minutos.
            </p>

            {/* Filtros de intención */}
            <div className="space-y-2.5 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500 block">
                ¿Qué te trae por aquí?
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleIntentClick('all')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    intentFilter === 'all'
                      ? 'bg-[#ef4444] text-white shadow-lg shadow-red-600/25'
                      : 'bg-[#14151b] text-zinc-300 border border-white/10 hover:border-white/25'
                  }`}
                >
                  Todas
                </button>
                <button
                  type="button"
                  onClick={() => handleIntentClick('start', 'builder')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    intentFilter === 'start'
                      ? 'bg-[#ef4444] text-white shadow-lg shadow-red-600/25'
                      : 'bg-[#14151b] text-zinc-300 border border-white/10 hover:border-white/25'
                  }`}
                >
                  <Rocket className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Empezar un proyecto</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleIntentClick('assess', 'test')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    intentFilter === 'assess'
                      ? 'bg-[#ef4444] text-white shadow-lg shadow-red-600/25'
                      : 'bg-[#14151b] text-zinc-300 border border-white/10 hover:border-white/25'
                  }`}
                >
                  <Compass className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Saber cómo estoy</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleIntentClick('brand', 'palette')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    intentFilter === 'brand'
                      ? 'bg-[#ef4444] text-white shadow-lg shadow-red-600/25'
                      : 'bg-[#14151b] text-zinc-300 border border-white/10 hover:border-white/25'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Mejorar mi marca</span>
                </button>
              </div>
            </div>

            {/* Stats inferiores */}
            <div className="pt-5 border-t border-white/[0.07] flex flex-wrap items-center gap-6 sm:gap-8 text-xs text-zinc-400">
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black text-white">4</span>
                <span>herramientas</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black text-white">2 min</span>
                <span>promedio de uso</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black text-white">S/ 0</span>
                <span>de costo, sin registro</span>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Grid 2x2 de Herramientas Interactivas */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Tarjeta 1: Arma tu proyecto */}
            <div
              onClick={() => handleCardSelect('builder')}
              className={`group rounded-2xl bg-[#111216] border transition-all duration-300 p-4 flex flex-col justify-between cursor-pointer ${
                activeTool === 'builder'
                  ? 'border-[#ef4444]/60 shadow-[0_0_30px_rgba(239,68,68,0.14)]'
                  : 'border-white/10 hover:border-white/25'
              } ${!isVisible('start') ? 'opacity-40' : ''}`}
            >
              {/* Preview interno */}
              <div className="rounded-xl bg-[#0b0c10] border border-white/[0.06] p-3.5 mb-4 relative overflow-hidden">
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-red-500/20 blur-2xl pointer-events-none" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 block">
                  Tu código de proyecto
                </span>
                <div className="mt-1.5 font-mono text-xs font-bold text-zinc-200 tracking-wide">
                  MUBY-WEB-S30-169-R4K
                </div>
                <button
                  type="button"
                  onClick={handleCopyDemoCode}
                  className="mt-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white text-[#0a0a0d] text-[10px] font-bold hover:bg-zinc-200 transition-colors cursor-pointer"
                >
                  {copiedMini ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedMini ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>

              {/* Pie de tarjeta */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#ef4444]/15 border border-[#ef4444]/30 text-[#ef4444] flex items-center justify-center">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-tight">Arma tu proyecto</h3>
                    <span className="text-[11px] text-zinc-400">En 3 pasos</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>

            {/* Tarjeta 2: Test digital */}
            <div
              onClick={() => handleCardSelect('test')}
              className={`group rounded-2xl bg-[#111216] border transition-all duration-300 p-4 flex flex-col justify-between cursor-pointer ${
                activeTool === 'test'
                  ? 'border-[#22c55e]/60 shadow-[0_0_30px_rgba(34,197,94,0.14)]'
                  : 'border-white/10 hover:border-white/25'
              } ${!isVisible('assess') ? 'opacity-40' : ''}`}
            >
              <div className="rounded-xl bg-[#0b0c10] border border-white/[0.06] p-3.5 mb-4 flex items-center gap-3 relative overflow-hidden">
                <div className="absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-emerald-500/15 blur-2xl pointer-events-none" />
                <div className="w-12 h-12 rounded-full border-[3px] border-[#22c55e] flex items-center justify-center shrink-0 shadow-inner">
                  <span className="text-sm font-black text-white">82</span>
                </div>
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500 block">
                    Madurez Digital
                  </span>
                  <span className="text-xs font-bold text-[#22c55e]">En crecimiento</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#22c55e]/15 border border-[#22c55e]/30 text-[#22c55e] flex items-center justify-center">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-tight">Test digital</h3>
                    <span className="text-[11px] text-zinc-400">Diagnóstico en 2 min</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>

            {/* Tarjeta 3: Paleta de marca */}
            <div
              onClick={() => handleCardSelect('palette')}
              className={`group rounded-2xl bg-[#111216] border transition-all duration-300 p-4 flex flex-col justify-between cursor-pointer ${
                activeTool === 'palette'
                  ? 'border-violet-500/60 shadow-[0_0_30px_rgba(139,92,246,0.14)]'
                  : 'border-white/10 hover:border-white/25'
              } ${!isVisible('brand') ? 'opacity-40' : ''}`}
            >
              <div className="rounded-xl bg-[#0b0c10] border border-white/[0.06] p-3.5 mb-4">
                <div className="flex items-center gap-1.5">
                  {['#E63946', '#18181B', '#F59E0B', '#22C55E', '#FFFFFF'].map((hex) => (
                    <span
                      key={hex}
                      style={{ backgroundColor: hex }}
                      className="h-7 flex-1 rounded-md border border-white/10"
                    />
                  ))}
                </div>
                <div className="mt-2 flex items-center gap-2 text-[9px] font-mono text-zinc-500">
                  <span>#E63946</span>
                  <span>#18181B</span>
                  <span>#F59E0B</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-400 flex items-center justify-center">
                    <Palette className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-tight">Paleta de marca</h3>
                    <span className="text-[11px] text-zinc-400">Colores al instante</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>

            {/* Tarjeta 4: Vista en Google */}
            <div
              onClick={() => handleCardSelect('seo')}
              className={`group rounded-2xl bg-[#111216] border transition-all duration-300 p-4 flex flex-col justify-between cursor-pointer ${
                activeTool === 'seo'
                  ? 'border-blue-500/60 shadow-[0_0_30px_rgba(59,130,246,0.14)]'
                  : 'border-white/10 hover:border-white/25'
              } ${!isVisible('brand') ? 'opacity-40' : ''}`}
            >
              <div className="rounded-xl bg-white p-3 mb-4 text-left shadow-sm">
                <span className="text-[9px] text-zinc-500 block">tuempresa.com</span>
                <span className="text-xs font-bold text-[#1a0dab] block truncate">
                  Tu negocio, primero en Google
                </span>
                <span className="text-[10px] text-zinc-600 block truncate mt-0.5">
                  Así se verá tu título y tu descripción
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center font-black text-sm">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-tight">Vista en Google</h3>
                    <span className="text-[11px] text-zinc-400">Simulador SEO</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
