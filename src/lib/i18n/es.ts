import { Dictionary } from './types';

export const esDictionary: Dictionary = {
  locale: 'es',
  htmlLang: 'es',
  meta: {
    siteTitle: 'MUBY LABS | Agencia Internacional de Desarrollo Web y Software a Medida',
    homeTitle: 'MUBY LABS | Desarrollo Web, Software a Medida y Automatización Empresarial',
    homeDescription:
      'Estudio internacional de soluciones digitales y desarrollo de software. Diseñamos páginas web profesionales, sistemas personalizados, inventario y automatización.',
    servicesTitle: 'Servicios de Desarrollo Web, Software y Automatización | MUBY LABS',
    servicesDescription:
      'Conoce nuestros servicios: sitios web corporativos, tiendas virtuales, sistemas de inventario, CRM, ERP y automatización de procesos.',
    solutionsTitle: 'Soluciones Tecnológicas por Industria | MUBY LABS',
    solutionsDescription:
      'Plataformas digitales y sistemas a medida para clínicas dentales y salud, retail, restaurantes, distribuidoras, servicios profesionales y logística.',
    portfolioTitle: 'Portafolio y Demostraciones Interactivas | MUBY LABS',
    portfolioDescription:
      'Explora proyectos conceptuales interactivos desarrollados por MUBY LABS: web para clínica dental, sistema de inventario, e-commerce y CRM empresarial.',
    exploreDesignsTitle: 'Explora Diseños y Referencias Web por Rubro | MUBY LABS',
    exploreDesignsDescription:
      'Explora páginas web reales verificadas en 10 categorías empresariales como inspiración para tu próxima plataforma digital a medida.',
    configuratorTitle: 'Crea tu Proyecto a Partir de una Referencia | MUBY LABS',
    configuratorDescription:
      'Configurador interactivo de proyectos en 10 pasos: elige referencia, estilo visual, funcionalidades, colores, idiomas y solicita tu cotización.',
    aboutTitle: 'Nosotros | Tecnología que Transforma Negocios | MUBY LABS',
    aboutDescription:
      'Conoce la misión, visión, valores de ingeniería y enfoque tecnológico de MUBY LABS para empresas internacionales.',
    blogTitle: 'Blog de Tecnología e Ingeniería | MUBY LABS',
    blogDescription:
      'Artículos sobre desarrollo web profesional, software de gestión empresarial, transformación digital y automatización de negocios.',
    contactTitle: 'Solicitar Cotización y Asesoría Gratuita | MUBY LABS',
    contactDescription:
      'Inicia tu proyecto web o de software personalizado con MUBY LABS. Consultoría técnica bilingüe para empresas internacionales.',
    privacyTitle: 'Política de Privacidad | MUBY LABS',
    termsTitle: 'Términos y Condiciones | MUBY LABS',
    cookiesTitle: 'Política de Cookies | MUBY LABS',
  },
  brand: {
    name: 'MUBY LABS',
    slogan: 'Tecnología que transforma negocios.',
    positioning: 'Estudio Internacional de Soluciones Digitales y Desarrollo de Software',
  },
  nav: {
    home: 'Inicio',
    services: 'Servicios',
    solutions: 'Soluciones',
    portfolio: 'Portafolio',
    exploreDesigns: 'Explora diseños',
    about: 'Nosotros',
    blog: 'Blog',
    contact: 'Contacto',
    cta: 'Solicitar cotización',
    openMenu: 'Abrir menú de navegación',
    closeMenu: 'Cerrar menú de navegación',
    languageLabel: 'Idioma',
  },
  hero: {
    eyebrow: 'Estudio Internacional de Soluciones Digitales y Software',
    titleLine1: 'Construimos experiencias digitales.',
    titleLine2: 'Impulsamos el crecimiento empresarial.',
    description:
      'Desarrollamos páginas web profesionales, sistemas empresariales personalizados y soluciones digitales que ayudan a las empresas a crecer.',
    primaryCta: 'Solicitar cotización',
    secondaryCta: 'Explorar proyectos',
    marketsLabel: 'Atendiendo empresas en:',
    marketsList: ['Estados Unidos', 'España', 'México', 'Colombia', 'Chile', 'Perú'],
    visualHeader: 'MUBY LABS · Arquitectura de Software',
    visualStatus: 'Listo para Producción',
    visualMetrics: [
      { label: 'Stack Principal', value: 'Next.js + TS' },
      { label: 'Capa de Datos', value: 'PostgreSQL / RLS' },
      { label: 'Despliegue', value: 'Nube Global' },
    ],
    visualModules: [
      { name: 'Experiencias Web', detail: 'Sitios corporativos y tiendas virtuales de alta conversión' },
      { name: 'Software a Medida', detail: 'Flujos de inventario, ventas POS, CRM y ERP' },
      { name: 'Automatización', detail: 'APIs REST, webhooks y notificaciones automáticas' },
    ],
  },
  services: {
    eyebrow: 'Capacidades Principales',
    title: 'Soluciones de Ingeniería Diseñadas para Tu Operación',
    subtitle:
      'Desde plataformas web orientadas a clientes hasta sistemas internos y automatización inteligente, cada capa está pensada para brindar estabilidad y claridad.',
    categories: [
      {
        id: 'web',
        title: 'Desarrollo Web',
        tagline: 'Autoridad de Marca y Conversión',
        description:
          'Sitios web profesionales diseñados para fortalecer tu marca y convertir visitantes en clientes reales.',
        features: [
          'Sitios Web Corporativos',
          'Landing Pages de Alta Conversión',
          'Desarrollo E-commerce',
          'Webs con Reservas Online',
          'Portafolios Profesionales',
          'Diseño Web Responsivo',
        ],
        ctaLabel: 'Solicitar Cotización',
        serviceOptionValue: 'Sitio Web Profesional',
      },
      {
        id: 'software',
        title: 'Desarrollo de Software a Medida',
        tagline: 'Sistemas Operativos Personalizados',
        description:
          'Software construido a medida en torno a las operaciones y requerimientos específicos de tu empresa.',
        features: [
          'Sistemas de Gestión de Inventario',
          'Sistemas de Gestión de Ventas',
          'Soluciones CRM Comerciales',
          'Sistemas ERP Empresariales',
          'Plataformas de Gestión Interna',
          'Dashboards Personalizados',
          'Sistemas de Reportes',
        ],
        ctaLabel: 'Solicitar Cotización',
        serviceOptionValue: 'Software a Medida',
      },
      {
        id: 'automation',
        title: 'Automatización Empresarial',
        tagline: 'Flujos de Trabajo Conectados',
        description:
          'Integraciones inteligentes y soluciones de automatización que reducen tareas repetitivas e incrementan la productividad.',
        features: [
          'Automatización de Flujos de Trabajo',
          'Integración de APIs',
          'Integración de Bases de Datos',
          'Notificaciones Automatizadas',
          'Optimización de Procesos de Negocio',
        ],
        ctaLabel: 'Solicitar Cotización',
        serviceOptionValue: 'Automatización Empresarial',
      },
    ],
  },
  industries: {
    eyebrow: 'Demostraciones por Industria',
    title: 'Descubre lo que podemos construir para tu negocio.',
    subtitle:
      'Explora soluciones adaptadas a cada rubro y demostraciones interactivas diseñadas por MUBY LABS.',
    disclaimer:
      'Capacidades ilustrativas por sector y entornos demostrativos. No implican respaldo de terceros.',
    viewDemoLabel: 'Ver demostración',
    requestSimilarLabel: 'Solicitar solución similar',
    items: [
      {
        id: 'dental',
        title: 'Clínicas dentales',
        summary:
          'Portales de reserva de citas, catálogo de tratamientos y agenda de especialistas.',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
        examples: ['Reserva online de citas', 'Catálogo clínico', 'Recordatorios automáticos'],
        demoHref: '/es/demos/dental-clinic',
      },
      {
        id: 'restaurants',
        title: 'Restaurantes',
        summary:
          'Menús digitales interactivos, reservas de mesas y gestión directa de pedidos.',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
        examples: ['Menú digital QR', 'Reservas directas', 'Resumen diario de ventas'],
        demoHref: '/es/demos/ecommerce',
      },
      {
        id: 'online-stores',
        title: 'Tiendas online',
        summary:
          'Plataformas e-commerce rápidas con carrito de compras, pedidos y control de stock.',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
        examples: ['Catálogo filtrable', 'Carrito y checkout ágil', 'Gestión de pedidos'],
        demoHref: '/es/demos/ecommerce',
      },
      {
        id: 'gyms',
        title: 'Gimnasios',
        summary:
          'Control de membresías, horarios de clases y landing pages enfocadas en conversión.',
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
        examples: ['Planes y membresías', 'Agenda de clases', 'Captura de prospectos'],
        demoHref: '/es/demos/crm',
      },
      {
        id: 'real-estate',
        title: 'Inmobiliarias',
        summary:
          'Catálogos modernos de propiedades con filtros de búsqueda y embudo de clientes.',
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
        examples: ['Buscador de propiedades', 'Formularios de interés', 'Embudo comercial CRM'],
        demoHref: '/es/demos/crm',
      },
      {
        id: 'distribution',
        title: 'Distribuidoras',
        summary:
          'Portales mayoristas B2B, control de códigos SKU y visibilidad multialmacén.',
        imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
        examples: ['Control SKU multialmacén', 'Alertas de stock bajo', 'Compras y ventas'],
        demoHref: '/es/demos/inventory-system',
      },
      {
        id: 'construction',
        title: 'Empresas constructoras',
        summary:
          'Portales corporativos para exhibición de obras, licitaciones y control operativo.',
        imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80',
        examples: ['Portafolio de proyectos', 'Documentación técnica', 'Paneles internos'],
        demoHref: '/es/demos/corporate-website',
      },
      {
        id: 'professional',
        title: 'Servicios profesionales',
        summary:
          'Sitios corporativos confiables con agenda de asesorías y seguimiento comercial.',
        imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80',
        examples: ['Arquitectura SEO bilingüe', 'Agenda de asesorías', 'CRM de seguimiento'],
        demoHref: '/es/demos/corporate-website',
      },
    ],
  },
  portfolio: {
    eyebrow: 'Portafolio Interactivo',
    title: 'Proyectos que convierten ideas en soluciones digitales.',
    subtitle:
      'Explora demostraciones conceptuales diseñadas para mostrar la calidad técnica, el diseño UI/UX y la lógica operativa de MUBY LABS.',
    notice:
      'Todos los proyectos iniciales están identificados como DEMO o PROYECTO CONCEPTUAL creados para ilustrar capacidades técnicas.',
    filters: [
      { key: 'all', label: 'Todos' },
      { key: 'web', label: 'Desarrollo web' },
      { key: 'software', label: 'Software a medida' },
      { key: 'ecommerce', label: 'E-commerce' },
      { key: 'enterprise', label: 'Sistemas empresariales' },
    ],
    viewProjectLabel: 'Ver proyecto',
    exploreDemoLabel: 'Explorar demostración',
    requestSimilarLabel: 'Solicitar solución similar',
    projects: [
      {
        id: 'dental',
        code: '01',
        slug: 'dental-clinic',
        badge: 'DEMO',
        filterCategory: 'web',
        title: 'Sitio Web para Clínica Dental',
        category: 'Desarrollo web',
        description:
          'Plataforma clínica moderna con catálogo de tratamientos, directorio de especialistas, solicitud interactiva de citas y contacto.',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Catálogo de tratamientos',
          'Directorio médico y horarios',
          'Reserva interactiva de citas',
          'Experiencia móvil optimizada',
        ],
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        demoHref: '/es/demos/dental-clinic',
      },
      {
        id: 'inventory',
        code: '02',
        slug: 'inventory-system',
        badge: 'PROYECTO CONCEPTUAL',
        filterCategory: 'software',
        title: 'Sistema de Gestión de Inventario',
        category: 'Software a medida',
        description:
          'Panel administrativo completo para productos, categorías, SKU, compras, ventas, existencias en tiempo real, alertas y reportes.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Control de SKU y categorías',
          'Entradas y salidas de stock',
          'Alertas automáticas de stock bajo',
          'Reportes de valorización',
        ],
        techStack: ['React', 'TypeScript', 'PostgreSQL', 'Supabase'],
        demoHref: '/es/demos/inventory-system',
      },
      {
        id: 'ecommerce',
        code: '03',
        slug: 'ecommerce',
        badge: 'DEMO',
        filterCategory: 'ecommerce',
        title: 'Plataforma E-commerce',
        category: 'E-commerce',
        description:
          'Tienda virtual moderna y consola comercial con catálogo filtrable, carrito interactivo, cola de pedidos, clientes y ventas.',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Catálogo filtrable con precios',
          'Carrito y resumen de compra',
          'Gestión de pedidos',
          'Vista rápida de ventas',
        ],
        techStack: ['Next.js', 'Tailwind CSS', 'API REST'],
        demoHref: '/es/demos/ecommerce',
      },
      {
        id: 'crm',
        code: '04',
        slug: 'crm',
        badge: 'PROYECTO CONCEPTUAL',
        filterCategory: 'enterprise',
        title: 'Dashboard CRM Empresarial',
        category: 'Sistemas empresariales',
        description:
          'Espacio comercial para administrar clientes, prospectos entrantes, etapas de oportunidades, tareas de seguimiento y métricas.',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Directorio de clientes y leads',
          'Embudo visual de ventas',
          'Tareas y seguimiento',
          'Estadísticas de conversión',
        ],
        techStack: ['Next.js', 'TypeScript', 'Supabase'],
        demoHref: '/es/demos/crm',
      },
      {
        id: 'corporate',
        code: '05',
        slug: 'corporate-website',
        badge: 'DEMO',
        filterCategory: 'web',
        title: 'Sitio Web Corporativo',
        category: 'Desarrollo web',
        description:
          'Presencia empresarial internacional orientada a generar autoridad, SEO bilingüe, claridad de servicios y captación de clientes.',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Interfaz corporativa ejecutiva',
          'Metadatos bilingües y JSON-LD',
          'Secciones interactivas',
          'Captura de solicitudes',
        ],
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        demoHref: '/es/demos/corporate-website',
      },
      {
        id: 'management',
        code: '06',
        slug: 'business-management',
        badge: 'PROYECTO CONCEPTUAL',
        filterCategory: 'enterprise',
        title: 'Sistema de Gestión Empresarial',
        category: 'Sistemas empresariales',
        description:
          'Consola unificada tipo ERP para coordinar operaciones internas, aprobaciones por rol, notificaciones automáticas y tableros KPI.',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Módulos operativos unificados',
          'Control de permisos y roles',
          'Automatización vía API',
          'Panel ejecutivo en vivo',
        ],
        techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Supabase RLS'],
        demoHref: '/es/demos/business-management',
      },
    ],
  },
  pricing: {
    eyebrow: 'Soluciones Configurables',
    title: 'Soluciones diseñadas para cada etapa de tu negocio.',
    subtitle:
      'Planes modulares configurables desde la administración del proyecto. El presupuesto y plazo exacto se definen tras evaluar tu alcance.',
    disclaimer:
      'Los precios y tiempos estimados son referencias configurables y se confirman al evaluar los requerimientos técnicos.',
    timelinePrefix: 'Tiempo estimado:',
    plans: [
      {
        id: 'starter',
        code: 'PLAN 01',
        name: 'Starter Website',
        subtitle: 'Para profesionales y emprendedores.',
        priceKey: 'plan_starter_price',
        defaultPriceLabel: 'Según alcance',
        timelineKey: 'plan_starter_timeline',
        defaultTimelineLabel: 'Evaluado según alcance',
        features: [
          'Experiencia web responsiva a medida',
          'Diseño UI/UX alineado a tu marca',
          'Formulario de contacto + WhatsApp',
          'SEO técnico base y certificado SSL',
        ],
        ctaLabel: 'Solicitar cotización',
        serviceOptionValue: 'Sitio Web Profesional',
      },
      {
        id: 'business',
        code: 'PLAN 02',
        name: 'Business Website',
        subtitle: 'Para empresas que necesitan una presencia digital profesional.',
        priceKey: 'plan_business_price',
        defaultPriceLabel: 'Según alcance',
        timelineKey: 'plan_business_timeline',
        defaultTimelineLabel: 'Evaluado según alcance',
        highlighted: true,
        features: [
          'Arquitectura web corporativa multipágina',
          'Soporte bilingüe ES / EN y esquema SEO/GEO',
          'Registro de leads en base de datos',
          'Optimización de velocidad y cabeceras seguras',
        ],
        ctaLabel: 'Solicitar cotización',
        serviceOptionValue: 'Sitio Web Profesional',
      },
      {
        id: 'ecommerce',
        code: 'PLAN 03',
        name: 'E-commerce',
        subtitle: 'Para negocios que desean vender por Internet.',
        priceKey: 'plan_ecommerce_price',
        defaultPriceLabel: 'Según alcance',
        timelineKey: 'plan_ecommerce_timeline',
        defaultTimelineLabel: 'Evaluado según alcance',
        features: [
          'Catálogo interactivo con filtros de búsqueda',
          'Carrito de compras y gestión de pedidos',
          'Control de existencias e integración de pagos',
          'Notificaciones automáticas de venta',
        ],
        ctaLabel: 'Solicitar cotización',
        serviceOptionValue: 'Tienda Virtual / E-commerce',
      },
      {
        id: 'custom',
        code: 'PLAN 04',
        name: 'Custom Software',
        subtitle: 'Para empresas que necesitan sistemas personalizados.',
        priceKey: 'plan_custom_price',
        defaultPriceLabel: 'Solicitar presupuesto',
        timelineKey: 'plan_custom_timeline',
        defaultTimelineLabel: 'Evaluado según alcance',
        features: [
          'Sistemas de inventario, ventas, CRM o ERP',
          'Arquitectura PostgreSQL con políticas RLS',
          'Integración de APIs REST y automatización',
          'Hoja de ruta técnica y soporte dedicado',
        ],
        ctaLabel: 'Solicitar presupuesto',
        serviceOptionValue: 'Software a Medida',
      },
    ],
  },
  process: {
    eyebrow: 'Metodología de Ingeniería',
    title: 'Nuestro Proceso de Desarrollo.',
    subtitle:
      'Una metodología estructurada en cinco etapas orientada a la transparencia, hitos predecibles y mantenibilidad a largo plazo.',
    stages: [
      {
        step: '01',
        title: 'Descubrimiento',
        description:
          'Comprender el modelo de negocio, cuellos de botella operativos, objetivos y necesidades reales del cliente.',
      },
      {
        step: '02',
        title: 'Planificación y Estrategia',
        description:
          'Definir funcionalidades prioritarias, estructura de base de datos, arquitectura técnica y alcance.',
      },
      {
        step: '03',
        title: 'Diseño UI/UX',
        description:
          'Diseñar una experiencia visual moderna, intuitiva, accesible y totalmente adaptable a dispositivos móviles.',
      },
      {
        step: '04',
        title: 'Desarrollo y Pruebas',
        description:
          'Programar frontend, APIs backend, integraciones, reglas de seguridad y pruebas integrales de calidad.',
      },
      {
        step: '05',
        title: 'Lanzamiento y Soporte',
        description:
          'Publicar el proyecto en infraestructura cloud optimizada con SEO técnico, monitoreo y soporte continuo.',
      },
    ],
  },
  tech: {
    eyebrow: 'Stack Tecnológico Moderno',
    title: 'Tecnologías con las que Construimos',
    subtitle:
      'Seleccionamos herramientas modernas y mantenibles enfocadas en rendimiento web, integridad relacional de datos y disponibilidad global.',
    disclaimer:
      'Las tecnologías mostradas representan el stack técnico que MUBY LABS puede utilizar en proyectos y no constituyen certificaciones corporativas externas.',
    groups: [
      {
        category: 'Frontend',
        items: [
          { name: 'Next.js', role: 'App Router, SSR y SEO Técnico' },
          { name: 'React', role: 'Interfaces Interactivas Modulares' },
          { name: 'TypeScript', role: 'Seguridad de Tipos de Extremo a Extremo' },
          { name: 'Tailwind CSS', role: 'Sistemas de Diseño Responsivos' },
        ],
      },
      {
        category: 'Backend',
        items: [
          { name: 'Node.js', role: 'Entorno de Servidor Escalable' },
          { name: 'APIs REST', role: 'Endpoints Validados y Seguros' },
          { name: 'Supabase', role: 'Autenticación, Tiempo Real y RLS' },
        ],
      },
      {
        category: 'Base de Datos',
        items: [
          { name: 'PostgreSQL', role: 'Integridad Relacional de Datos' },
          { name: 'MySQL', role: 'Almacenamiento Empresarial Estructurado' },
        ],
      },
      {
        category: 'Infraestructura',
        items: [
          { name: 'Vercel', role: 'Despliegue Global en Edge' },
          { name: 'Servicios Cloud', role: 'Almacenamiento, Correo y DNS' },
          { name: 'GitHub', role: 'Control de Versiones y CI/CD' },
        ],
      },
    ],
  },
  about: {
    eyebrow: 'Sobre Nosotros',
    title: 'Tecnología con propósito. Soluciones con impacto.',
    description:
      'En Muby Labs creemos que la tecnología debe resolver problemas reales de los negocios. Creamos experiencias digitales y sistemas personalizados que ayudan a las empresas a trabajar mejor, optimizar sus operaciones y crecer con confianza.',
    storyTitle: 'Historia de Muby Labs',
    storyText:
      'Muby Labs nace con una convicción clara: las empresas en crecimiento no deberían adaptar sus procesos a herramientas rígidas cuando la ingeniería moderna permite construir tecnología alrededor de cada operación.',
    missionTitle: 'Nuestra Misión',
    missionText:
      'Entregar plataformas web claras y sistemas de software a medida que eliminen la fricción operativa e impulsen a empresas en crecimiento a nivel internacional.',
    visionTitle: 'Nuestra Visión',
    visionText:
      'Ser el aliado tecnológico de largo plazo para empresas que buscan software adaptado a sus procesos en lugar de forzar a sus equipos a usar plantillas rígidas.',
    valuesTitle: 'Nuestros Valores',
    values: [
      {
        title: 'Claridad Técnica',
        desc: 'Arquitecturas mantenibles, código tipado y comunicación transparente en cada etapa.',
      },
      {
        title: 'Seguridad desde el Diseño',
        desc: 'Validación en servidor, políticas Row Level Security (RLS), control de tasa y cero secretos expuestos.',
      },
      {
        title: 'Enfoque Comercial',
        desc: 'Cada funcionalidad se diseña para agilizar el trabajo diario o generar oportunidades medibles.',
      },
    ],
    approachTitle: 'Nuestro Enfoque Tecnológico',
    approachText:
      'Combinamos frameworks full-stack modernos con bases de datos relacionales y diseño UI/UX minimalista para que cada plataforma cargue rápido, posicione bien en buscadores y escale con seguridad.',
  },
  faq: {
    eyebrow: 'Preguntas Frecuentes',
    title: 'Respuestas Claras Antes de Empezar',
    subtitle:
      'Información directa sobre presupuestos, plazos, software a medida, clientes internacionales y soporte en MUBY LABS.',
    items: [
      {
        question: '¿Cuánto cuesta desarrollar una página web?',
        answer:
          'La inversión depende del alcance funcional, cantidad de secciones, soporte bilingüe e integraciones requeridas. Nuestros planes Starter, Business, E-commerce y Custom Software sirven como punto de partida modular tras evaluar tu proyecto.',
      },
      {
        question: '¿Cuánto tiempo demora un proyecto?',
        answer:
          'El plazo se estima durante la etapa de Planificación y Estrategia según la complejidad del diseño, módulos a medida e integraciones—nunca prometemos tiempos fijos sin revisar antes los requerimientos.',
      },
      {
        question: '¿Desarrollan sistemas personalizados?',
        answer:
          'Sí. Desarrollamos software empresarial a medida: sistemas de inventario, ventas, plataformas CRM, módulos ERP, sistemas de reservas y tableros administrativos conectados a bases de datos.',
      },
      {
        question: '¿Trabajan con clientes internacionales?',
        answer:
          'Sí. Atendemos proyectos en Estados Unidos, España, México, Colombia, Chile, Perú y otros mercados internacionales con comunicación fluida en español e inglés.',
      },
      {
        question: '¿Puedo solicitar funcionalidades especiales?',
        answer:
          'Sí. Al trabajar con arquitectura modular podemos incorporar roles específicos, flujos de aprobación, integraciones con APIs externas o reportes personalizados.',
      },
      {
        question: '¿Ofrecen mantenimiento?',
        answer:
          'Sí. Nuestra etapa de Lanzamiento y Soporte contempla monitoreo operativo, actualizaciones de seguridad, respaldo técnico y mejoras evolutivas.',
      },
      {
        question: '¿Cómo funciona el proceso de contratación?',
        answer:
          'Iniciamos con una sesión de Descubrimiento para entender tu negocio y luego presentamos una propuesta con alcance, arquitectura, hitos claros y presupuesto definido antes de programar.',
      },
      {
        question: '¿Cómo puedo solicitar una cotización?',
        answer:
          'Completa el formulario inteligente de cotización más abajo con tus datos, servicio requerido y descripción del proyecto, o escríbenos por WhatsApp cuando el canal esté configurado.',
      },
    ],
  },
  contact: {
    eyebrow: 'Inicia Tu Proyecto',
    title: 'Construyamos tu próxima solución digital.',
    subtitle:
      'Cuéntanos sobre tu proyecto. Te ayudaremos a convertir tu idea en una solución digital sólida y funcional.',
    fields: {
      fullName: 'Nombre Completo',
      fullNamePlaceholder: 'Carlos Mendoza',
      businessName: 'Nombre de la Empresa',
      businessNamePlaceholder: 'Distribuidora Andina S.A.C.',
      email: 'Correo Electrónico Corporativo',
      emailPlaceholder: 'carlos@empresa.com',
      country: 'País',
      countryPlaceholder: 'Perú, México, España, EE. UU....',
      phone: 'Teléfono / WhatsApp',
      phonePlaceholder: '+51 900 000 000',
      service: 'Servicio Requerido',
      projectDescription: 'Descripción del Proyecto',
      projectDescriptionPlaceholder:
        'Describe tus objetivos, módulos necesarios, integraciones o plazo ideal...',
      estimatedBudget: 'Presupuesto Estimado',
      contactMethod: 'Método de Contacto Preferido',
    },
    serviceOptions: [
      'Sitio Web Profesional',
      'Tienda Virtual / E-commerce',
      'Software a Medida',
      'Sistema de Inventario',
      'CRM / ERP',
      'Automatización Empresarial',
      'Otro',
    ],
    budgetOptions: [
      'Menos de $500',
      '$500 – $1,000',
      '$1,000 – $3,000',
      '$3,000 – $5,000',
      'Más de $5,000',
      'Aún no estoy seguro',
    ],
    contactMethods: ['Correo Electrónico', 'WhatsApp', 'Llamada Telefónica', 'Videollamada'],
    submitLabel: 'Enviar Solicitud de Proyecto',
    submittingLabel: 'Validando y Enviando...',
    successTitle: 'Solicitud Recibida Correctamente',
    successMessage:
      'Gracias por contactar a MUBY LABS. Nuestro equipo revisará el alcance de tu proyecto y responderá por el canal elegido.',
    configNotePrefix: 'Estado de integración:',
    validationErrors: {
      required: 'Por favor completa todos los campos obligatorios.',
      email: 'Por favor ingresa un correo electrónico válido.',
      minDescription: 'Por favor describe tu proyecto con al menos 20 caracteres.',
    },
    securityNote: 'Protegido con validación en servidor, control anti-spam y límite de envíos.',
  },
  whatsapp: {
    tooltip: 'Hablar con MUBY LABS',
    ariaLabel: 'Contactar a MUBY LABS por WhatsApp',
    defaultMessage:
      'Hola, estoy interesado en los servicios de desarrollo web y software de Muby Labs.',
    unconfiguredNotice: 'Número de WhatsApp no configurado en NEXT_PUBLIC_WHATSAPP_NUMBER',
  },
  blog: {
    eyebrow: 'Recursos Editoriales',
    title: 'Blog de Ingeniería y Estrategia Digital',
    subtitle:
      'Guías prácticas sobre arquitectura web moderna, sistemas de inventario, flujos automatizados y transformación empresarial.',
    allCategories: 'Todas las Categorías',
    readArticle: 'Leer Artículo',
    backToBlog: 'Volver al Blog',
    publishedLabel: 'Publicado',
    exampleNotice:
      'Contenido Editorial de Demostración — Artículos preparados como ejemplo ilustrativo de la capacidad editorial de MUBY LABS.',
    articles: [
      {
        slug: 'por-que-software-inventario-supera-hojas-calculo',
        category: 'Business Software',
        categoryLabel: 'Software Empresarial',
        title: 'Por qué las distribuidoras reemplazan las hojas de cálculo por sistemas de inventario a medida',
        description:
          'Cómo el control de SKU en tiempo real, las alertas automáticas de reposición y los permisos por rol evitan quiebres de stock y errores manuales.',
        content: [
          'Las hojas de cálculo son útiles al iniciar un negocio, pero a medida que aumentan los códigos SKU, proveedores y canales de venta, los archivos manuales generan duplicidad de versiones y desajustes.',
          'Un sistema de gestión de inventario respaldado por PostgreSQL garantiza que cada orden de compra, transferencia entre almacenes y venta registrada actualice el stock de forma atómica.',
          'Al incorporar alertas de stock mínimo y paneles gerenciales claros, los equipos operativos obtienen visibilidad inmediata mientras ahorran horas administrativas cada semana.',
        ],
        publishedAt: '2026-10-15',
        readTime: '4 min de lectura',
        seoTitle: 'Software de Inventario vs Hojas de Cálculo | MUBY LABS',
        metaDescription:
          'Descubre por qué las empresas migran de hojas de cálculo a sistemas de inventario personalizados con control SKU y alertas automáticas.',
        exampleBadge: 'Artículo Editorial de Ejemplo',
      },
      {
        slug: 'seo-tecnico-y-geo-para-sitios-bilingues',
        category: 'Web Development',
        categoryLabel: 'Desarrollo Web',
        title: 'SEO Técnico y Optimización GEO para Sitios Web Bilingües Internacionales',
        description:
          'Cómo estructurar rutas localizadas en Next.js, etiquetas hreflang y datos estructurados JSON-LD para buscadores y asistentes de IA.',
        content: [
          'Crecer en mercados internacionales exige mucho más que traducir textos visibles. Los buscadores esperan URLs dedicadas como /es y /en respaldadas por metadatos independientes y etiquetas hreflang.',
          'Combinar Server Components optimizados con esquemas JSON-LD (Organization, Service y BlogPosting) permite que tanto buscadores clásicos como motores generativos comprendan con precisión tu propuesta.',
          'Velocidades altas en Core Web Vitals, imágenes optimizadas y HTML semántico siguen siendo la base del posicionamiento global.',
        ],
        publishedAt: '2026-10-22',
        readTime: '5 min de lectura',
        seoTitle: 'Arquitectura SEO y GEO Bilingüe en Next.js | MUBY LABS',
        metaDescription:
          'Buenas prácticas para rutas bilingües /es y /en, metadatos independientes, hreflang y datos estructurados JSON-LD.',
        exampleBadge: 'Artículo Editorial de Ejemplo',
      },
      {
        slug: 'automatizacion-empresarial-con-apis-rest',
        category: 'Business Automation',
        categoryLabel: 'Automatización Empresarial',
        title: 'Automatización Práctica: Conectar Formularios Web, Bases de Datos y Alertas',
        description:
          'Elimina la transcripción manual entre solicitudes comerciales, tu base de datos y las notificaciones internas mediante APIs validadas.',
        content: [
          'Muchos equipos pierden tiempo valioso copiando datos manualmente desde correos hacia planillas o herramientas internas. Una integración de APIs bien diseñada elimina ese trabajo repetitivo.',
          'Cuando un cliente potencial envía una cotización, un endpoint seguro en servidor valida los datos, aplica límites contra spam, guarda el registro en Supabase y dispara alertas inmediatas.',
          'Automatizar empieza por asegurar la captura confiable de datos y escala de forma ordenada junto al crecimiento del negocio.',
        ],
        publishedAt: '2026-11-02',
        readTime: '4 min de lectura',
        seoTitle: 'Automatización de Procesos con APIs REST | MUBY LABS',
        metaDescription:
          'Aprende cómo conectar formularios inteligentes, bases relacionales y correos transaccionales para mejorar la productividad.',
        exampleBadge: 'Artículo Editorial de Ejemplo',
      },
      {
        slug: 'hoja-de-ruta-transformacion-digital-pymes',
        category: 'Digital Transformation',
        categoryLabel: 'Transformación Digital',
        title: 'Hoja de Ruta Práctica de Transformación Digital para Pequeñas y Medianas Empresas',
        description:
          'Cómo priorizar experiencias web de alto impacto y módulos operativos personalizados sin frenar la actividad diaria de tu empresa.',
        content: [
          'Una transformación digital efectiva rara vez consiste en cambiar todos los sistemas de golpe. Comienza detectando el punto de mayor fricción que afecta la confianza del cliente o la velocidad interna.',
          'La primera etapa consolida una presencia web profesional rápida con captura estructurada de clientes. La segunda conecta paneles operativos, portales o inventarios diseñados según los hábitos del equipo.',
          'Construir por módulos permite obtener mejoras medibles desde el primer lanzamiento.',
        ],
        publishedAt: '2026-11-09',
        readTime: '5 min de lectura',
        seoTitle: 'Hoja de Ruta de Transformación Digital para Pymes | MUBY LABS',
        metaDescription:
          'Guía práctica paso a paso para pymes que adoptan plataformas web profesionales, software operativo y automatización.',
        exampleBadge: 'Artículo Editorial de Ejemplo',
      },
    ],
  },
  footer: {
    companyHeading: 'Empresa',
    servicesHeading: 'Servicios',
    contactHeading: 'Contacto',
    legalHeading: 'Legal',
    links: {
      about: 'Nosotros',
      process: 'Nuestro Proceso',
      portfolio: 'Portafolio',
      blog: 'Blog',
      webDev: 'Desarrollo Web',
      customSoftware: 'Software a Medida',
      automation: 'Automatización Empresarial',
      email: 'Correo Corporativo',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      contactForm: 'Formulario de Contacto',
      privacy: 'Política de Privacidad',
      terms: 'Términos y Condiciones',
      cookies: 'Política de Cookies',
    },
    rightsReserved: 'Todos los derechos reservados.',
  },
  legal: {
    privacyTitle: 'Política de Privacidad',
    privacyIntro:
      'MUBY LABS respeta tu privacidad y trata los datos enviados mediante formularios exclusivamente para evaluar requerimientos y atender consultas comerciales.',
    privacySections: [
      {
        heading: '1. Datos que Recopilamos',
        body: 'Al enviar nuestro formulario de cotización, recopilamos nombre completo, nombre de empresa, correo electrónico, país, teléfono, servicio requerido, presupuesto estimado y descripción del proyecto.',
      },
      {
        heading: '2. Finalidad y Resguardo',
        body: 'La información es validada en servidor y almacenada en bases de datos protegidas con políticas Row Level Security (RLS) para uso exclusivo del equipo autorizado.',
      },
      {
        heading: '3. Derechos del Titular',
        body: 'No vendemos ni cedemos información de contacto a terceros. Puedes solicitar acceso, rectificación o eliminación de tus datos escribiendo a nuestro correo corporativo.',
      },
    ],
    termsTitle: 'Términos y Condiciones',
    termsIntro:
      'Estos términos regulan el acceso al sitio web de MUBY LABS, sus demostraciones conceptuales interactivas y las solicitudes de consultoría.',
    termsSections: [
      {
        heading: '1. Proyectos Conceptuales y Demos',
        body: 'Las demostraciones publicadas en el portafolio son proyectos conceptuales creados por MUBY LABS para ilustrar capacidades de ingeniería y no representan respaldos de terceros.',
      },
      {
        heading: '2. Propuestas Comerciales',
        body: 'Todo proyecto formal de desarrollo web o software a medida se rige por una propuesta técnica y acuerdo comercial específico entre las partes.',
      },
      {
        heading: '3. Propiedad Intelectual',
        body: 'La marca MUBY LABS, su identidad visual y el contenido editorial de este sitio pertenecen a MUBY LABS.',
      },
    ],
    cookiesTitle: 'Política de Cookies',
    cookiesIntro:
      'MUBY LABS utiliza cookies estrictamente necesarias únicamente cuando se requieren para funciones esenciales y acceso seguro al panel administrativo.',
    cookiesSections: [
      {
        heading: '1. Cookies Esenciales de Sesión',
        body: 'El acceso autenticado al panel privado utiliza una cookie HttpOnly firmada criptográficamente para impedir accesos no autorizados.',
      },
      {
        heading: '2. Rutas Localizadas y Preferencias',
        body: 'La navegación pública (/es y /en) funciona mediante rutas localizadas y no emplea rastreadores publicitarios invasivos.',
      },
    ],
  },
  demos: {
    bannerLabel: 'Entorno Interactivo Conceptual / Demo — Datos Ilustrativos',
    backToPortfolio: 'Volver al Portafolio',
    requestSimilar: 'Solicitar Solución Similar',
  },
  demosShowcase: {
    eyebrow: 'Demos por Rubro',
    titlePrefix: 'Mira una web',
    titleHighlight: 'como la tuya',
    viewAllLabel: 'Ver todas las demos',
    badgeLabel: 'DEMO',
    cards: [
      {
        id: 'fitness',
        industry: 'Gimnasios',
        brandMock: 'IRONCORE',
        headline: 'NO HAY EXCUSAS',
        subline: 'Equipamiento premium, entrenadores y membresías online.',
        cta: 'Ver Planes',
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'hero-dark',
        href: '/es/contact?service=Sitio%20Web%20Profesional',
      },
      {
        id: 'ecommerce',
        industry: 'E-Commerce',
        brandMock: 'ATELIER',
        headline: 'Elegancia sin esfuerzo',
        subline: 'Nueva colección con carrito rápido y seguimiento real.',
        cta: 'Ver Colección',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'split-white',
        href: '/es/demos/ecommerce',
      },
      {
        id: 'accounting',
        industry: 'Abogados y Finanzas',
        brandMock: 'VERITAS LEGAL',
        headline: 'Defendemos lo que más valoras',
        subline: 'Asesoría corporativa y atención jurídica confidencial.',
        cta: 'Consulta Privada',
        imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'navy-overlay',
        href: '/es/contact?service=Sitio%20Web%20Profesional',
      },
      {
        id: 'dental',
        industry: 'Clínicas Médicas',
        brandMock: 'CLÍNICA ALBA',
        headline: 'Tu salud, con citas claras y atención cercana',
        subline: 'Elige especialidad, horario y reserva en segundos.',
        cta: 'Reservar Cita',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'teal-left',
        href: '/es/demos/dental-clinic',
      },
      {
        id: 'inventory',
        industry: 'Inventario y Stock',
        brandMock: 'STOCKFLOW',
        headline: 'Control de SKU y almacenes en vivo',
        subline: 'Compras, salidas por venta y alertas automáticas.',
        cta: 'Abrir Panel',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'navy-overlay',
        href: '/es/demos/inventory-system',
      },
      {
        id: 'crm',
        industry: 'CRM y Ventas',
        brandMock: 'PIPELINE PRO',
        headline: 'GESTIÓN QUE IMPONE',
        subline: 'Seguimiento comercial, oportunidades y métricas en vivo.',
        cta: 'Ver Embudo',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'hero-dark',
        href: '/es/demos/crm',
      },
      {
        id: 'realestate',
        industry: 'Inmobiliarias',
        brandMock: 'URBANA',
        headline: 'Encuentra el hogar que siempre soñaste',
        subline: 'Casas, departamentos y propiedades verificadas.',
        cta: 'Buscar Ahora',
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'card-light',
        href: '/es/contact?service=Sitio%20Web%20Profesional',
      },
      {
        id: 'logistics',
        industry: 'Estudios Contables',
        brandMock: 'ORDEN CONTABLE',
        headline: 'Los números de tu negocio, en orden',
        subline: 'Reportes claros, logística B2B y portal de clientes.',
        cta: 'Solicitar Asesoría',
        imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'split-white',
        href: '/es/demos/inventory-system',
      },
    ],
  },
  exploreDesigns: {
    eyebrow: 'Galería de Referencias Verificadas',
    title: 'Explora diseños',
    subtitle:
      'Explora sitios web reales verificados en 10 sectores empresariales para elegir estructura, enfoque visual y funcionalidades antes de crear tu proyecto.',
    disclaimer:
      'Los enlaces externos abren sitios reales verificados únicamente como referencia de diseño. Las vistas previas usan fotografía editorial autorizada; MUBY LABS desarrolla código e identidad originales.',
    allCategories: 'Todas las categorías',
    searchPlaceholder: 'Buscar referencia por nombre, país o característica...',
    visitSiteLabel: 'Visitar sitio',
    wantSimilarLabel: 'Quiero una web similar',
    designFeaturesLabel: 'Características de diseño',
    viewFullGalleryLabel: 'Ver galería completa',
  },
  configurator: {
    eyebrow: 'Configurador Interactivo de Proyectos',
    title: 'Crea tu proyecto a partir de una referencia',
    subtitle:
      'Completa estos 10 pasos guiados para elegir tu web de inspiración, estilo visual, funcionalidades, colores, idiomas y alcance comercial.',
    stepOfLabel: 'Paso',
    nextLabel: 'Continuar',
    backLabel: 'Atrás',
    editLabel: 'Editar',
    submitLabel: 'Enviar solicitud de proyecto',
    submittingLabel: 'Validando y enviando...',
    noReferenceOptionTitle: 'Empezar sin referencia (100% a medida)',
    noReferenceOptionDesc: 'Define tu propio estilo visual y estructura desde cero.',
    steps: [
      { title: 'Seleccionar referencia', subtitle: 'Elige una página de inspiración o comienza desde cero.' },
      { title: 'Información del negocio', subtitle: 'Cuéntanos sobre tu empresa y mercado objetivo.' },
      { title: 'Estilo visual', subtitle: 'Elige la estética más adecuada para tu marca.' },
      { title: 'Funcionalidades', subtitle: 'Marca los módulos digitales que tu empresa necesita.' },
      { title: 'Colores e idiomas', subtitle: 'Define paleta cromática e idiomas de tu plataforma.' },
      { title: 'Modificaciones', subtitle: 'Describe qué adaptar o mejorar respecto a la referencia.' },
      { title: 'Presupuesto aproximado', subtitle: 'Selecciona un rango estimado de inversión.' },
      { title: 'Datos de contacto', subtitle: 'Indica tus datos para enviarte la propuesta.' },
      { title: 'Revisar resumen', subtitle: 'Confirma toda tu configuración antes del envío.' },
      { title: 'Enviar solicitud', subtitle: 'Envía tu especificación estructurada de proyecto.' },
    ],
    labels: {
      businessName: 'Nombre de la empresa',
      businessNamePlaceholder: 'Clínica Dental Sonrisa',
      industry: 'Rubro / Sector',
      country: 'País',
      countryPlaceholder: 'Perú, México, España, Colombia...',
      companyStage: 'Etapa de la empresa',
      businessSummary: '¿Qué ofrece tu negocio?',
      businessSummaryPlaceholder: 'Describe brevemente tus productos, servicios o tipo de clientes...',
      visualStyle: 'Estilo visual elegido',
      features: 'Funcionalidades seleccionadas',
      palette: 'Paleta de colores',
      customPrimaryColor: 'Color principal personalizado',
      languages: 'Idiomas de la web',
      modifications: 'Modificaciones y requerimientos específicos',
      modificationsPlaceholder:
        'Describe qué secciones deseas adaptar, qué funcionalidades propias agregar o qué integraciones necesitas...',
      budget: 'Presupuesto aproximado',
      fullName: 'Nombre completo',
      fullNamePlaceholder: 'Andrea Paredes',
      email: 'Correo electrónico',
      emailPlaceholder: 'andrea@empresa.com',
      phone: 'Teléfono / WhatsApp',
      phonePlaceholder: '+51 921 751 075',
      contactMethod: 'Medio de contacto preferido',
      selectedReference: 'Referencia seleccionada',
    },
    companyStages: ['Startup / Emprendimiento', 'Pyme en crecimiento', 'Empresa consolidada'],
    visualStyles: [
      { id: 'minimalist', title: 'Minimalista Corporativo', desc: 'Espacios limpios, tipografía clara y seriedad ejecutiva.' },
      { id: 'tech-dark', title: 'Tecnológico Oscuro', desc: 'Fondos oscuros elegantes con acentos azul eléctrico.' },
      { id: 'editorial', title: 'Editorial Premium', desc: 'Composición enfocada en marca, fotografía y lectura fluida.' },
      { id: 'commercial', title: 'Comercial de Alta Conversión', desc: 'Diseñado para captar cotizaciones, reservas y ventas.' },
    ],
    featureOptions: [
      'Catálogo de servicios o productos',
      'Reservas y citas online',
      'Tienda virtual y carrito',
      'Pasarela de pagos en línea',
      'Panel administrativo privado',
      'Módulo de Inventario / CRM / ERP',
      'Blog y SEO bilingüe',
      'Integraciones API y automatización',
      'Integración directa con WhatsApp',
    ],
    palettes: [
      { id: 'muby-navy', name: 'Navy y Azul Eléctrico', primary: '#101827', accent: '#2563EB', bg: '#F8FAFC' },
      { id: 'emerald-clean', name: 'Esmeralda Clínico', primary: '#064E3B', accent: '#10B981', bg: '#F8FAFC' },
      { id: 'slate-amber', name: 'Ejecutivo Dorado', primary: '#0F172A', accent: '#D97706', bg: '#FFFBEB' },
      { id: 'monochrome', name: 'Estudio Monocromo', primary: '#111827', accent: '#4F46E5', bg: '#FFFFFF' },
    ],
    languageOptions: ['Solo Español', 'Solo Inglés', 'Bilingüe (ES + EN)', 'Otro'],
    budgetOptions: [
      'Menos de $500',
      '$500 – $1,000',
      '$1,000 – $3,000',
      '$3,000 – $5,000',
      'Más de $5,000',
      'Aún no estoy seguro',
    ],
    contactMethods: ['Correo Electrónico', 'WhatsApp', 'Videollamada', 'Llamada Telefónica'],
    errors: {
      businessRequired: 'Por favor ingresa el nombre de tu empresa y país.',
      contactRequired: 'Por favor ingresa tu nombre completo, correo y teléfono.',
      invalidEmail: 'Por favor ingresa un correo electrónico válido.',
      minModifications: 'Describe tus modificaciones o necesidades (mínimo 15 caracteres).',
    },
    successTitle: 'Configuración de Proyecto Enviada',
    successMessage:
      'Tu especificación personalizada fue validada y enviada. Nuestro equipo revisará la referencia elegida y tus requerimientos a la brevedad.',
    startAnotherLabel: 'Configurar otro proyecto',
  },
};
