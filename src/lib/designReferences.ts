export type DesignReferenceCategory =
  | 'Restaurantes'
  | 'Clínicas dentales'
  | 'Inmobiliarias'
  | 'Gimnasios'
  | 'Abogados'
  | 'Ecommerce'
  | 'Hoteles'
  | 'Educación'
  | 'Belleza y estética'
  | 'Empresas de servicios';

export interface DesignReference {
  id: string;
  slug: string;
  name: string;
  country_en: string;
  country_es: string;
  category: DesignReferenceCategory;
  original_url: string;
  preview_image: string;
  description_en: string;
  description_es: string;
  design_features_en: string[];
  design_features_es: string[];
  published?: boolean;
  sort_order?: number;
}

export const DESIGN_REFERENCE_CATEGORIES: {
  key: DesignReferenceCategory;
  labelEn: string;
  labelEs: string;
}[] = [
  { key: 'Restaurantes', labelEn: 'Restaurants', labelEs: 'Restaurantes' },
  { key: 'Clínicas dentales', labelEn: 'Dental Clinics', labelEs: 'Clínicas dentales' },
  { key: 'Inmobiliarias', labelEn: 'Real Estate', labelEs: 'Inmobiliarias' },
  { key: 'Gimnasios', labelEn: 'Gyms & Fitness', labelEs: 'Gimnasios' },
  { key: 'Abogados', labelEn: 'Law Firms', labelEs: 'Abogados' },
  { key: 'Ecommerce', labelEn: 'E-commerce', labelEs: 'Ecommerce' },
  { key: 'Hoteles', labelEn: 'Hotels', labelEs: 'Hoteles' },
  { key: 'Educación', labelEn: 'Education', labelEs: 'Educación' },
  { key: 'Belleza y estética', labelEn: 'Beauty & Aesthetics', labelEs: 'Belleza y estética' },
  { key: 'Empresas de servicios', labelEn: 'Service Companies', labelEs: 'Empresas de servicios' },
];

/**
 * Verified real external inspiration references paired with authorized editorial photography.
 * Original descriptions & design analysis authored by MUBY LABS without copying source code or assets.
 */
