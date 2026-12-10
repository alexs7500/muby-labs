'use client';

import React, { useState } from 'react';
import {
  Wrench,
  Sprout,
  RefreshCw,
  Zap,
  Globe,
  ShoppingCart,
  Cpu,
  ShieldCheck,
  Target,
  TrendingUp,
  Layers,
  Copy,
  Check,
  MessageCircle,
  RotateCcw,
  Activity,
  Palette,
  Search
} from 'lucide-react';
import { LabToolId, getWhatsAppLink } from './mubylabsData';

interface MubyLabsInteractiveLabProps {
  activeTool: LabToolId;
  onSelectTool: (tool: LabToolId) => void;
}

const PRESET_PALETTES = [
  { name: 'MubyLabs Carmesí', colors: ['#EF4444', '#0A0A0D', '#18181B', '#22C55E', '#FFFFFF'] },
  { name: 'Fintech Esmeralda', colors: ['#10B981', '#061210', '#132A23', '#F59E0B', '#F8FAFC'] },
  { name: 'Corporativo Azul', colors: ['#3B82F6', '#090D16', '#1E293B', '#38BDF8', '#FFFFFF'] },
  { name: 'Industrial Acero', colors: ['#F97316', '#111111', '#27272A', '#EAB308', '#F4F4F5'] },
];

