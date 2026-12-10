import { Dictionary } from './types';

export const enDictionary: Dictionary = {
  locale: 'en',
  htmlLang: 'en',
  meta: {
    siteTitle: 'MUBY LABS | International Web Development & Custom Software Agency',
    homeTitle: 'MUBY LABS | Web Development, Custom Software & Business Automation',
    homeDescription:
      'International digital solutions & software development studio. We design professional websites, custom management systems, inventory platforms, and business automation.',
    servicesTitle: 'Web Development, Custom Software & Automation Services | MUBY LABS',
    servicesDescription:
      'Explore MUBY LABS services: corporate websites, e-commerce platforms, custom CRM/ERP software, inventory systems, and workflow automation.',
    solutionsTitle: 'Technology Solutions by Industry | MUBY LABS',
    solutionsDescription:
      'Tailored software and web solutions for healthcare & dental clinics, retail, restaurants, distribution, professional services, and logistics.',
    portfolioTitle: 'Interactive Demos & Concept Portfolio | MUBY LABS',
    portfolioDescription:
      'Explore functional concept projects built by MUBY LABS: Dental Clinic Website, Inventory Management System, E-commerce Platform, and CRM Business Platform.',
    aboutTitle: 'About Us | Technology That Transforms Businesses | MUBY LABS',
    aboutDescription:
      'Learn about MUBY LABS mission, vision, engineering values, and modern software architecture approach for international businesses.',
    blogTitle: 'Insights & Engineering Blog | MUBY LABS',
    blogDescription:
      'Articles on web development, business management software, digital transformation, business automation, and modern technology trends.',
    contactTitle: 'Request a Quote & Free Consultation | MUBY LABS',
    contactDescription:
      'Start your website or custom software project with MUBY LABS. Bilingual technical consulting for international companies.',
    privacyTitle: 'Privacy Policy | MUBY LABS',
    termsTitle: 'Terms & Conditions | MUBY LABS',
    cookiesTitle: 'Cookie Policy | MUBY LABS',
  },
  brand: {
    name: 'MUBY LABS',
    slogan: 'Technology that transforms businesses.',
    positioning: 'International Digital Solutions & Software Development Studio',
  },
  nav: {
    home: 'Home',
    services: 'Services',
    solutions: 'Solutions',
    portfolio: 'Portfolio',
    about: 'About Us',
    blog: 'Blog',
    contact: 'Contact',
    cta: "Let's Talk",
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Language',
  },
  hero: {
    eyebrow: 'International Digital Solutions & Software Development Studio',
    title: 'Building Digital Experiences. Engineering Business Growth.',
    description:
      'We design professional websites and develop custom software solutions that help businesses automate operations, improve efficiency and grow.',
    primaryCta: 'Get a Free Consultation',
    secondaryCta: 'Explore Our Services',
    marketsLabel: 'Serving international businesses across:',
    marketsList: ['United States', 'Spain', 'Mexico', 'Colombia', 'Chile', 'Peru'],
    visualHeader: 'MUBY LABS · Architecture Blueprint',
    visualStatus: 'Production Ready',
    visualMetrics: [
      { label: 'Core Stack', value: 'Next.js + TS' },
      { label: 'Data Layer', value: 'PostgreSQL / RLS' },
      { label: 'Delivery', value: 'Global Edge' },
    ],
    visualModules: [
      { name: 'Web Experiences', detail: 'High-conversion corporate & e-commerce interfaces' },
      { name: 'Custom Software', detail: 'Inventory, POS, CRM & ERP workflows' },
      { name: 'Smart Automation', detail: 'REST APIs, webhooks & transactional alerts' },
    ],
  },
  services: {
    eyebrow: 'Core Capabilities',
    title: 'Engineering Solutions Built Around Your Operations',
    subtitle:
      'From customer-facing web platforms to internal operational software and smart automation, every layer is engineered for reliability and clarity.',
    categories: [
      {
        id: 'web',
        title: 'Web Development',
        tagline: 'Brand Authority & Conversion',
        description:
          'Professional websites designed to strengthen your brand and convert visitors into customers.',
        features: [
          'Corporate Websites',
          'Landing Pages',
          'E-commerce Development',
          'Booking Websites',
          'Professional Portfolios',
          'Responsive Web Design',
        ],
        ctaLabel: 'Request a Quote',
        serviceOptionValue: 'Professional Website',
      },
      {
        id: 'software',
        title: 'Custom Software Development',
        tagline: 'Tailored Operational Systems',
        description:
          'Custom-built software designed around your business operations and specific requirements.',
        features: [
          'Inventory Management Systems',
          'Sales Management Systems',
          'CRM Solutions',
          'ERP Systems',
          'Business Management Platforms',
          'Custom Dashboards',
          'Reporting Systems',
        ],
        ctaLabel: 'Request a Quote',
        serviceOptionValue: 'Custom Software',
      },
      {
        id: 'automation',
        title: 'Business Automation',
        tagline: 'Connected Workflows',
        description:
          'Smart integrations and automation solutions that reduce repetitive work and improve business productivity.',
        features: [
          'Workflow Automation',
          'API Integrations',
          'Database Integration',
          'Automated Notifications',
          'Business Process Optimization',
        ],
        ctaLabel: 'Request a Quote',
        serviceOptionValue: 'Business Automation',
      },
    ],
  },
  industries: {
    eyebrow: 'Industry Applications',
    title: 'Technology Solutions for Every Business.',
    subtitle:
      'Examples of tailored digital platforms and operational tools MUBY LABS can architect and build for your sector.',
    disclaimer:
      'Representative capabilities illustrating the types of custom platforms we design for each industry.',
    items: [
      {
        id: 'healthcare',
        title: 'Healthcare & Dental Clinics',
        summary:
          'Patient-first booking experiences paired with internal appointment and clinical record coordination.',
        examples: [
          'Online specialist appointment scheduling & reminders',
          'Doctor profiles, treatment catalogs & multilingual portals',
          'Patient intake forms & secure administrative dashboards',
        ],
      },
      {
        id: 'retail',
        title: 'Retail & E-commerce',
        summary:
          'High-speed online storefronts synchronized with stock visibility and order fulfillment.',
        examples: [
          'Product catalogs with variants, filters & search',
          'Shopping cart, checkout workflows & payment integration',
          'Real-time inventory sync across storefront & warehouse',
        ],
      },
      {
        id: 'restaurants',
        title: 'Restaurants & Hospitality',
        summary:
          'Frictionless reservation portals, digital menus, and kitchen/counter order workflows.',
        examples: [
          'QR digital menus & multi-branch table reservations',
          'Direct online ordering without third-party commissions',
          'Shift reporting & daily sales reconciliation tools',
        ],
      },
      {
        id: 'distribution',
        title: 'Distribution Companies',
        summary:
          'Centralized B2B order portals, SKU tracking, and multi-warehouse inventory visibility.',
        examples: [
          'Multi-warehouse stock control & low-stock alerts',
          'Wholesale pricing tiers & B2B customer portals',
          'Purchase orders, supplier tracking & margin reports',
        ],
      },
      {
        id: 'professional',
        title: 'Professional Services',
        summary:
          'Credible corporate presence integrated with automated lead qualification and client portals.',
        examples: [
          'High-trust service websites with bilingual SEO',
          'Consultation booking & automated quote routing',
          'Client document sharing & project milestone tracking',
        ],
      },
      {
        id: 'logistics',
        title: 'Logistics & Operations',
        summary:
          'Operational control panels to track dispatches, fleet statuses, and warehouse throughput.',
        examples: [
          'Dispatch checklists & delivery status portals',
          'Barcode/SKU movement logs & audit trails',
          'Automated alerts via email or messaging APIs',
        ],
      },
    ],
  },
  portfolio: {
    eyebrow: 'Interactive Showcase',
    title: 'Concept Projects & Live Functional Demos',
    subtitle:
      'Explore interactive concept applications built to demonstrate our UI/UX standards, clean code architecture, and business logic.',
    notice:
      'Each item below is clearly labeled as a Demo Project or Concept Project created to showcase technical capabilities.',
    viewProjectLabel: 'View Project',
    exploreDemoLabel: 'Explore Demo',
    requestSimilarLabel: 'Request a Similar Solution',
    projects: [
      {
        id: 'dental',
        code: 'PROJECT 01',
        slug: 'dental-clinic',
        badge: 'Demo Project',
        title: 'Dental Clinic Website',
        category: 'Healthcare & Booking Web',
        description:
          'Modern dental clinic platform featuring treatments, specialist directory, interactive appointment request flow, and patient contact portal.',
        highlights: [
          'Treatments & clinical services showcase',
          'Specialist profiles & availability picker',
          'Interactive appointment booking form',
          'Mobile-optimized patient contact flow',
        ],
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
        demoHref: '/en/demos/dental-clinic',
      },
      {
        id: 'inventory',
        code: 'PROJECT 02',
        slug: 'inventory-system',
        badge: 'Concept Project',
        title: 'Inventory Management System',
        category: 'Operations & Stock Control',
        description:
          'Full-featured administrative panel to manage products, categories, SKUs, purchases, sales, live stock levels, low-stock alerts, and reports.',
        highlights: [
          'Products, categories & unique SKU tracking',
          'Purchase entries & outbound sales logs',
          'Automated low-stock alerts & thresholds',
          'Executive KPI summary & reporting',
        ],
        techStack: ['React', 'TypeScript', 'PostgreSQL', 'Supabase RLS'],
        demoHref: '/en/demos/inventory-system',
      },
      {
        id: 'ecommerce',
        code: 'PROJECT 03',
        slug: 'ecommerce',
        badge: 'Demo Project',
        title: 'E-commerce Platform',
        category: 'Retail & Online Commerce',
        description:
          'Clean digital storefront and management interface with product catalog, interactive shopping cart, order tracking, customer directory, and sales view.',
        highlights: [
          'Filterable product catalog & variants',
          'Interactive shopping cart & checkout summary',
          'Order queue & customer management',
          'Product & sales management dashboard',
        ],
        techStack: ['Next.js', 'Tailwind CSS', 'REST API', 'Vercel'],
        demoHref: '/en/demos/ecommerce',
      },
      {
        id: 'crm',
        code: 'PROJECT 04',
        slug: 'crm',
        badge: 'Concept Project',
        title: 'CRM Business Platform',
        category: 'Sales & Commercial Pipeline',
        description:
          'Commercial management workspace built to track clients, incoming prospects, sales pipeline opportunities, follow-up tasks, and conversion metrics.',
        highlights: [
          'Clients & leads centralized directory',
          'Visual deal stages & commercial pipeline',
          'Follow-up task manager & activity status',
          'Pipeline value & conversion analytics',
        ],
        techStack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
        demoHref: '/en/demos/crm',
      },
    ],
  },
  process: {
    eyebrow: 'Engineering Workflow',
    title: 'Our Development Process.',
    subtitle:
      'A structured five-stage methodology built for transparency, predictable milestones, and long-term maintainability.',
    stages: [
      {
        step: '01',
        title: 'Discovery',
        description:
          'Understand your business model, operational bottlenecks, target markets, and project goals.',
      },
      {
        step: '02',
        title: 'Planning & Strategy',
        description:
          'Define functional scope, database schema, technical architecture, and delivery roadmap.',
      },
      {
        step: '03',
        title: 'UI/UX Design',
        description:
          'Craft a modern, intuitive, accessible, and responsive interface tailored to your brand.',
      },
      {
        step: '04',
        title: 'Development & Testing',
        description:
          'Engineer frontend, backend APIs, integrations, security policies, and end-to-end QA testing.',
      },
      {
        step: '05',
        title: 'Launch & Support',
        description:
          'Deploy to production infrastructure with SEO readiness, monitoring, and ongoing support.',
      },
    ],
  },
  tech: {
    eyebrow: 'Modern Stack',
    title: 'Technologies We Build With',
    subtitle:
      'We select proven, maintainable technologies suited to modern web performance, relational data integrity, and global cloud delivery.',
    disclaimer:
      'Listed technologies represent the engineering stack MUBY LABS utilizes for client projects and is not presented as third-party corporate certification.',
    groups: [
      {
        category: 'Frontend',
        items: [
          { name: 'Next.js', role: 'App Router, SSR & Technical SEO' },
          { name: 'React', role: 'Interactive UI Architecture' },
          { name: 'TypeScript', role: 'End-to-End Type Safety' },
          { name: 'Tailwind CSS', role: 'Responsive Design Systems' },
        ],
      },
      {
        category: 'Backend',
        items: [
          { name: 'Node.js', role: 'Scalable Server Runtime' },
          { name: 'REST APIs', role: 'Validated Service Endpoints' },
          { name: 'Supabase', role: 'Auth, Realtime & RLS Security' },
        ],
      },
      {
        category: 'Database',
        items: [
          { name: 'PostgreSQL', role: 'Relational Data Integrity' },
          { name: 'MySQL', role: 'Structured Business Storage' },
        ],
      },
      {
        category: 'Infrastructure',
        items: [
          { name: 'Vercel', role: 'Global Edge Deployment' },
          { name: 'Cloud Services', role: 'Storage, Email & DNS' },
          { name: 'GitHub', role: 'Version Control & CI/CD' },
        ],
      },
    ],
  },
  about: {
    eyebrow: 'Who We Are',
    title: 'We Build Technology Around Your Business.',
    description:
      'At Muby Labs, we believe technology should solve real business challenges. We create digital experiences and custom software solutions designed to help companies operate smarter, work faster and grow with confidence.',
    missionTitle: 'Our Mission',
    missionText:
      'To deliver clean, purposeful web platforms and custom software systems that eliminate operational friction and empower growing businesses globally.',
    visionTitle: 'Our Vision',
    visionText:
      'To be a trusted long-term engineering partner for companies seeking software tailored to their workflows rather than forcing their teams into rigid templates.',
    valuesTitle: 'Core Values',
    values: [
      {
        title: 'Engineering Clarity',
        desc: 'Maintainable architectures, typed codebases, and clear communication at every milestone.',
      },
      {
        title: 'Security by Design',
        desc: 'Server-side validation, Row Level Security (RLS), rate limiting, and zero exposed secrets.',
      },
      {
        title: 'Business Alignment',
        desc: 'Every feature is evaluated by how well it streamlines work or drives measurable growth.',
      },
    ],
    approachTitle: 'Our Technology Approach',
    approachText:
      'We combine modern full-stack frameworks with relational databases and clean UI/UX principles so your platform loads quickly, ranks cleanly in search engines, and scales safely.',
  },
  faq: {
    eyebrow: 'Frequently Asked Questions',
    title: 'Clear Answers for Decision Makers & Search Assistants',
    subtitle:
      'Key details about working with MUBY LABS on international web development, custom software, and business automation.',
    items: [
      {
        question: 'What services does MUBY LABS provide?',
        answer:
          'MUBY LABS develops corporate websites, landing pages, e-commerce storefronts, custom software systems (inventory management, sales POS, CRM, ERP, custom dashboards), and business process automations via REST APIs and database integrations.',
      },
      {
        question: 'Can MUBY LABS work with companies outside Peru or in English-speaking markets?',
        answer:
          'Yes. MUBY LABS operates as an international digital solutions studio serving clients across the United States, Spain, Mexico, Colombia, Chile, Peru, and other global markets in both English and Spanish.',
      },
      {
        question: 'How does custom software differ from off-the-shelf templates?',
        answer:
          'Instead of adapting your business operations to generic SaaS limitations, custom software is architected around your exact products, permissions, SKU structures, reporting needs, and integrations.',
      },
      {
        question: 'How do you protect business data and quote submissions?',
        answer:
          'Our architecture implements frontend and backend validation, spam protection, API rate limiting, strict environment variable management, HTTPS security headers, and Supabase Row Level Security (RLS) policies.',
      },
      {
        question: 'How can we start a project or request a quote?',
        answer:
          'Complete the intelligent quote form on our Contact page with your requirements and estimated budget, or reach out via WhatsApp when configured to schedule an initial discovery consultation.',
      },
    ],
  },
  contact: {
    eyebrow: 'Start Your Project',
    title: 'Tell Us About Your Goals',
    subtitle:
      'Share your project requirements and estimated scope. Every submission is validated on both client and server and routed securely to our engineering team.',
    fields: {
      fullName: 'Full Name',
      fullNamePlaceholder: 'John Carter',
      businessName: 'Business Name',
      businessNamePlaceholder: 'Acme Logistics LLC',
      email: 'Business Email',
      emailPlaceholder: 'john@company.com',
      country: 'Country',
      countryPlaceholder: 'United States, Spain, Mexico...',
      phone: 'Phone / WhatsApp',
      phonePlaceholder: '+1 555 019 2834',
      service: 'Service Required',
      projectDescription: 'Project Description',
      projectDescriptionPlaceholder:
        'Describe your objectives, key modules, integrations, or timeline...',
      estimatedBudget: 'Estimated Budget',
      contactMethod: 'Preferred Contact Method',
    },
    serviceOptions: [
      'Professional Website',
      'E-commerce',
      'Custom Software',
      'Inventory Management',
      'CRM / ERP',
      'Business Automation',
      'Other',
    ],
    budgetOptions: [
      'Less than $500',
      '$500 – $1,000',
      '$1,000 – $3,000',
      '$3,000 – $5,000',
      'More than $5,000',
      'Not sure yet',
    ],
    contactMethods: ['Email', 'WhatsApp', 'Phone Call', 'Video Meeting'],
    submitLabel: 'Submit Project Request',
    submittingLabel: 'Validating & Sending...',
    successTitle: 'Request Received Successfully',
    successMessage:
      'Thank you for contacting MUBY LABS. Our team will review your project scope and respond via your preferred channel.',
    configNotePrefix: 'Integration status:',
    validationErrors: {
      required: 'Please complete all required fields.',
      email: 'Please enter a valid business email address.',
      minDescription: 'Please provide at least 20 characters describing your project.',
    },
    securityNote: 'Protected with server-side validation, anti-spam checks & rate limiting.',
  },
  whatsapp: {
    tooltip: 'Chat with MUBY LABS',
    ariaLabel: 'Contact MUBY LABS via WhatsApp',
    defaultMessage:
      "Hello, I'm interested in Muby Labs web development and software services.",
    unconfiguredNotice: 'WhatsApp number not configured in NEXT_PUBLIC_WHATSAPP_NUMBER',
  },
  blog: {
    eyebrow: 'Editorial Resources',
    title: 'Engineering & Digital Strategy Blog',
    subtitle:
      'Practical guides on modern web architecture, inventory systems, automation workflows, and digital transformation.',
    allCategories: 'All Categories',
    readArticle: 'Read Article',
    backToBlog: 'Back to Blog',
    publishedLabel: 'Published',
    exampleNotice:
      'Sample Editorial Content — Prepared as demonstrative articles illustrating MUBY LABS publishing capabilities.',
    articles: [
      {
        slug: 'why-custom-inventory-software-beats-spreadsheets',
        category: 'Business Software',
        categoryLabel: 'Business Software',
        title: 'Why Growing Distributors Replace Spreadsheets with Custom Inventory Systems',
        description:
          'How real-time SKU tracking, automated low-stock alerts, and role-based permissions prevent stockouts and costly manual reconciliation errors.',
        content: [
          'Spreadsheets are a natural starting point for early-stage businesses, yet as SKU counts, suppliers, and sales channels expand, manual files quickly introduce version conflicts and blind spots.',
          'A custom inventory management system backed by a relational PostgreSQL database ensures every purchase order, warehouse transfer, and point-of-sale transaction updates stock atomically.',
          'By adding automated reorder thresholds and clean executive dashboards, operations teams gain instant visibility across warehouses while reducing administrative hours.',
        ],
        publishedAt: '2026-10-15',
        readTime: '4 min read',
        seoTitle: 'Custom Inventory Software vs Spreadsheets | MUBY LABS',
        metaDescription:
          'Discover why distributors move from spreadsheets to custom inventory systems with real-time SKU tracking and automated alerts.',
        exampleBadge: 'Sample Editorial Article',
      },
      {
        slug: 'technical-seo-and-geo-for-international-websites',
        category: 'Web Development',
        categoryLabel: 'Web Development',
        title: 'Technical SEO & GEO Readiness for Bilingual International Websites',
        description:
          'Structuring localized Next.js routes, hreflang tags, and Schema.org JSON-LD so both search engines and AI assistants accurately understand your business.',
        content: [
          'Expanding across borders requires more than translating visible text. Search engines expect dedicated localized URLs such as /en and /es backed by independent metadata and hreflang alternates.',
          'Combining clean Server Components with structured JSON-LD schemas (Organization, Service, and BlogPosting) helps generative engines parse your offerings accurately without guesswork.',
          'Fast Core Web Vitals, compressed assets, and semantic HTML remain foundational for global visibility and conversion.',
        ],
        publishedAt: '2026-10-22',
        readTime: '5 min read',
        seoTitle: 'Bilingual SEO & GEO Architecture in Next.js | MUBY LABS',
        metaDescription:
          'Best practices for bilingual /en and /es routing, hreflang tags, Core Web Vitals, and structured JSON-LD metadata.',
        exampleBadge: 'Sample Editorial Article',
      },
      {
        slug: 'practical-business-automation-with-rest-apis',
        category: 'Business Automation',
        categoryLabel: 'Business Automation',
        title: 'Practical Business Automation: Connecting Forms, Databases & Notifications',
        description:
          'Eliminate repetitive copy-pasting between web inquiries, CRM pipelines, and internal email or messaging alerts using validated API workflows.',
        content: [
          'Many teams lose hours every week manually copying lead details from emails into spreadsheets or CRM tools. Smart API integration removes that friction completely.',
          'When a client submits a structured quote request, a server-side endpoint validates inputs, checks rate limits, persists the lead in Supabase, and triggers instant transactional notifications.',
          'Automation starts small—with reliable data capture and routing—and scales naturally as your operational processes mature.',
        ],
        publishedAt: '2026-11-02',
        readTime: '4 min read',
        seoTitle: 'Business Process Automation with APIs | MUBY LABS',
        metaDescription:
          'Learn how validated API workflows connect web forms, relational databases, and automated notifications to boost productivity.',
        exampleBadge: 'Sample Editorial Article',
      },
      {
        slug: 'digital-transformation-roadmap-for-smes',
        category: 'Digital Transformation',
        categoryLabel: 'Digital Transformation',
        title: 'A Pragmatic Digital Transformation Roadmap for Small & Medium Businesses',
        description:
          'How to prioritize high-impact web experiences and custom operational modules without over-engineering or disrupting daily work.',
        content: [
          'Successful digital transformation is rarely about replacing every tool overnight. It begins by identifying the highest-friction workflow impacting customer trust or team speed.',
          'Phase one typically establishes a clear, fast web presence with structured lead capture. Phase two integrates tailored dashboards, client portals, or inventory controls around existing habits.',
          'Incremental, modular engineering lets companies realize measurable efficiency gains from the first release.',
        ],
        publishedAt: '2026-11-09',
        readTime: '5 min read',
        seoTitle: 'Digital Transformation Roadmap for SMEs | MUBY LABS',
        metaDescription:
          'A practical step-by-step approach for SMEs adopting custom web platforms, operational dashboards, and workflow automation.',
        exampleBadge: 'Sample Editorial Article',
      },
    ],
  },
  footer: {
    companyHeading: 'Company',
    servicesHeading: 'Services',
    contactHeading: 'Contact',
    legalHeading: 'Legal',
    links: {
      about: 'About Us',
      process: 'Our Process',
      portfolio: 'Portfolio',
      blog: 'Blog',
      webDev: 'Web Development',
      customSoftware: 'Custom Software',
      automation: 'Business Automation',
      email: 'Business Email',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
      contactForm: 'Contact Form',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cookies: 'Cookie Policy',
    },
    rightsReserved: 'All rights reserved.',
  },
  legal: {
    privacyTitle: 'Privacy Policy',
    privacyIntro:
      'MUBY LABS respects your privacy and handles inquiry information strictly for evaluating project requests and communicating with prospective clients.',
    privacySections: [
      {
        heading: '1. Data We Collect',
        body: 'When you submit our quote form, we collect your name, business name, email address, country, phone number, selected service, budget range, and project description.',
      },
      {
        heading: '2. Purpose & Storage',
        body: 'Submitted data is validated on the server and stored in protected databases with Row Level Security (RLS) so authorized team members can respond to your inquiry.',
      },
      {
        heading: '3. Data Protection & Rights',
        body: 'We do not sell or rent client contact information. You may request access, correction, or deletion of your inquiry data at any time by contacting our business email.',
      },
    ],
    termsTitle: 'Terms & Conditions',
    termsIntro:
      'These terms govern access to the MUBY LABS website, interactive concept demos, and software consulting inquiries.',
    termsSections: [
      {
        heading: '1. Concept & Demo Projects',
        body: 'Interactive demonstrations published in our Portfolio are concept projects created by MUBY LABS to showcase engineering capabilities and do not represent endorsements by third parties.',
      },
      {
        heading: '2. Project Proposals',
        body: 'Any formal software development or web design engagement is governed by a mutually signed Statement of Work defining deliverables, milestones, and pricing.',
      },
      {
        heading: '3. Intellectual Property',
        body: 'The MUBY LABS brand mark, interface design, and editorial materials on this website remain the intellectual property of MUBY LABS.',
      },
    ],
    cookiesTitle: 'Cookie Policy',
    cookiesIntro:
      'MUBY LABS uses strictly necessary cookies and browser storage only where required for core functionality and secure administrative authentication.',
    cookiesSections: [
      {
        heading: '1. Essential Session Cookies',
        body: 'Authenticated access to the private administrative dashboard relies on an HttpOnly, signed session cookie to prevent unauthorized access.',
      },
      {
        heading: '2. Language & Demo State',
        body: 'Public browsing routes (/en and /es) rely on localized URLs and do not require invasive third-party advertising trackers.',
      },
    ],
  },
  demos: {
    bannerLabel: 'Interactive Concept / Demo Environment — Sample Data Only',
    backToPortfolio: 'Back to Portfolio',
    requestSimilar: 'Request a Similar Solution',
  },
  demosShowcase: {
    eyebrow: 'Industry Concept Demos',
    titlePrefix: 'See a website',
    titleHighlight: 'like yours',
    viewAllLabel: 'View all demos',
    badgeLabel: 'DEMO',
    cards: [
      {
        id: 'fitness',
        industry: 'Gyms & Fitness',
        brandMock: 'IRONCORE',
        headline: 'NO EXCUSES',
        subline: 'Elite equipment, personal coaches & online memberships.',
        cta: 'View Plans',
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'hero-dark',
        href: '/en/contact?service=Professional%20Website',
      },
      {
        id: 'ecommerce',
        industry: 'E-Commerce',
        brandMock: 'ATELIER',
        headline: 'Effortless modern retail',
        subline: 'Curated collections, cart & fast checkout experience.',
        cta: 'Shop Collection',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'split-white',
        href: '/en/demos/ecommerce',
      },
      {
        id: 'accounting',
        industry: 'Legal & Accounting',
        brandMock: 'VERITAS LAW',
        headline: 'Protecting what matters most',
        subline: 'Strategic legal & corporate advisory portals.',
        cta: 'Free Consultation',
        imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'navy-overlay',
        href: '/en/contact?service=Professional%20Website',
      },
      {
        id: 'dental',
        industry: 'Dental Clinics',
        brandMock: 'ALBA CLINIC',
        headline: 'Your health, clear appointments & care',
        subline: 'Specialists, treatments & instant online scheduling.',
        cta: 'Book Visit',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'teal-left',
        href: '/en/demos/dental-clinic',
      },
      {
        id: 'inventory',
        industry: 'Inventory & Stock',
        brandMock: 'STOCKFLOW',
        headline: 'Real-time SKU & multi-warehouse control',
        subline: 'Purchases, outbound sales & automated stock alerts.',
        cta: 'Open Panel',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'navy-overlay',
        href: '/en/demos/inventory-system',
      },
      {
        id: 'crm',
        industry: 'CRM & Sales',
        brandMock: 'PIPELINE PRO',
        headline: 'STYLE THAT CONVERTS',
        subline: 'Track every prospect, deal stage & commercial goal.',
        cta: 'View Pipeline',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'hero-dark',
        href: '/en/demos/crm',
      },
      {
        id: 'realestate',
        industry: 'Real Estate',
        brandMock: 'URBANA',
        headline: 'Find the home you always dreamed of',
        subline: 'Houses, apartments & verified property listings.',
        cta: 'Search Now',
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'card-light',
        href: '/en/contact?service=Professional%20Website',
      },
      {
        id: 'logistics',
        industry: 'Logistics & Finance',
        brandMock: 'ORDEN PRO',
        headline: 'Your business numbers, cleanly in order',
        subline: 'Accounting, B2B dispatch & real-time reporting.',
        cta: 'Request Advisory',
        imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
        layoutVariant: 'split-white',
        href: '/en/demos/inventory-system',
      },
    ],
  },
};
