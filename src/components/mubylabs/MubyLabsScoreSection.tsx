'use client';

import React from 'react';
import {
  MessageCircle,
  ArrowRight,
  Check,
  Clock,
  Terminal,
  Globe,
  ShieldCheck
} from 'lucide-react';
import { ModalSectionId, getWhatsAppLink } from './mubylabsData';

interface MubyLabsScoreSectionProps {
  onOpenModal: (section: ModalSectionId) => void;
}

export const MubyLabsScoreSection: React.FC<MubyLabsScoreSectionProps> = ({
  onOpenModal,
}) => {
  const metrics = [
    { label: 'Velocidad de la web', score: 100 },
    { label: 'Posición en Google', score: 100 },
    { label: 'Se ve bien en celular', score: 100 },
    { label: 'Contacto por WhatsApp', score: 100 },
  ];

  return (
    <section
      id="tu-solucion"
      className="relative bg-[#09090c] bg-lab-grid border-t border-white/[0.06] py-20 lg:py-28 overflow-hidden"
    >
      {/* Brillos carmesí sutiles */}
      <div className="pointer-events-none absolute top-10 right-0 w-[460px] h-[460px] rounded-full bg-red-600/15 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-rose-700/12 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Columna Izquierda: Titular y CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-[1.06] tracking-tight">
              ¿Una herramienta
              <br />
              así, hecha a
              <br />
              la medida de
              <br />
              <span className="text-[#ef4444]">tu negocio?</span>
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
              Todo lo que ves en este Lab está hecho con la misma tecnología que usamos en los proyectos de nuestros clientes.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={getWhatsAppLink('Hola MubyLabs, quiero conversar sobre una web o sistema a la medida de mi negocio.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-sm font-bold shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Conversemos</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenModal('demos')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#14151b] hover:bg-[#1b1c24] border border-white/15 text-white text-sm font-semibold transition-all cursor-pointer"
              >
                <span>Ver demos en vivo</span>
                <ArrowRight className="w-4 h-4 text-zinc-400" />
              </button>
            </div>
          </div>

          {/* Columna Derecha: Tarjeta Diagnóstico 100/100 */}
          <div className="lg:col-span-6 relative">
            {/* Pill flotante superior: Sin costo */}
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16171d] border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold shadow-xl mb-3 ml-2">
              <Check className="w-3.5 h-3.5" />
              <span>Sin costo</span>
            </div>

            <div className="rounded-2xl bg-[#111217]/95 border border-white/10 p-5 sm:p-7 shadow-2xl shadow-black/80 relative">
              {/* Cabecera de la tarjeta */}
              <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#ef4444] to-[#b91c1c] flex items-center justify-center text-white shadow-md">
                    <Terminal className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white leading-tight">
                      Tu web con MubyLabs
                    </h3>
                    <span className="text-[11px] text-zinc-500 block">
                      Diagnóstico de ejemplo · tuempresa.com
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#22c55e]/15 border border-[#22c55e]/30 text-[#22c55e] text-[11px] font-bold">
                  Al 100%
                </span>
              </div>

              {/* Bloque central: Gauge 100/100 y 4 Barras */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center py-6">
                {/* Izquierda: Antes 68 -> 100/100 */}
                <div className="sm:col-span-5 flex flex-col items-center justify-center text-center">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ef4444]/15 border border-[#ef4444]/30 text-[#ef4444] text-[10px] font-bold mb-3">
                    Antes 68
                  </span>

                  <div className="w-28 h-28 rounded-full border-[5px] border-[#22c55e] bg-[#0b0c10] flex flex-col items-center justify-center shadow-[0_0_25px_rgba(34,197,94,0.2)]">
                    <span className="text-3xl font-black text-white leading-none">100</span>
                    <span className="text-[10px] text-zinc-400 font-semibold mt-0.5">/100</span>
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-3">
                    Con nosotros
                  </span>
                </div>

                {/* Derecha: 4 métricas al 100 */}
                <div className="sm:col-span-7 space-y-3.5">
                  {metrics.map((m) => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-zinc-300 font-medium">{m.label}</span>
                        <span className="text-[#22c55e] font-bold">{m.score}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/[0.08] overflow-hidden">
                        <div className="h-full w-full rounded-full bg-[#22c55e]" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pie de tarjeta: Cómo lo logramos */}
              <div className="pt-4 border-t border-white/[0.06] space-y-2.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block">
                  Cómo lo logramos
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('soluciones')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16171d] border border-white/10 hover:border-white/25 text-xs font-semibold text-zinc-200 transition-colors cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5 text-blue-400" />
                    <span>Sitio web</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('soluciones')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16171d] border border-white/10 hover:border-white/25 text-xs font-semibold text-zinc-200 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                    <span>Sistemas & Seguridad</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Badge flotante inferior derecho: Respuesta en 24 h */}
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#16171d] border border-white/10 text-xs font-semibold text-zinc-200 shadow-2xl absolute -bottom-4 right-4">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>Respuesta en 24 h</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
