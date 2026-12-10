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
    exploreDesignsTitle: 'Explore Verified Web Design References by Sector | MUBY LABS',
    exploreDesignsDescription:
      'Browse real international web references across 10 business categories to inspire your custom website or digital platform.',
    configuratorTitle: 'Build Your Project from a Reference | MUBY LABS',
    configuratorDescription:
      'Interactive 10-step project configurator: pick a reference design, select visual style, features, colors, languages, and request your custom quote.',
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
    exploreDesigns: 'Explore Designs',
    about: 'About Us',
    blog: 'Blog',
    contact: 'Contact',
    cta: 'Request a Quote',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    languageLabel: 'Language',
  },
  hero: {
    eyebrow: 'International Digital Solutions & Software Development Studio',
    titleLine1: 'We build digital experiences.',
    titleLine2: 'We engineer business growth.',
    description:
      'We develop professional websites, custom enterprise software systems, and digital solutions that help companies scale.',
    primaryCta: 'Request a Quote',
    secondaryCta: 'Explore Projects',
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
    eyebrow: 'Industry Demonstrations',
    title: 'Discover what we can build for your business.',
    subtitle:
      'Explore tailored industry solutions and interactive concepts engineered by MUBY LABS.',
    disclaimer:
      'Representative industry capabilities and interactive demos. No third-party client endorsements implied.',
    viewDemoLabel: 'View Demo',
    requestSimilarLabel: 'Request Similar Solution',
    items: [
      {
        id: 'dental',
        title: 'Dental Clinics',
        summary:
          'Patient-first appointment portals, treatment catalogs, and specialist schedules.',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
        examples: ['Online specialist booking', 'Clinical service catalog', 'Automated reminders'],
        demoHref: '/en/demos/dental-clinic',
      },
      {
        id: 'restaurants',
        title: 'Restaurants',
        summary:
          'Interactive digital menus, table reservations, and direct order workflows.',
        imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
        examples: ['QR digital menus', 'Direct table booking', 'Daily sales summary'],
        demoHref: '/en/demos/ecommerce',
      },
      {
        id: 'online-stores',
        title: 'Online Stores',
        summary:
          'High-speed e-commerce storefronts with shopping cart, order tracking, and stock control.',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
        examples: ['Filterable product catalog', 'Interactive cart & checkout', 'Order management'],
        demoHref: '/en/demos/ecommerce',
      },
      {
        id: 'gyms',
        title: 'Gyms & Fitness',
        summary:
          'Membership management, class calendars, and high-impact promotional landing pages.',
        imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&auto=format&fit=crop&q=80',
        examples: ['Plan & membership showcase', 'Class schedule booking', 'Lead capture portal'],
        demoHref: '/en/demos/crm',
      },
      {
        id: 'real-estate',
        title: 'Real Estate',
        summary:
          'Modern property catalogs with search filters, galleries, and instant lead routing.',
        imageUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop&q=80',
        examples: ['Filterable property grid', 'Interactive inquiry forms', 'Agent CRM pipeline'],
        demoHref: '/en/demos/crm',
      },
      {
        id: 'distribution',
        title: 'Distribution Companies',
        summary:
          'B2B order portals, SKU tracking, and multi-warehouse inventory visibility.',
        imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&auto=format&fit=crop&q=80',
        examples: ['Multi-warehouse SKU stock', 'Low-stock alerts', 'Purchase & sales logs'],
        demoHref: '/en/demos/inventory-system',
      },
      {
        id: 'construction',
        title: 'Construction Companies',
        summary:
          'Corporate showcase portals for infrastructure projects, tenders, and equipment logs.',
        imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80',
        examples: ['Corporate project showcase', 'Technical dossier portals', 'Internal control panels'],
        demoHref: '/en/demos/corporate-website',
      },
      {
        id: 'professional',
        title: 'Professional Services',
        summary:
          'Credible corporate websites paired with consultation booking and client management.',
        imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80',
        examples: ['Bilingual SEO architecture', 'Consultation scheduling', 'Client pipeline CRM'],
        demoHref: '/en/demos/corporate-website',
      },
    ],
  },
  portfolio: {
    eyebrow: 'Interactive Portfolio',
    title: 'Projects that turn ideas into digital solutions.',
    subtitle:
      'Explore functional concept projects built to showcase MUBY LABS engineering quality, UI/UX craft, and business logic.',
    notice:
      'All initial projects below are clearly identified as DEMO or CONCEPT PROJECT to demonstrate capabilities.',
    filters: [
      { key: 'all', label: 'All' },
      { key: 'web', label: 'Web Development' },
      { key: 'software', label: 'Custom Software' },
      { key: 'ecommerce', label: 'E-commerce' },
      { key: 'enterprise', label: 'Enterprise Systems' },
    ],
    viewProjectLabel: 'View Project',
    exploreDemoLabel: 'Explore Demo',
    requestSimilarLabel: 'Request Similar Solution',
    projects: [
      {
        id: 'dental',
        code: '01',
        slug: 'dental-clinic',
        badge: 'DEMO',
        filterCategory: 'web',
        title: 'Dental Clinic Website',
        category: 'Web Development',
        description:
          'Modern dental clinic web platform with treatment catalog, specialist directory, interactive appointment scheduling, and patient contact.',
        imageUrl: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Treatments & clinical services showcase',
          'Specialist directory & availability',
          'Interactive booking form',
          'Mobile-first patient experience',
        ],
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        demoHref: '/en/demos/dental-clinic',
      },
      {
        id: 'inventory',
        code: '02',
        slug: 'inventory-system',
        badge: 'CONCEPT PROJECT',
        filterCategory: 'software',
        title: 'Inventory Management System',
        category: 'Custom Software',
        description:
          'Administrative dashboard for products, categories, SKU tracking, purchases, sales, live stock levels, low-stock alerts, and reports.',
        imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'SKU & category management',
          'Purchase entries & outbound sales',
          'Automated low-stock alerts',
          'Live valuation reports',
        ],
        techStack: ['React', 'TypeScript', 'PostgreSQL', 'Supabase'],
        demoHref: '/en/demos/inventory-system',
      },
      {
        id: 'ecommerce',
        code: '03',
        slug: 'ecommerce',
        badge: 'DEMO',
        filterCategory: 'ecommerce',
        title: 'E-commerce Platform',
        category: 'E-commerce',
        description:
          'Clean digital storefront and operations view featuring filterable catalog, shopping cart, orders, customers, and sales tracking.',
        imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Filterable product catalog',
          'Interactive cart & checkout',
          'Order queue management',
          'Sales overview',
        ],
        techStack: ['Next.js', 'Tailwind CSS', 'REST API'],
        demoHref: '/en/demos/ecommerce',
      },
      {
        id: 'crm',
        code: '04',
        slug: 'crm',
        badge: 'CONCEPT PROJECT',
        filterCategory: 'enterprise',
        title: 'CRM Business Dashboard',
        category: 'Enterprise Systems',
        description:
          'Commercial workspace for managing clients, incoming leads, opportunity pipeline stages, follow-up tasks, and sales metrics.',
        imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Leads & clients directory',
          'Visual deal pipeline',
          'Task tracking & follow-ups',
          'Pipeline conversion metrics',
        ],
        techStack: ['Next.js', 'TypeScript', 'Supabase'],
        demoHref: '/en/demos/crm',
      },
      {
        id: 'corporate',
        code: '05',
        slug: 'corporate-website',
        badge: 'DEMO',
        filterCategory: 'web',
        title: 'Corporate Website',
        category: 'Web Development',
        description:
          'International corporate presence designed for authority, bilingual SEO, service architecture clarity, and enterprise lead capture.',
        imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Executive corporate UI',
          'Bilingual metadata & JSON-LD',
          'Interactive service tabs',
          'High-conversion inquiry flow',
        ],
        techStack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        demoHref: '/en/demos/corporate-website',
      },
      {
        id: 'management',
        code: '06',
        slug: 'business-management',
        badge: 'CONCEPT PROJECT',
        filterCategory: 'enterprise',
        title: 'Business Management System',
        category: 'Enterprise Systems',
        description:
          'Unified internal ERP/operations console combining operational workflows, team approvals, automated notifications, and KPI dashboards.',
        imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80',
        highlights: [
          'Multi-module operational panel',
          'Role-based access controls',
          'API & webhook automation',
          'Executive reporting suite',
        ],
        techStack: ['Next.js', 'Node.js', 'PostgreSQL', 'Supabase RLS'],
        demoHref: '/en/demos/business-management',
      },
    ],
  },
  pricing: {
    eyebrow: 'Configurable Solutions',
    title: 'Solutions designed for every stage of your business.',
    subtitle:
      'Transparent, modular engagement tiers configurable from project settings. Final investment and timeline are tailored after evaluating scope.',
    disclaimer:
      'Pricing and timelines are configurable references and are finalized upon technical scope review.',
    timelinePrefix: 'Estimated Timeline:',
    plans: [
      {
        id: 'starter',
        code: 'PLAN 01',
        name: 'Starter Website',
        subtitle: 'For professionals and entrepreneurs.',
        priceKey: 'plan_starter_price',
        defaultPriceLabel: 'Configurable Scope',
        timelineKey: 'plan_starter_timeline',
        defaultTimelineLabel: 'Evaluated by scope',
        features: [
          'Custom responsive landing experience',
          'Clean UI/UX aligned with your brand',
          'Contact form + WhatsApp integration',
          'Technical SEO essentials & SSL readiness',
        ],
        ctaLabel: 'Request a Quote',
        serviceOptionValue: 'Professional Website',
      },
      {
        id: 'business',
        code: 'PLAN 02',
        name: 'Business Website',
        subtitle: 'For companies seeking a strong digital presence.',
        priceKey: 'plan_business_price',
        defaultPriceLabel: 'Configurable Scope',
        timelineKey: 'plan_business_timeline',
        defaultTimelineLabel: 'Evaluated by scope',
        highlighted: true,
        features: [
          'Multi-page corporate web architecture',
          'Bilingual EN / ES & SEO/GEO schema',
          'Lead management & database persistence',
          'Performance optimization & security headers',
        ],
        ctaLabel: 'Request a Quote',
        serviceOptionValue: 'Professional Website',
      },
      {
        id: 'ecommerce',
        code: 'PLAN 03',
        name: 'E-commerce',
        subtitle: 'For businesses ready to sell online.',
        priceKey: 'plan_ecommerce_price',
        defaultPriceLabel: 'Configurable Scope',
        timelineKey: 'plan_ecommerce_timeline',
        defaultTimelineLabel: 'Evaluated by scope',
        features: [
          'Interactive product catalog & search filters',
          'Shopping cart & order management console',
          'Stock synchronization & payment integration',
          'Automated order notifications',
        ],
        ctaLabel: 'Request a Quote',
        serviceOptionValue: 'E-commerce',
      },
      {
        id: 'custom',
        code: 'PLAN 04',
        name: 'Custom Software',
        subtitle: 'For companies needing tailored business systems.',
        priceKey: 'plan_custom_price',
        defaultPriceLabel: 'Request Quote',
        timelineKey: 'plan_custom_timeline',
        defaultTimelineLabel: 'Evaluated by scope',
        features: [
          'Inventory, POS, CRM, ERP or custom portals',
          'PostgreSQL & Supabase RLS architecture',
          'REST API integrations & workflow automation',
          'Dedicated technical roadmap & support',
        ],
        ctaLabel: 'Request Quote',
        serviceOptionValue: 'Custom Software',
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
    eyebrow: 'About MUBY LABS',
    title: 'Technology with purpose. Solutions with impact.',
    description:
      'At Muby Labs, we believe technology should solve real business challenges. We create digital experiences and custom software solutions designed to help companies operate smarter, work faster and grow with confidence.',
    storyTitle: 'Our Story',
    storyText:
      'Muby Labs was founded around a practical conviction: growing businesses should not have to force their operations into rigid generic software when modern engineering can adapt technology directly to their workflow.',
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
    title: 'Clear Answers Before You Start',
    subtitle:
      'Key details about scope, timelines, custom software, international collaboration, and support at MUBY LABS.',
    items: [
      {
        question: 'How much does it cost to develop a website?',
        answer:
          'Investment depends on the functional scope, number of sections, bilingual requirements, and integrations needed. Our Starter, Business, E-commerce, and Custom Software plans serve as modular starting points before preparing a tailored proposal.',
      },
      {
        question: 'How long does a project take?',
        answer:
          'Timelines are defined during the Planning & Strategy stage based on design complexity, integrations, and custom system modules—never promised arbitrarily without reviewing requirements.',
      },
      {
        question: 'Do you develop custom software systems?',
        answer:
          'Yes. We build custom business software including inventory management systems, sales/POS platforms, CRM workspaces, ERP modules, booking portals, and automated reporting dashboards.',
      },
      {
        question: 'Do you work with international clients?',
        answer:
          'Yes. MUBY LABS serves international clients across the United States, Spain, Mexico, Colombia, Chile, Peru, and global markets with full bilingual workflows in English and Spanish.',
      },
      {
        question: 'Can I request custom or specialized features?',
        answer:
          'Yes. Every architecture is modular, allowing you to request custom roles, API connections, database workflows, or industry-specific dashboards.',
      },
      {
        question: 'Do you offer ongoing maintenance?',
        answer:
          'Yes. Our Launch & Support stage covers deployment monitoring, security updates, dependency maintenance, and progressive feature enhancements.',
      },
      {
        question: 'How does the hiring process work?',
        answer:
          'It begins with a Discovery call to understand your business goals, followed by a clear technical proposal defining milestones, architecture, and deliverables before development starts.',
      },
      {
        question: 'How can I request a quote?',
        answer:
          'Complete our quote form below with your contact details, required service, and project description—or reach out directly via WhatsApp when configured.',
      },
    ],
  },
  contact: {
    eyebrow: 'Start Your Project',
    title: "Let's build your next digital solution.",
    subtitle:
      "Tell us about your project. We'll help you turn your idea into a powerful digital solution.",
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
  exploreDesigns: {
    eyebrow: 'Verified Reference Gallery',
    title: 'Explore Designs',
    subtitle:
      'Browse curated real websites across 10 industries to discover layouts, navigation patterns, and visual direction before building your custom website.',
    disclaimer:
      'External links open verified third-party business sites for design inspiration only. Preview visuals use authorized editorial imagery; MUBY LABS builds original custom code and brand assets.',
    allCategories: 'All Categories',
    searchPlaceholder: 'Search reference by name, country or feature...',
    visitSiteLabel: 'Visit Site',
    wantSimilarLabel: 'I Want a Similar Website',
    designFeaturesLabel: 'Design Highlights',
    viewFullGalleryLabel: 'View full gallery',
  },
  configurator: {
    eyebrow: 'Interactive Project Configurator',
    title: 'Build Your Project from a Reference',
    subtitle:
      'Follow these 10 guided steps to define your reference inspiration, visual style, features, colors, languages, and project scope.',
    stepOfLabel: 'Step',
    nextLabel: 'Continue',
    backLabel: 'Back',
    editLabel: 'Edit',
    submitLabel: 'Submit Project Request',
    submittingLabel: 'Validating & Sending...',
    noReferenceOptionTitle: 'Start Without a Reference (100% Custom)',
    noReferenceOptionDesc: 'Define your own visual style and structure from scratch.',
    steps: [
      { title: 'Select Reference', subtitle: 'Pick an inspiration website or start from scratch.' },
      { title: 'Business Details', subtitle: 'Tell us about your company and target market.' },
      { title: 'Visual Style', subtitle: 'Choose the aesthetic direction for your brand.' },
      { title: 'Core Features', subtitle: 'Select the digital modules your business needs.' },
      { title: 'Colors & Languages', subtitle: 'Set your brand palette and target languages.' },
      { title: 'Custom Modifications', subtitle: 'Describe what you want adapted or added.' },
      { title: 'Estimated Budget', subtitle: 'Select an approximate investment range.' },
      { title: 'Contact Details', subtitle: 'Provide your details so we can reach out.' },
      { title: 'Review Summary', subtitle: 'Verify every configured detail before sending.' },
      { title: 'Submit Request', subtitle: 'Send your structured project configuration.' },
    ],
    labels: {
      businessName: 'Business Name',
      businessNamePlaceholder: 'Acme Dental Group',
      industry: 'Industry / Sector',
      country: 'Country',
      countryPlaceholder: 'United States, Spain, Mexico...',
      companyStage: 'Company Stage',
      businessSummary: 'What does your business offer?',
      businessSummaryPlaceholder: 'Briefly describe your products, services, or target customers...',
      visualStyle: 'Visual Style',
      features: 'Selected Features',
      palette: 'Color Palette',
      customPrimaryColor: 'Custom Primary Color',
      languages: 'Website Languages',
      modifications: 'Requested Modifications & Specific Needs',
      modificationsPlaceholder:
        'Describe layout adjustments, sections to add/remove, integrations, or workflow details...',
      budget: 'Approximate Budget',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Sarah Connor',
      email: 'Business Email',
      emailPlaceholder: 'sarah@company.com',
      phone: 'Phone / WhatsApp',
      phonePlaceholder: '+1 555 014 8899',
      contactMethod: 'Preferred Contact Method',
      selectedReference: 'Selected Reference',
    },
    companyStages: ['Startup / New Venture', 'Growing SME', 'Established Enterprise'],
    visualStyles: [
      { id: 'minimalist', title: 'Corporate Minimalist', desc: 'Clean whitespace, sharp typography, executive clarity.' },
      { id: 'tech-dark', title: 'Modern Tech Dark', desc: 'High-contrast dark surfaces with luminous blue accents.' },
      { id: 'editorial', title: 'Premium Editorial', desc: 'Story-driven layout with balanced photography and calm rhythm.' },
      { id: 'commercial', title: 'High-Conversion Commercial', desc: 'Action-focused layout built for leads, bookings, and sales.' },
    ],
    featureOptions: [
      'Service / Product Catalog',
      'Online Appointment Booking',
      'E-commerce & Shopping Cart',
      'Online Payments Integration',
      'Admin Management Dashboard',
      'Inventory / CRM / ERP Module',
      'Bilingual SEO & Blog',
      'REST API & Workflow Automation',
      'WhatsApp Direct Integration',
    ],
    palettes: [
      { id: 'muby-navy', name: 'Navy & Electric Blue', primary: '#101827', accent: '#2563EB', bg: '#F8FAFC' },
      { id: 'emerald-clean', name: 'Clinical Emerald', primary: '#064E3B', accent: '#10B981', bg: '#F8FAFC' },
      { id: 'slate-amber', name: 'Executive Gold', primary: '#0F172A', accent: '#D97706', bg: '#FFFBEB' },
      { id: 'monochrome', name: 'Monochrome Studio', primary: '#111827', accent: '#4F46E5', bg: '#FFFFFF' },
    ],
    languageOptions: ['English Only', 'Spanish Only', 'Bilingual (EN + ES)', 'Other'],
    budgetOptions: [
      'Less than $500',
      '$500 – $1,000',
      '$1,000 – $3,000',
      '$3,000 – $5,000',
      'More than $5,000',
      'Not sure yet',
    ],
    contactMethods: ['Email', 'WhatsApp', 'Video Meeting', 'Phone Call'],
    errors: {
      businessRequired: 'Please enter your business name and country.',
      contactRequired: 'Please enter your full name, email, and phone number.',
      invalidEmail: 'Please enter a valid email address.',
      minModifications: 'Please describe your modifications or goals (at least 15 characters).',
    },
    successTitle: 'Project Configuration Submitted',
    successMessage:
      'Your custom project specification has been validated and sent. Our team will review your reference and requirements shortly.',
    startAnotherLabel: 'Configure Another Project',
  },
};
