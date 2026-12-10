'use client';

import React from 'react';
import Link from 'next/link';
import {
  Terminal,
  MessageCircle,
  ArrowUpRight,
  Mail,
  Clock,
  ArrowUp,
  Search
} from 'lucide-react';
import {
  MUBY_EMAIL,
  MUBY_SCHEDULE,
  MUBY_WHATSAPP_DISPLAY,
  ModalSectionId,
  SECTORS_LIST,
  getWhatsAppLink
} from './mubylabsData';

interface MubyLabsFooterProps {
  onOpenModal: (section: ModalSectionId) => void;
}

export const MubyLabsFooter: React.FC<MubyLabsFooterProps> = ({ onOpenModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <footer className="relative bg-[#070709] border-t border-white/[0.06] pt-16 pb-6 overflow-hidden">
        {/* Brillo carmesí en el lateral izquierdo como WebClic */}
        <div className="pointer-events-none absolute -top-20 -left-24 w-[420px] h-[420px] rounded-full bg-red-700/15 blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            {/* Columna 1: Marca & WhatsApp Card (4 cols) */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#ef4444] to-[#b91c1c] flex items-center justify-center text-white shadow-lg shadow-red-600/30">
                  <Terminal className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="leading-none">
                  <span className="text-xl font-black tracking-tight text-white block">
                    Muby<span className="text-[#ef4444]">Labs</span>
                  </span>
                  <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-500 block mt-0.5">
                    Diseño Web & Software
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 max-w-xs leading-relaxed">
                Creamos soluciones digitales seguras que impulsan el crecimiento de tu empresa.
              </p>

              {/* Caja destacada de WhatsApp */}
              <a
                href={getWhatsAppLink('Hola MubyLabs, deseo cotizar un proyecto web o sistema para mi negocio.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between max-w-xs p-3 rounded-xl bg-[#0d1f14] border border-[#22c55e]/35 hover:border-[#22c55e] transition-all shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#22c55e] text-white flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <span className="text-[10px] text-emerald-300/80 block font-medium">
                      Cotizar ahora
                    </span>
                    <span className="text-sm font-black text-white tracking-wide">
                      {MUBY_WHATSAPP_DISPLAY}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              <div className="space-y-1.5 text-xs text-zinc-400 pt-1">
                <a
                  href={`mailto:${MUBY_EMAIL}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#ef4444]" />
                  <span>{MUBY_EMAIL}</span>
                </a>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#ef4444]" />
                  <span>{MUBY_SCHEDULE}</span>
                </div>
              </div>

              {/* Redes sociales */}
              <div className="flex items-center gap-2 pt-1">
                <a
                  href="https://www.facebook.com/mubylabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-white/25 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/mubylabs"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 hover:border-white/25 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current stroke-2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Columna 2: SOLUCIONES (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
                <span>Soluciones</span>
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
                {[
                  'Sitios web empresariales',
                  'Sistemas a medida',
                  'Seguridad Web & Auditoría',
                  'Dashboards / Power BI',
                  'Google Ads & SEO',
                  'Automatización digital',
                ].map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => onOpenModal('soluciones')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna 3: EMPRESA (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
                <span>Empresa</span>
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('demos')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Proyectos y Demos
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToId('tu-solucion')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Tu solución 100/100
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToId('lab')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Lab — Herramientas gratis
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('planes')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Planes y Precios
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModal('contacto')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contacto
                  </button>
                </li>
                <li>
                  <Link href="/servicios/diseno-web" className="hover:text-white transition-colors">
                    Catálogo Diseño Web
                  </Link>
                </li>
              </ul>
            </div>

            {/* Columna 4: SECTORES (2 cols) */}
            <div className="lg:col-span-2 space-y-3">
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-400 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
                <span>Sectores</span>
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-400">
                {SECTORS_LIST.slice(0, 5).map((sec) => (
                  <li key={sec.name}>
                    <button
                      type="button"
                      onClick={() => onOpenModal('sectores')}
                      className="hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {sec.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Marca gigante en watermark al fondo */}
          <div className="select-none pointer-events-none py-2 overflow-hidden flex justify-center">
            <span className="text-[16vw] sm:text-[13vw] lg:text-[10.5rem] font-black tracking-tighter text-white/[0.04] leading-none">
              MubyLabs
            </span>
          </div>

          {/* Barra inferior copyright + controles */}
          <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-500">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Volver arriba"
                className="w-7 h-7 rounded-md bg-[#ef4444] hover:bg-[#dc2626] text-white flex items-center justify-center transition-colors cursor-pointer shadow-md"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('search')}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#121318] border border-white/10 hover:border-white/20 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <Search className="w-3 h-3 text-[#ef4444]" />
                <span>Buscar</span>
                <kbd className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] font-mono text-zinc-400">
                  Ctrl K
                </kbd>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <span>© 2026 MubyLabs. Todos los derechos reservados.</span>
              <Link href="/terminos-y-condiciones" className="hover:text-zinc-300 transition-colors">
                Términos
              </Link>
              <Link href="/libro-de-reclamaciones" className="hover:text-zinc-300 transition-colors">
                Libro de Reclamaciones
              </Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Botón Flotante WhatsApp Inferior Derecha */}
      <a
        href={getWhatsAppLink('Hola MubyLabs, deseo cotizar una página web o sistema a medida.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chatear por WhatsApp con MubyLabs"
        title={`WhatsApp MubyLabs: ${MUBY_WHATSAPP_DISPLAY}`}
        className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-[#22c55e] hover:bg-[#16a34a] text-white flex items-center justify-center shadow-xl shadow-emerald-500/30 animate-pulso-wa hover:scale-110 active:scale-95 transition-all"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </a>
    </>
  );
};