export const VERIFIED_DESIGN_REFERENCES: DesignReference[] = [
  {
    id: 'ref-central',
    slug: 'central-restaurante',
    name: 'Central Restaurante',
    country_en: 'Peru',
    country_es: 'Perú',
    category: 'Restaurantes',
    original_url: 'https://centralrestaurante.com.pe/',
    preview_image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Minimalist editorial gastronomy presentation emphasizing atmosphere, tasting experience storytelling, and direct reservation pathways.',
    description_es:
      'Presentación gastronómica editorial y minimalista centrada en la atmósfera del lugar, narrativa de experiencia y acceso directo a reservas.',
    design_features_en: [
      'Generous whitespace & editorial typography',
      'Direct table reservation hierarchy',
      'Multilingual cultural storytelling layout',
    ],
    design_features_es: [
      'Tipografía editorial y amplios espacios limpios',
      'Jerarquía directa hacia reservas',
      'Narrativa visual orientada a experiencia',
    ],
    sort_order: 1,
  },
  {
    id: 'ref-smilebrands',
    slug: 'smile-brands',
    name: 'Smile Brands',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Clínicas dentales',
    original_url: 'https://www.smilebrands.com/',
    preview_image:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Clean clinical web architecture organizing multi-location dental care, patient reassurance, and rapid clinic discovery.',
    description_es:
      'Arquitectura clínica limpia pensada para organizar sedes odontológicas, transmitir confianza al paciente y facilitar la búsqueda de citas.',
    design_features_en: [
      'Structured patient service navigation',
      'High-contrast accessibility & clear CTAs',
      'Multi-clinic location discovery pattern',
    ],
    design_features_es: [
      'Navegación estructurada de servicios clínicos',
      'Alto contraste legible y llamados a la acción claros',
      'Buscador rápido por sede o especialidad',
    ],
    sort_order: 2,
  },
  {
    id: 'ref-zillow',
    slug: 'zillow-real-estate',
    name: 'Zillow',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Inmobiliarias',
    original_url: 'https://www.zillow.com/',
    preview_image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Search-first real estate interface pairing prominent property filtering above the fold with clean visual listing cards.',
    description_es:
      'Interfaz inmobiliaria enfocada en búsqueda inmediata con barra principal de filtros y tarjetas limpias de propiedades.',
    design_features_en: [
      'Search-centric hero entry point',
      'Scannable property card hierarchy',
      'Clear buy / rent / sell intent tabs',
    ],
    design_features_es: [
      'Hero centrado en buscador instantáneo',
      'Tarjetas escaneables de propiedades',
      'Pestañas claras por tipo de operación',
    ],
    sort_order: 3,
  },
  {
    id: 'ref-equinox',
    slug: 'equinox-fitness',
    name: 'Equinox',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Gimnasios',
    original_url: 'https://www.equinox.com/',
    preview_image:
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
    description_en:
      'High-contrast dark athletic aesthetic combining bold display headings, membership conversion flows, and program highlights.',
    description_es:
      'Estética oscura de alto contraste que combina titulares impactantes, recorridos de membresía y exhibición de programas.',
    design_features_en: [
      'Bold monochrome luxury visual contrast',
      'Focused membership lead conversion',
      'Structured class & club showcase sections',
    ],
    design_features_es: [
      'Alto contraste oscuro de estética premium',
      'Conversión directa hacia membresías',
      'Secciones modulares de programas y sedes',
    ],
    sort_order: 4,
  },
  {
    id: 'ref-latham',
    slug: 'latham-watkins',
    name: 'Latham & Watkins',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Abogados',
    original_url: 'https://www.lw.com/',
    preview_image:
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Authoritative corporate legal layout built around practice-area indexing, partner directories, and structured insights.',
    description_es:
      'Diseño jurídico corporativo orientado a la autoridad institucional, índice claro de áreas legales, directorio y publicaciones.',
    design_features_en: [
      'Executive editorial grid layout',
      'Structured practice-area filtering',
      'Knowledge & insights hub architecture',
    ],
    design_features_es: [
      'Grilla editorial ejecutiva de alta confianza',
      'Filtrado estructurado por áreas legales',
      'Centro organizado de publicaciones',
    ],
    sort_order: 5,
  },
  {
    id: 'ref-allbirds',
    slug: 'allbirds-ecommerce',
    name: 'Allbirds',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Ecommerce',
    original_url: 'https://www.allbirds.com/',
    preview_image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Clean direct-to-consumer storefront highlighting product variants, effortless category navigation, and streamlined cart flow.',
    description_es:
      'Tienda virtual directa al consumidor con navegación simple por categorías, variantes visuales claras y flujo ágil de carrito.',
    design_features_en: [
      'Distraction-free product grid cards',
      'Quick variant & size selection UI',
      'Clean value-proposition banner strips',
    ],
    design_features_es: [
      'Tarjetas de producto limpias sin distracciones',
      'Selección rápida de variantes y tallas',
      'Flujo directo al carrito de compras',
    ],
    sort_order: 6,
  },
  {
    id: 'ref-belmond',
    slug: 'belmond-hotels',
    name: 'Belmond',
    country_en: 'United Kingdom',
    country_es: 'Reino Unido',
    category: 'Hoteles',
    original_url: 'https://www.belmond.com/',
    preview_image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Hospitality destination layout featuring calm editorial spacing, destination discovery, and integrated availability booking.',
    description_es:
      'Diseño hotelero de ritmo pausado con amplios márgenes editoriales, descubrimiento por destino y módulo integrado de reservas.',
    design_features_en: [
      'Immersive destination storytelling',
      'Top sticky booking & date bar',
      'Curated hospitality itinerary cards',
    ],
    design_features_es: [
      'Narrativa inmersiva por destino',
      'Barra superior integrada de disponibilidad',
      'Tarjetas curadas de experiencias y suites',
    ],
    sort_order: 7,
  },
  {
    id: 'ref-coursera',
    slug: 'coursera-education',
    name: 'Coursera',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Educación',
    original_url: 'https://www.coursera.org/',
    preview_image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Structured educational platform design optimizing course catalog search, program filters, and clear enrollment funnels.',
    description_es:
      'Plataforma educativa estructurada con buscador destacado de programas, filtros por categoría y rutas claras de inscripción.',
    design_features_en: [
      'Goal-based learning catalog navigation',
      'Clear syllabus & credential cards',
      'Responsive split hero with search bar',
    ],
    design_features_es: [
      'Catálogo filtrable por objetivo académico',
      'Tarjetas claras de programas y rutas',
      'Hero dividido con buscador prominente',
    ],
    sort_order: 8,
  },
  {
    id: 'ref-glossier',
    slug: 'glossier-beauty',
    name: 'Glossier',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Belleza y estética',
    original_url: 'https://www.glossier.com/',
    preview_image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Modern minimalist beauty showcase combining crisp whitespace, subtle product cards, and clean appointment/shopping CTAs.',
    description_es:
      'Vitrina moderna y minimalista de estética con espacios limpios, tarjetas suaves de servicio/producto y botones directos de acción.',
    design_features_en: [
      'Minimalist pastel-balanced product showcase',
      'Mobile-first visual storytelling',
      'Clean quick-add and service highlights',
    ],
    design_features_es: [
      'Estética minimalista limpia de alta legibilidad',
      'Jerarquía visual pensada para móvil',
      'Tarjetas claras de tratamientos o productos',
    ],
    sort_order: 9,
  },
  {
    id: 'ref-stripe',
    slug: 'stripe-services',
    name: 'Stripe',
    country_en: 'United States',
    country_es: 'Estados Unidos',
    category: 'Empresas de servicios',
    original_url: 'https://stripe.com/',
    preview_image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80',
    description_en:
      'Benchmark B2B technology service architecture featuring crisp typography, interactive system previews, and modular sections.',
    description_es:
      'Referente en diseño para empresas tecnológicas y de servicios B2B con tipografía limpia, vistas interactivas y secciones modulares.',
    design_features_en: [
      'Interactive UI architecture previews',
      'Diagonal grid rhythm & subtle gradients',
      'High-clarity B2B enterprise trust hierarchy',
    ],
    design_features_es: [
      'Vistas previas interactivas de arquitectura',
      'Ritmo geométrico limpio y gradientes sutiles',
      'Jerarquía clara enfocada en conversión B2B',
    ],
    sort_order: 10,
  },
];
