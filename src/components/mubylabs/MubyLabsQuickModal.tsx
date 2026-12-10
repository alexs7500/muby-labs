'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  MessageCircle,
  CheckCircle2,
  ArrowRight,
  Search,
  ShieldCheck,
  Sparkles,
  Wrench,
  Activity,
  Palette,
  Globe
} from 'lucide-react';
import {
  LabToolId,
  ModalSectionId,
  MUBY_WHATSAPP_DISPLAY,
  PLANS_LIST,
  SECTORS_LIST,
  SOLUTIONS_LIST,
  getWhatsAppLink
} from './mubylabsData';

interface MubyLabsQuickModalProps {
  section: ModalSectionId;
  onClose: () => void;
  onSelectTool: (tool: LabToolId) => void;
}

export const MubyLabsQuickModal: React.FC<MubyLabsQuickModalProps> = ({
  section,
  onClose,
  onSelectTool,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactCompany, setContactCompany] = useState('');
  const [contactService, setContactService] = useState('Página Web Empresarial');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (section) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [section, onClose]);

  if (!section) return null;

  const handleJumpTool = (tool: LabToolId) => {
    onSelectTool(tool);
    onClose();
    const el = document.getElementById('herramienta-activa');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola MubyLabs! Soy ${contactName || 'cliente'}${contactCompany ? ` de ${contactCompany}` : ''}. Me interesa cotizar: ${contactService}.`;
    window.open(getWhatsAppLink(msg), '_blank', 'noopener,noreferrer');
  };

  const searchableItems = [
    { title: 'Arma tu proyecto ideal', category: 'Herramienta Lab', action: () => handleJumpTool('builder'), icon: Wrench },
    { title: 'Test de madurez digital', category: 'Herramienta Lab', action: () => handleJumpTool('test'), icon: Activity },
    { title: 'Paleta de marca', category: 'Herramienta Lab', action: () => handleJumpTool('palette'), icon: Palette },
    { title: 'Simulador Vista en Google', category: 'Herramienta Lab', action: () => handleJumpTool('seo'), icon: Globe },
    ...SOLUTIONS_LIST.map((s) => ({
      title: s.title,
      category: s.category,
      action: () => window.open(getWhatsAppLink(`Hola MubyLabs, deseo información sobre ${s.title}.`), '_blank'),
      icon: ShieldCheck,
    })),
  ].filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#111216] border border-white/10 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="absolute top-5 right-5 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {(section === 'demos' || section === 'soluciones') && (
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ef4444]/15 border border-[#ef4444]/30 text-[#ef4444] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{section === 'demos' ? 'Demos & Proyectos MubyLabs' : 'Soluciones & Ciberseguridad'}</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-3">
                Tecnología diseñada para vender y proteger tu negocio
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SOLUTIONS_LIST.map((sol) => (
                <div
                  key={sol.id}
                  className="rounded-xl bg-[#16171d] border border-white/10 p-5 flex flex-col justify-between gap-4 hover:border-[#ef4444]/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        {sol.category}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#22c55e]/15 text-[#22c55e] text-[10px] font-bold">
                        {sol.metrics}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white">{sol.title}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">{sol.description}</p>
                    <ul className="pt-2 space-y-1.5">
                      {sol.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={getWhatsAppLink(`Hola MubyLabs, quiero ver un demo o cotizar: ${sol.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-bold transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Solicitar demo por WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'sectores' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ef4444]">
                Especialización por industria
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Sectores con soluciones a medida
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SECTORS_LIST.map((sec) => (
                <div key={sec.name} className="rounded-xl bg-[#16171d] border border-white/10 p-4 space-y-2">
                  <h4 className="text-sm font-bold text-white">{sec.name}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{sec.desc}</p>
                  <a
                    href={getWhatsAppLink(`Hola MubyLabs, tengo una empresa del rubro "${sec.name}" y quiero cotizar.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#22c55e] hover:underline pt-1"
                  >
                    <span>Cotizar solución</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'planes' && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ef4444]">
                Planes MubyLabs · Seguridad SSL incluida
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
                Elige el plan ideal para tu negocio
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PLANS_LIST.map((plan) => (
                <div
                  key={plan.id}
                  className={`rounded-xl p-5 flex flex-col justify-between border ${
                    plan.highlight
                      ? 'bg-[#16171d] border-[#ef4444]/60 shadow-lg shadow-red-900/15'
                      : 'bg-[#14151a] border-white/10'
                  }`}
                >
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/5 text-[10px] font-bold uppercase text-zinc-300">
                      {plan.tag}
                    </span>
                    <h4 className="text-lg font-black text-white">{plan.name}</h4>
                    <p className="text-xs text-zinc-400">{plan.desc}</p>
                    <ul className="space-y-2 pt-2">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-xs text-zinc-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={getWhatsAppLink(`Hola MubyLabs, me interesa cotizar el plan: ${plan.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      plan.highlight
                        ? 'bg-[#22c55e] hover:bg-[#16a34a] text-white'
                        : 'bg-white/10 hover:bg-white/15 text-white'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Cotizar {plan.name}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {section === 'contacto' && (
          <div className="space-y-6 max-w-xl mx-auto">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#ef4444]">
                Contacto directo · {MUBY_WHATSAPP_DISPLAY}
              </span>
              <h3 className="text-2xl font-black text-white mt-1">
                Conversemos sobre tu proyecto
              </h3>
              <p className="text-xs text-zinc-400 mt-1">
                Completa tus datos y te atendemos directamente por WhatsApp en menos de 2 horas.
              </p>
            </div>
            <form onSubmit={handleContactSubmit} className="space-y-3.5">
              <div>
                <label className="text-xs text-zinc-400 block mb-1">Tu nombre</label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Ej. Carlos Mendoza"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#16171d] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ef4444]"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400 block mb-1">Empresa o negocio</label>
                <input
                  type="text"
                  value={contactCompany}
                  onChange={(e) => setContactCompany(e.target.value)}
                  placeholder="Ej. Ferretería Central"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#16171d] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ef4444]"
                />
              </div>
              <div>
                <label className="text-xs text-zinc-400 block mb-1">¿Qué necesitas?</label>
                <select
                  value={contactService}
                  onChange={(e) => setContactService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#16171d] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ef4444]"
                >
                  <option>Página Web Empresarial</option>
                  <option>Tienda Virtual (Yape / Plin / Tarjetas)</option>
                  <option>Sistema de Inventario / Facturación SUNAT</option>
                  <option>Sistema a Medida & Ciberseguridad</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-sm font-bold transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Enviar por WhatsApp ({MUBY_WHATSAPP_DISPLAY})</span>
              </button>
            </form>
          </div>
        )}

        {section === 'search' && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#16171d] border border-white/10">
              <Search className="w-4 h-4 text-[#ef4444]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar herramientas, sistemas a medida, seguridad SSL..."
                className="w-full bg-transparent text-sm text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5 max-h-72 overflow-y-auto">
              {searchableItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-white/5 transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#ef4444]" />
                      <div>
                        <span className="text-sm font-semibold text-white block">{item.title}</span>
                        <span className="text-[11px] text-zinc-500">{item.category}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-500" />
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
