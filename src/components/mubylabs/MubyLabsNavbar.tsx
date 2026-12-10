'use client';

import React, { useState, useEffect } from 'react';
import {
  Clock,
  Phone,
  Mail,
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  Terminal,
  Sparkles,
  Search
} from 'lucide-react';
import {
  MUBY_EMAIL,
  MUBY_SCHEDULE,
  MUBY_WHATSAPP_DISPLAY,
  ModalSectionId,
  SOLUTIONS_LIST,
  SECTORS_LIST,
  getWhatsAppLink
} from './mubylabsData';

interface MubyLabsNavbarProps {
  onOpenModal: (section: ModalSectionId) => void;
}

export const MubyLabsNavbar: React.FC<MubyLabsNavbarProps> = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'soluciones' | 'sectores' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToId = (id: string) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Barra superior de información (como WebClic Studio) */}
      <div className="bg-[#08080b] border-b border-white/[0.06] text-[11px] text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar whitespace-nowrap">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3 h-3 text-zinc-500" />
              <span>{MUBY_SCHEDULE}</span>
            </span>
            <a
              href={getWhatsAppLink('Hola MubyLabs, deseo información sobre sus servicios.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span className="font-medium text-zinc-300">{MUBY_WHATSAPP_DISPLAY}</span>
            </a>
            <a
              href={`mailto:${MUBY_EMAIL}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3 h-3 text-zinc-500" />
              <span>{MUBY_EMAIL}</span>
            </a>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="https://www.facebook.com/mubylabs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook MubyLabs"
              className="w-5 h-5 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/mubylabs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram MubyLabs"
              className="w-5 h-5 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-none stroke-current stroke-2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Navbar Principal Oscuro */}
      <div
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[#0a0a0d]/95 backdrop-blur-xl border-white/10 shadow-2xl shadow-black/50'
            : 'bg-[#0a0a0d]/85 backdrop-blur-md border-white/[0.06]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo MubyLabs */}
          <a
            href="#lab"
            onClick={(e) => {
              e.preventDefault();
              scrollToId('lab');
            }}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#ef4444] to-[#b91c1c] flex items-center justify-center text-white shadow-lg shadow-red-600/30 ring-2 ring-red-500/20 group-hover:scale-105 transition-transform">
              <Terminal className="w-4 h-4 stroke-[2.5]" />
            </div>
            <div className="leading-none">
              <span className="text-lg font-black tracking-tight text-white block">
                Muby<span className="text-[#ef4444]">Labs</span>
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-500 block mt-0.5">
                Web & Software
              </span>
            </div>
          </a>

          {/* Enlaces Desktop */}
          <nav className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-zinc-300">
            {/* Dropdown Soluciones */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('soluciones')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => onOpenModal('soluciones')}
                className="flex items-center gap-1 py-2 hover:text-white transition-colors cursor-pointer"
              >
                <span>Soluciones</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
              </button>

              {openDropdown === 'soluciones' && (
                <div className="absolute left-0 top-full pt-1 w-72 z-50">
                  <div className="rounded-xl bg-[#121318] border border-white/10 p-2 shadow-2xl">
                    {SOLUTIONS_LIST.map((sol) => (
                      <button
                        key={sol.id}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenModal('soluciones');
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-white/5 transition-colors flex flex-col gap-0.5 cursor-pointer"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">{sol.title}</span>
                          <span className="text-[10px] text-[#ef4444] font-semibold">{sol.badge}</span>
                        </div>
                        <span className="text-[11px] text-zinc-400 line-clamp-1">{sol.description}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dropdown Sectores */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('sectores')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => onOpenModal('sectores')}
                className="flex items-center gap-1 py-2 hover:text-white transition-colors cursor-pointer"
              >
                <span>Sectores</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500" />
              </button>

              {openDropdown === 'sectores' && (
                <div className="absolute left-0 top-full pt-1 w-64 z-50">
                  <div className="rounded-xl bg-[#121318] border border-white/10 p-2 shadow-2xl">
                    {SECTORS_LIST.map((sec) => (
                      <button
                        key={sec.name}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onOpenModal('sectores');
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <span className="text-xs font-semibold text-white block">{sec.name}</span>
                        <span className="text-[11px] text-zinc-400 line-clamp-1">{sec.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('demos')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Proyectos
            </button>

            <button
              type="button"
              onClick={() => scrollToId('tu-solucion')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Tu solución
            </button>

            <button
              type="button"
              onClick={() => scrollToId('lab')}
              className="flex items-center gap-1.5 text-white font-semibold cursor-pointer"
            >
              <span>Lab</span>
              <span className="px-1.5 py-0.5 rounded bg-[#ef4444] text-white text-[9px] font-black uppercase tracking-wider">
                NUEVO
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('planes')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Planes
            </button>

            <button
              type="button"
              onClick={() => onOpenModal('contacto')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Contacto
            </button>
          </nav>

          {/* Acciones Derecha */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('search')}
              aria-label="Buscar en MubyLabs"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#15161c] border border-white/10 text-xs font-semibold text-zinc-300 hover:text-white hover:border-white/20 transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-zinc-400" />
              <span>ES</span>
            </button>

            <a
              href={getWhatsAppLink('Hola MubyLabs, quiero cotizar una web o sistema para mi negocio.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Cotizar</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menú"
              className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-zinc-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menú Mobile */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0e0f14] border-b border-white/10 px-4 py-4 space-y-2 shadow-2xl">
          {[
            { label: 'Lab — Herramientas gratis', action: () => scrollToId('lab'), badge: 'NUEVO' },
            { label: 'Soluciones & Seguridad', action: () => { setMobileOpen(false); onOpenModal('soluciones'); } },
            { label: 'Sectores', action: () => { setMobileOpen(false); onOpenModal('sectores'); } },
            { label: 'Proyectos y Demos', action: () => { setMobileOpen(false); onOpenModal('demos'); } },
            { label: 'Tu solución 100/100', action: () => scrollToId('tu-solucion') },
            { label: 'Planes', action: () => { setMobileOpen(false); onOpenModal('planes'); } },
            { label: 'Contacto', action: () => { setMobileOpen(false); onOpenModal('contacto'); } },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] text-sm font-semibold text-zinc-200 cursor-pointer"
            >
              <span>{item.label}</span>
              {item.badge ? (
                <span className="px-1.5 py-0.5 rounded bg-[#ef4444] text-white text-[10px] font-black">
                  {item.badge}
                </span>
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-zinc-500" />
              )}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
