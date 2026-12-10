export type Locale = 'en' | 'es';

export const SUPPORTED_LOCALES: Locale[] = ['en', 'es'];

export interface ServiceCategory {
  id: 'web' | 'software' | 'automation';
  title: string;
  tagline: string;
  description: string;
  features: string[];
  ctaLabel: string;
  serviceOptionValue: string;
}

export type PortfolioFilterKey = 'all' | 'web' | 'software' | 'ecommerce' | 'enterprise';

export interface IndustryItem {
  id: string;
  title: string;
  summary: string;
  imageUrl: string;
  examples: string[];
  demoHref: string;
}

export interface PortfolioProject {
  id: string;
  code: string;
  slug: string;
  badge: string;
  filterCategory: Exclude<PortfolioFilterKey, 'all'>;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  highlights: string[];
  techStack: string[];
  demoHref: string;
}

export interface PricingPlan {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  priceKey: string;
  defaultPriceLabel: string;
  timelineKey: string;
  defaultTimelineLabel: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
  serviceOptionValue: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export interface TechGroup {
  category: string;
  items: { name: string; role: string }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogArticle {
  slug: string;
  category:
    | 'Web Development'
    | 'Business Software'
    | 'Digital Transformation'
    | 'Business Automation'
    | 'Technology Trends';
  categoryLabel: string;
  title: string;
  description: string;
  content: string[];
  publishedAt: string;
  readTime: string;
  seoTitle: string;
  metaDescription: string;
  exampleBadge: string;
}

export interface Dictionary {
  locale: Locale;
  htmlLang: string;
  meta: {
    siteTitle: string;
    homeTitle: string;
    homeDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    solutionsTitle: string;
    solutionsDescription: string;
    portfolioTitle: string;
    portfolioDescription: string;
    exploreDesignsTitle: string;
    exploreDesignsDescription: string;
    configuratorTitle: string;
    configuratorDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    blogTitle: string;
    blogDescription: string;
    contactTitle: string;
    contactDescription: string;
    privacyTitle: string;
    termsTitle: string;
    cookiesTitle: string;
  };
  brand: {
    name: string;
    slogan: string;
    positioning: string;
  };
  nav: {
    home: string;
    services: string;
    solutions: string;
    portfolio: string;
    exploreDesigns: string;
    about: string;
    blog: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    marketsLabel: string;
    marketsList: string[];
    visualHeader: string;
    visualStatus: string;
    visualMetrics: { label: string; value: string }[];
    visualModules: { name: string; detail: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: ServiceCategory[];
  };
  industries: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    viewDemoLabel: string;
    requestSimilarLabel: string;
    items: IndustryItem[];
  };
  portfolio: {
    eyebrow: string;
    title: string;
    subtitle: string;
    notice: string;
    filters: { key: PortfolioFilterKey; label: string }[];
    viewProjectLabel: string;
    exploreDemoLabel: string;
    requestSimilarLabel: string;
    projects: PortfolioProject[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    timelinePrefix: string;
    plans: PricingPlan[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stages: ProcessStage[];
  };
  tech: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    groups: TechGroup[];
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    storyTitle: string;
    storyText: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    values: { title: string; desc: string }[];
    approachTitle: string;
    approachText: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FAQItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      businessName: string;
      businessNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      country: string;
      countryPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      service: string;
      projectDescription: string;
      projectDescriptionPlaceholder: string;
      estimatedBudget: string;
      contactMethod: string;
    };
    serviceOptions: string[];
    budgetOptions: string[];
    contactMethods: string[];
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successMessage: string;
    configNotePrefix: string;
    validationErrors: {
      required: string;
      email: string;
      minDescription: string;
    };
    securityNote: string;
  };
  whatsapp: {
    tooltip: string;
    ariaLabel: string;
    defaultMessage: string;
    unconfiguredNotice: string;
  };
  blog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allCategories: string;
    readArticle: string;
    backToBlog: string;
    publishedLabel: string;
    exampleNotice: string;
    articles: BlogArticle[];
  };
  footer: {
    companyHeading: string;
    servicesHeading: string;
    contactHeading: string;
    legalHeading: string;
    links: {
      about: string;
      process: string;
      portfolio: string;
      blog: string;
      webDev: string;
      customSoftware: string;
      automation: string;
      email: string;
      whatsapp: string;
      linkedin: string;
      contactForm: string;
      privacy: string;
      terms: string;
      cookies: string;
    };
    rightsReserved: string;
  };
  legal: {
    privacyTitle: string;
    privacyIntro: string;
    privacySections: { heading: string; body: string }[];
    termsTitle: string;
    termsIntro: string;
    termsSections: { heading: string; body: string }[];
    cookiesTitle: string;
    cookiesIntro: string;
    cookiesSections: { heading: string; body: string }[];
  };
  demos: {
    bannerLabel: string;
    backToPortfolio: string;
    requestSimilar: string;
  };
  demosShowcase: {
    eyebrow: string;
    titlePrefix: string;
    titleHighlight: string;
    viewAllLabel: string;
    badgeLabel: string;
    cards: {
      id: string;
      industry: string;
      brandMock: string;
      headline: string;
      subline: string;
      cta: string;
      imageUrl: string;
      layoutVariant: 'hero-dark' | 'split-white' | 'teal-left' | 'card-light' | 'navy-overlay';
      href: string;
    }[];
  };
  exploreDesigns: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    allCategories: string;
    searchPlaceholder: string;
    visitSiteLabel: string;
    wantSimilarLabel: string;
    designFeaturesLabel: string;
    viewFullGalleryLabel: string;
  };
  configurator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepOfLabel: string;
    nextLabel: string;
    backLabel: string;
    editLabel: string;
    submitLabel: string;
    submittingLabel: string;
    noReferenceOptionTitle: string;
    noReferenceOptionDesc: string;
    steps: {
      title: string;
      subtitle: string;
    }[];
    labels: {
      businessName: string;
      businessNamePlaceholder: string;
      industry: string;
      country: string;
      countryPlaceholder: string;
      companyStage: string;
      businessSummary: string;
      businessSummaryPlaceholder: string;
      visualStyle: string;
      features: string;
      palette: string;
      customPrimaryColor: string;
      languages: string;
      modifications: string;
      modificationsPlaceholder: string;
      budget: string;
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      contactMethod: string;
      selectedReference: string;
    };
    companyStages: string[];
    visualStyles: { id: string; title: string; desc: string }[];
    featureOptions: string[];
    palettes: { id: string; name: string; primary: string; accent: string; bg: string }[];
    languageOptions: string[];
    budgetOptions: string[];
    contactMethods: string[];
    errors: {
      businessRequired: string;
      contactRequired: string;
      invalidEmail: string;
      minModifications: string;
    };
    successTitle: string;
    successMessage: string;
    startAnotherLabel: string;
  };
}
