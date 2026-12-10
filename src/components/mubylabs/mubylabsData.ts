export const MUBY_WHATSAPP_NUMBER = '51921751075';
export const MUBY_WHATSAPP_DISPLAY = '+51 921 751 075';
export const MUBY_EMAIL = 'informes@mubylabs.com';
export const MUBY_SCHEDULE = 'Lun a Vie · 9:00 a 18:00';

export function getWhatsAppLink(message: string): string {
  return `https://wa.me/${MUBY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type LabToolId = 'builder' | 'test' | 'palette' | 'seo';
export type ModalSectionId = 'demos' | 'planes' | 'soluciones' | 'sectores' | 'contacto' | 'search' | null;

export interface SolutionItem {
  id: string;
  title: string;
  category: string;
  badge: string;
  description: string;
  metrics: string;
  features: string[];
}

export const SOLUTIONS_LIST: SolutionItem[] = [
  {
    id: 'sitios-web',
    title: 'Sitios Web Empresariales & Landing Pages',
    category: 'Presencia Digital',
    badge: 'Carga < 1s',
    description: 'Páginas web ultrarrápidas en Next.js diseñadas para convertir visitas en clientes por WhatsApp y posicionar en Google.',
    metrics: '100/100 PageSpeed',
    features: ['Diseño UI/UX exclusivo', 'SEO Técnico + Google Maps', 'Certificado SSL y Hosting SSD', 'Botón WhatsApp directo'],
  },
  {
    id: 'sistemas-medida',
    title: 'Sistemas a Medida, ERP & Facturación SUNAT',
    category: 'Software Comercial',
    badge: 'Más Solicitado',
    description: 'Plataformas web privadas para controlar inventario multialmacén, ventas POS, citas médicas y facturación electrónica.',
    metrics: 'Tiempo real',
    features: ['Kardex e inventario en vivo', 'Facturación electrónica SUNAT', 'CRM y automatización WhatsApp', 'Dashboards gerenciales'],
  },
  {
    id: 'ciberseguridad',
    title: 'Seguridad Web, Control de Accesos & Auditoría',
    category: 'Ciberseguridad',
    badge: 'Blindado',
    description: 'Protección integral para tu sitio y sistemas con encabezados HSTS, firewall WAF, autenticación 2FA y backups cifrados.',
    metrics: 'Cifrado AES-256',
    features: ['Autenticación 2FA y roles RBAC', 'Firewall WAF antihack', 'Bitácora de auditoría 24/7', 'Copias de seguridad automáticas'],
  },
  {
    id: 'dashboards',
    title: 'Dashboards / BI & Automatización Digital',
    category: 'Analítica & IA',
    badge: 'Alto Retorno',
    description: 'Paneles ejecutivos para visualizar ingresos, márgenes y métricas en vivo conectados con tus ventas y campañas.',
    metrics: '-65% tiempo operativo',
    features: ['Reportes PDF/Excel al instante', 'Alertas automáticas por WhatsApp', 'Integración Google Ads & Meta', 'Acceso móvil 24/7'],
  },
];

export const SECTORS_LIST = [
  { name: 'Acero e Inox', desc: 'Catálogos técnicos, cotizadores por peso/medida y control de stock.' },
  { name: 'Gimnasios y deporte', desc: 'Control de membresías, reservas de clases y pagos recurrentes.' },
  { name: 'Spa y belleza', desc: 'Agenda online por especialista, recordatorios por WhatsApp y promociones.' },
  { name: 'Empresas industriales', desc: 'Portales B2B, licitaciones, inventario y facturación corporativa.' },
  { name: 'Colegios e instituciones', desc: 'Aulas virtuales, matrícula online, pensiones y comunicados.' },
  { name: 'Clínicas y salud', desc: 'Historia clínica digital, reserva de citas médicas y resultados en línea.' },
];

export const PLANS_LIST = [
  {
    id: 'landing',
    name: 'Landing Page Pro',
    tag: 'Conversión Rápida',
    highlight: false,
    desc: 'Ideal para campañas de Google Ads, servicios profesionales y captación inmediata por WhatsApp.',
    features: [
      'Diseño 100% personalizado y responsive',
      'Dominio .com + Hosting Cloud incluido',
      'Certificado SSL & Seguridad Antihack',
      'Botón flotante WhatsApp (921751075)',
      'Indexación rápida en Google',
    ],
  },
  {
    id: 'corporativo',
    name: 'Web Corporativa 100/100',
    tag: 'Recomendado',
    highlight: true,
    desc: 'Presencia empresarial completa administrable con SEO local en Lima, blog y analítica avanzada.',
    features: [
      'Hasta 6 secciones estratégicas',
      'Correos corporativos con tu dominio',
      'Seguridad reforzada + Copias diarias',
      'SEO Técnico + Google Maps',
      'Capacitación y soporte técnico',
    ],
  },
  {
    id: 'sistema',
    name: 'Sistema Web / Tienda Virtual',
    tag: 'A Medida',
    highlight: false,
    desc: 'Plataforma e-commerce o software de gestión adaptado al flujo exacto de tu negocio.',
    features: [
      'Carrito, Yape/Plin y tarjetas o módulos ERP',
      'Roles de usuario, 2FA y auditoría',
      'Base de datos en tiempo real en la nube',
      'Reportes exportables y automatización',
      'Garantía de soporte continuo',
    ],
  },
];