export const MubyLabsInteractiveLab: React.FC<MubyLabsInteractiveLabProps> = ({
  activeTool,
  onSelectTool,
}) => {
  // Estado para "Arma tu proyecto ideal"
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [projectState, setProjectState] = useState<{ label: string; code: string } | null>(null);
  const [projectType, setProjectType] = useState<{ label: string; code: string } | null>(null);
  const [projectGoal, setProjectGoal] = useState<{ label: string; code: string } | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Estado para "Test digital"
  const [testAnswers, setTestAnswers] = useState<number[]>([25, 20, 20, 17]);

  // Estado para "Paleta de marca"
  const [selectedPalette, setSelectedPalette] = useState(PRESET_PALETTES[0]);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  // Estado para "Vista en Google"
  const [seoDomain, setSeoDomain] = useState('tuempresa.com');
  const [seoTitle, setSeoTitle] = useState('Diseño Web y Sistemas a Medida en Lima | Tu Empresa');
  const [seoDesc, setSeoDesc] = useState(
    'Impulsa tus ventas con una página web rápida 100/100 en Google, certificado SSL y botón directo a WhatsApp. Cotiza gratis hoy.'
  );

  const generatedCode = `MUBY-${projectState?.code || 'NEW'}-${projectType?.code || 'WEB'}-${projectGoal?.code || 'CLI'}`;

  const resetBuilder = () => {
    setStep(1);
    setProjectState(null);
    setProjectType(null);
    setProjectGoal(null);
  };

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(generatedCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const totalTestScore = testAnswers.reduce((acc, v) => acc + v, 0);
  const testStatus =
    totalTestScore >= 80
      ? { label: 'Madurez Alta', color: 'text-[#22c55e]', border: 'border-[#22c55e]' }
      : totalTestScore >= 55
      ? { label: 'En crecimiento', color: 'text-amber-400', border: 'border-amber-400' }
      : { label: 'Requiere optimización', color: 'text-[#ef4444]', border: 'border-[#ef4444]' };

  return (
    <section id="herramienta-activa" className="bg-[#0a0a0d] pb-20 pt-2">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Selector rápido sutil entre las 4 herramientas */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-5">
          {[
            { id: 'builder' as LabToolId, label: 'Arma tu proyecto', icon: Wrench },
            { id: 'test' as LabToolId, label: 'Test digital', icon: Activity },
            { id: 'palette' as LabToolId, label: 'Paleta de marca', icon: Palette },
            { id: 'seo' as LabToolId, label: 'Vista en Google', icon: Search },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTool === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTool(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-white/10 text-white border border-white/20'
                    : 'text-zinc-500 hover:text-zinc-300 border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tarjeta Workspace Principal */}
        <div className="rounded-2xl bg-[#111216] border border-white/10 p-6 sm:p-8 shadow-2xl shadow-black/60">
          {activeTool === 'builder' && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#ef4444]/15 border border-[#ef4444]/30 text-[#ef4444] flex items-center justify-center shrink-0 mt-0.5">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-white">
                      Arma tu proyecto ideal
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-400 mt-1 max-w-xl">
                      Responde 3 preguntas y te armamos el plan exacto de tu proyecto, con un código que resume tus respuestas para enviárnoslo en un toque.
                    </p>
                  </div>
                </div>
                {step > 1 && (
                  <button
                    type="button"
                    onClick={resetBuilder}
                    className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reiniciar</span>
                  </button>
                )}
              </div>

              {/* Barra de progreso roja-naranja */}
              <div className="h-1 w-full bg-white/[0.08] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#ef4444] to-orange-500 transition-all duration-300"
                  style={{ width: step === 1 ? '33%' : step === 2 ? '66%' : '100%' }}
                />
              </div>

              {step === 1 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-[#ef4444] text-white text-xs font-black flex items-center justify-center">
                      1
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      ¿En qué estado está tu proyecto?
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {[
                      {
                        label: 'Empiezo de cero',
                        desc: 'No tengo nada aún',
                        code: 'CERO',
                        icon: Sprout,
                      },
                      {
                        label: 'Rediseño',
                        desc: 'Ya tengo web pero quiero mejorarla',
                        code: 'RED',
                        icon: RefreshCw,
                      },
                      {
                        label: 'Lo necesito ya',
                        desc: 'Entrega prioritaria',
                        code: 'YA',
                        icon: Zap,
                      },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setProjectState({ label: opt.label, code: opt.code });
                            setStep(2);
                          }}
                          className="text-left p-4 rounded-xl bg-[#16171d] border border-white/[0.08] hover:border-[#ef4444]/60 hover:bg-[#1a1b22] transition-all group cursor-pointer"
                        >
                          <Icon className="w-4 h-4 text-[#ef4444] mb-2.5 group-hover:scale-110 transition-transform" />
                          <span className="text-sm font-bold text-white block">{opt.label}</span>
                          <span className="text-xs text-zinc-400 block mt-0.5">{opt.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-[#ef4444] text-white text-xs font-black flex items-center justify-center">
                      2
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      ¿Qué solución necesitas construir?
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {[
                      { label: 'Sitio Web Empresarial', desc: 'Landing o web corporativa veloz', code: 'WEB', icon: Globe },
                      { label: 'Tienda Virtual / E-Commerce', desc: 'Carrito, Yape, Plin y tarjetas', code: 'SHOP', icon: ShoppingCart },
                      { label: 'Sistema a Medida / ERP', desc: 'Inventario, POS, CRM o SUNAT', code: 'SYS', icon: Cpu },
                      { label: 'Seguridad & Auditoría Web', desc: 'Blindaje SSL, 2FA, WAF y backups', code: 'SEC', icon: ShieldCheck },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setProjectType({ label: opt.label, code: opt.code });
                            setStep(3);
                          }}
                          className="text-left p-4 rounded-xl bg-[#16171d] border border-white/[0.08] hover:border-[#ef4444]/60 hover:bg-[#1a1b22] transition-all group cursor-pointer flex items-start gap-3"
                        >
                          <Icon className="w-4 h-4 text-[#ef4444] mt-0.5 shrink-0" />
                          <div>
                            <span className="text-sm font-bold text-white block">{opt.label}</span>
                            <span className="text-xs text-zinc-400 block mt-0.5">{opt.desc}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-md bg-[#ef4444] text-white text-xs font-black flex items-center justify-center">
                      3
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-white">
                      ¿Cuál es tu objetivo principal?
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {[
                      { label: 'Conseguir más clientes', desc: 'Posicionamiento en Google y WhatsApp', code: 'CLI', icon: Target },
                      { label: 'Automatizar operaciones', desc: 'Controlar stock, citas o ventas', code: 'AUT', icon: Layers },
                      { label: 'Escalar ingresos 24/7', desc: 'Presencia sólida y seguridad total', code: 'ESC', icon: TrendingUp },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => {
                            setProjectGoal({ label: opt.label, code: opt.code });
                            setStep(4);
                          }}
                          className="text-left p-4 rounded-xl bg-[#16171d] border border-white/[0.08] hover:border-[#ef4444]/60 hover:bg-[#1a1b22] transition-all group cursor-pointer"
                        >
                          <Icon className="w-4 h-4 text-[#ef4444] mb-2.5" />
                          <span className="text-sm font-bold text-white block">{opt.label}</span>
                          <span className="text-xs text-zinc-400 block mt-0.5">{opt.desc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="rounded-xl bg-[#0b0c10] border border-white/10 p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 block">
                        Tu código de proyecto generado
                      </span>
                      <div className="font-mono text-lg sm:text-xl font-black text-white mt-1">
                        {generatedCode}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-[#0a0a0d] text-xs font-bold hover:bg-zinc-200 transition-colors cursor-pointer self-start"
                    >
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedCode ? 'Código copiado' : 'Copiar código'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/[0.06] text-xs">
                    <div className="p-3 rounded-lg bg-white/[0.03]">
                      <span className="text-zinc-500 block">Estado</span>
                      <span className="text-white font-semibold">{projectState?.label}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.03]">
                      <span className="text-zinc-500 block">Solución</span>
                      <span className="text-white font-semibold">{projectType?.label}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-white/[0.03]">
                      <span className="text-zinc-500 block">Objetivo</span>
                      <span className="text-white font-semibold">{projectGoal?.label}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={getWhatsAppLink(
                        `Hola MubyLabs! Armé mi proyecto en el Lab.\nCódigo: ${generatedCode}\nEstado: ${projectState?.label}\nSolución: ${projectType?.label}\nObjetivo: ${projectGoal?.label}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/20 transition-all"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Enviar resumen por WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetBuilder}
                      className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-zinc-300 transition-colors cursor-pointer"
                    >
                      Armar otro proyecto
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTool === 'test' && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#22c55e]/15 border border-[#22c55e]/30 text-[#22c55e] flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">Test de madurez digital</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Evalúa en segundos qué tan preparada está tu empresa para captar clientes y operar con seguridad en internet.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-8 space-y-3">
                  {[
                    { idx: 0, label: '¿Tu página web actual carga rápido en celular?', max: 25 },
                    { idx: 1, label: '¿Apareces en los primeros resultados de Google?', max: 25 },
                    { idx: 2, label: '¿Cuentas con sistema de ventas / citas automatizado?', max: 25 },
                    { idx: 3, label: '¿Tu web tiene SSL, copias de respaldo y seguridad activa?', max: 25 },
                  ].map((q) => (
                    <div key={q.idx} className="p-3.5 rounded-xl bg-[#16171d] border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="text-xs sm:text-sm text-zinc-200 font-medium">{q.label}</span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {[
                          { txt: 'No', val: 5 },
                          { txt: 'Parcial', val: 15 },
                          { txt: 'Sí', val: q.max },
                        ].map((btn) => (
                          <button
                            key={btn.txt}
                            type="button"
                            onClick={() => {
                              const next = [...testAnswers];
                              next[q.idx] = btn.val;
                              setTestAnswers(next);
                            }}
                            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer ${
                              testAnswers[q.idx] === btn.val
                                ? 'bg-[#22c55e] text-white'
                                : 'bg-white/5 text-zinc-400 hover:text-white'
                            }`}
                          >
                            {btn.txt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="md:col-span-4 rounded-2xl bg-[#0b0c10] border border-white/10 p-5 text-center space-y-3">
                  <div className={`w-24 h-24 mx-auto rounded-full border-4 ${testStatus.border} flex flex-col items-center justify-center`}>
                    <span className="text-3xl font-black text-white">{totalTestScore}</span>
                    <span className="text-[10px] text-zinc-500">/ 100</span>
                  </div>
                  <div>
                    <span className={`text-sm font-bold block ${testStatus.color}`}>{testStatus.label}</span>
                    <span className="text-[11px] text-zinc-400 block mt-1">
                      Podemos llevar tu puntaje al 100/100 con MubyLabs.
                    </span>
                  </div>
                  <a
                    href={getWhatsAppLink(
                      `Hola MubyLabs! Hice el Test Digital en el Lab y obtuve ${totalTestScore}/100 (${testStatus.label}). Quiero mejorar mi puntaje.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs font-bold transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Mejorar al 100%</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {activeTool === 'palette' && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-violet-500/15 border border-violet-500/30 text-violet-400 flex items-center justify-center shrink-0">
                  <Palette className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">Paleta de marca al instante</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Explora combinaciones profesionales para tu sitio web o sistema y copia cada código hexadecimal en un clic.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {PRESET_PALETTES.map((pal) => (
                  <button
                    key={pal.name}
                    type="button"
                    onClick={() => setSelectedPalette(pal)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      selectedPalette.name === pal.name
                        ? 'bg-white/10 border-white/30 text-white'
                        : 'bg-[#16171d] border-white/[0.06] text-zinc-400 hover:text-white'
                    }`}
                  >
                    {pal.name}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {selectedPalette.colors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(hex);
                      setCopiedHex(hex);
                      setTimeout(() => setCopiedHex(null), 1500);
                    }}
                    className="rounded-xl bg-[#16171d] border border-white/10 p-2.5 text-left hover:border-white/30 transition-all cursor-pointer"
                  >
                    <div
                      style={{ backgroundColor: hex }}
                      className="h-16 w-full rounded-lg border border-white/10 mb-2"
                    />
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-white">
                      <span>{hex}</span>
                      {copiedHex === hex ? (
                        <Check className="w-3.5 h-3.5 text-[#22c55e]" />
                      ) : (
                        <Copy className="w-3 h-3 text-zinc-500" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <a
                href={getWhatsAppLink(
                  `Hola MubyLabs! Elegí la paleta "${selectedPalette.name}" (${selectedPalette.colors.join(', ')}) en el Lab para mi proyecto.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs sm:text-sm font-bold transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>Usar esta paleta en mi web</span>
              </a>
            </div>
          )}

          {activeTool === 'seo' && (
            <div className="space-y-6">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
                  <Search className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-white">Simulador de vista en Google</h2>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Personaliza el dominio, título y descripción para previsualizar cómo aparecerá tu negocio en los resultados de búsqueda.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-zinc-400 block mb-1">Dominio</label>
                    <input
                      type="text"
                      value={seoDomain}
                      onChange={(e) => setSeoDomain(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#16171d] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 flex justify-between mb-1">
                      <span>Título SEO</span>
                      <span>{seoTitle.length}/60</span>
                    </label>
                    <input
                      type="text"
                      value={seoTitle}
                      onChange={(e) => setSeoTitle(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#16171d] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-400 flex justify-between mb-1">
                      <span>Meta Descripción</span>
                      <span>{seoDesc.length}/155</span>
                    </label>
                    <textarea
                      rows={3}
                      value={seoDesc}
                      onChange={(e) => setSeoDesc(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-[#16171d] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500 resize-none"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl bg-white p-5 shadow-xl text-left">
                    <div className="flex items-center gap-2 text-xs text-zinc-600 mb-1">
                      <span className="w-5 h-5 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-[10px] font-bold text-zinc-800">
                        G
                      </span>
                      <span>https://{seoDomain || 'tuempresa.com'}</span>
                    </div>
                    <h3 className="text-lg font-medium text-[#1a0dab] leading-snug">
                      {seoTitle || 'Título de tu negocio en Google'}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed">
                      {seoDesc || 'Descripción optimizada para atraer clientes desde Google.'}
                    </p>
                  </div>

                  <a
                    href={getWhatsAppLink(
                      `Hola MubyLabs! Quiero posicionar mi sitio (${seoDomain}) en Google con SEO técnico.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#22c55e] hover:bg-[#16a34a] text-white text-xs sm:text-sm font-bold transition-all"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Posicionar en Google con MubyLabs</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
