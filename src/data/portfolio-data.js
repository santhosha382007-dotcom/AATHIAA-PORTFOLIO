export const COMPANY = {
  name: 'AATHIAA VENTURE SOLUTIONS',
  tagline: 'Innovation Beyond Imagination.',
  heroSupport:
    'We build practical digital solutions through software development, intelligent automation, and thoughtful technology.',
  aboutLead:
    'AATHIAA VENTURE SOLUTIONS is a technology-focused team building digital products and practical software solutions. We bring together development, problem-solving, and creative thinking to help turn ideas into useful technology.',
  mission:
    'To design and engineer dependable websites, web applications, embedded IoT prototypes, and practical AI automation systems that help organizations operate with clarity and speed.',
  vision:
    'To turn ambitious ideas into well-architected, accessible technology built through transparent collaboration, sound systems engineering, and purposeful craftsmanship.'
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'team', label: 'Our Team' },
  { id: 'about', label: 'About' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' }
];

export const SERVICES = [
  {
    id: 'website-development',
    code: '01',
    title: 'Website Development',
    summary: 'Responsive landing pages, portfolios, and business websites.',
    deliverables: ['Semantic responsive HTML/CSS/JS', 'Accessible mobile navigation & forms', 'SEO metadata, sitemap & performance tuning'],
    separateNote: 'Domain, hosting, and ongoing maintenance billed separately.'
  },
  {
    id: 'web-applications',
    code: '02',
    title: 'Web Applications',
    summary: 'Custom portals, dashboards, workflow systems, and management platforms.',
    deliverables: ['Role-aware dashboards & portals', 'REST APIs & structured data storage', 'Clean validation and error states'],
    separateNote: 'Cloud compute, database hosting, and third-party API quotas billed separately.'
  },
  {
    id: 'ai-integration',
    code: '03',
    title: 'AI Integration',
    summary: 'Practical AI features and automation where appropriate.',
    deliverables: ['Task-focused LLM or ML workflows', 'Document/query assistance & routing', 'Server-side API key protection'],
    separateNote: 'Model API usage, vector storage, and third-party subscriptions billed at provider rates.'
  },
  {
    id: 'business-automation',
    code: '04',
    title: 'Business Automation',
    summary: 'Tailored digital workflows to reduce repetitive work.',
    deliverables: ['Webhook & CRM enquiry routing', 'Automated notifications & reporting', 'Validation & audit-friendly logs'],
    separateNote: 'Third-party automation platform plans and webhook tools billed separately.'
  },
  {
    id: 'ecommerce',
    code: '05',
    title: 'E-commerce',
    summary: 'Product catalogues, checkout integrations, and order workflows.',
    deliverables: ['Structured product catalogues', 'Checkout & payment gateway wiring', 'Order status & customer enquiry flows'],
    separateNote: 'Payment gateway MDR/transaction fees, domain, hosting, and shipping APIs billed separately.'
  },
  {
    id: 'prototype-development',
    code: '06',
    title: 'Software / Prototype Development',
    summary: 'MVPs and proof-of-concept builds.',
    deliverables: ['Technical architecture & working prototype', 'Hardware/IoT or software PoC validation', 'Clear roadmap for production hardening'],
    separateNote: 'Physical IoT sensors, microcontroller boards, cloud hosting, and retainers billed separately.'
  }
];

export const PROJECTS = [
  {
    id: 'uzhavan-queue',
    name: 'UZHAVAN QUEUE',
    status: 'Concept',
    domain: 'Civic & Agri-Logistics',
    problem:
      'Procurement centers and agricultural collection hubs face unpredictable arrival surges, manual token slips, and prolonged waiting times for farmers.',
    solution:
      'A structured digital queue and slot-scheduling concept that assigns time-window tokens, tracks counter throughput, and communicates estimated wait times.',
    contribution:
      'System architecture blueprint, slot-allocation flow design, responsive UI concept, and operational workflow modeling by the AATHIAA engineering and product team.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'REST API Architecture'],
    availability: 'Concept Blueprint — repository & interactive prototype scoped upon technical kickoff.'
  },
  {
    id: 'notifyshield',
    name: 'NOTIFYSHIELD',
    status: 'Concept',
    domain: 'Digital Safety & Security UX',
    problem:
      'Users frequently tap deceptive links or urgent phishing prompts instantaneously before noticing domain spoofing or suspicious notification patterns.',
    solution:
      'A phishing-memory and delayed-alert concept designed to cross-check repeat suspicious patterns and introduce a protective cooling-off alert before sensitive actions.',
    contribution:
      'Threat-pattern evaluation model, alert timing UX flow, and security-first notification architecture designed by AATHIAA Venture Solutions.',
    technologies: ['TypeScript', 'Web APIs', 'Pattern Matching Logic', 'Node.js'],
    availability: 'Concept Architecture — technical walkthrough available on request.'
  },
  {
    id: 'pharmatrack',
    name: 'PHARMATRACK',
    status: 'Concept',
    domain: 'Healthcare Supply Logistics',
    problem:
      'Multi-stop pharmacy and medical supply dispatches lose time and fuel when delivery sequences are planned manually without stop clustering or priority windows.',
    solution:
      'An AI-assisted route optimization concept that groups nearby drop points, accounts for urgency constraints, and generates dispatch-ready route sequences.',
    contribution:
      'Product strategy, route-scoring workflow design, API contract modeling, and dashboard concept architecture.',
    technologies: ['Python', 'Routing Heuristics', 'REST API', 'Web Dashboard UI'],
    availability: 'Concept Specification — PoC demo scoped to client fleet parameters.'
  },
  {
    id: 'automated-fire-suppression',
    name: 'AUTOMATED FIRE SUPPRESSION SYSTEM',
    status: 'Concept',
    domain: 'IoT & Industrial Safety',
    problem:
      'Localized thermal spikes or smoke events in utility enclosures and storage zones can escalate rapidly before manual inspection or central alarms trigger.',
    solution:
      'An IoT safety concept combining multi-sensor threshold verification with automated relay actuation and instant telemetry alerts to reduce false triggers and response delay.',
    contribution:
      'Embedded sensor-fusion logic, fail-safe relay control architecture, and telemetry dashboard design led by IoT & Systems and Core Architecture.',
    technologies: ['Embedded C/C++', 'Microcontrollers', 'MQTT / Telemetry', 'Thermal & Smoke Sensors'],
    availability: 'Concept Hardware-Software Blueprint — bench prototype available for evaluation scoping.'
  },
  {
    id: 'spoko-academy',
    name: 'SPOKO ACADEMY',
    status: 'Prototype',
    domain: 'Education & Academy Operations',
    problem:
      'Training academies juggle fragmented spreadsheets for student enrollment, batch schedules, attendance tracking, and learner progress updates.',
    solution:
      'A unified academy management platform prototype centralizing batch scheduling, learner rosters, attendance logs, and structured course administration.',
    contribution:
      'End-to-end platform architecture, relational data modeling, planning workflows, and responsive portal interface designed across engineering and product.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Relational Data Modeling'],
    availability: 'Internal Prototype — status pending live launch confirmation; walkthrough available on inquiry.'
  },
  {
    id: 'adaptive-classroom-focus',
    name: 'ADAPTIVE CLASSROOM FOCUS SYSTEM',
    status: 'Concept',
    domain: 'Smart Campus IoT',
    problem:
      'Classroom lighting, ventilation, and ambient noise conditions drift throughout the day, requiring manual adjustments that distract instructors and reduce comfort.',
    solution:
      'An IoT classroom-control concept monitoring environmental comfort metrics and automating lighting/climate presets tailored to occupancy and session modes.',
    contribution:
      'Environmental sensor network architecture, controller state machine, and instructor override UI concept.',
    technologies: ['Embedded Systems', 'IoT Sensors', 'Relay Control', 'Web Control Panel'],
    availability: 'Concept Architecture — pilot hardware blueprint ready for institutional scoping.'
  },
  {
    id: 'oil-safety-intelligence',
    name: 'OIL SAFETY INTELLIGENCE',
    status: 'Concept',
    domain: 'Safety Intelligence & Monitoring',
    problem:
      'Industrial oil handling and storage facilities require continuous monitoring of leak indicators, temperature thresholds, and safety-check compliance across zones.',
    solution:
      'A safety intelligence concept unifying hazard sensor telemetry, anomaly rules, and structured incident readiness logs into an actionable operator view.',
    contribution:
      'Safety telemetry data pipeline concept, threshold alerting design, and operator dashboard layout.',
    technologies: ['Python', 'Telemetry Rules Engine', 'IoT Gateways', 'Dashboard UI'],
    availability: 'Concept Architecture — detailed system spec available during discovery consultation.'
  }
];

export const GROUP_PHOTO = {
  title: 'Five-member group portrait',
  caption: 'AATHIAA VENTURE SOLUTIONS — Santhosh, Maanshi, Vijai Anand, Kavin Kumar, and Pavithra.',
  alt: 'Five-member group portrait of AATHIAA VENTURE SOLUTIONS: Vijai Anand, Maanshi, Santhosh, Pavithra, and Kavin Kumar in tailored black blazers against a dark crimson and gold atmospheric backdrop.',
  webp: '/assets/team/group-team.webp',
  jpg: '/assets/team/group-team.jpg',
  width: 1600,
  height: 820
};

// EXACT ORDER FROM PDF SECTION 8 (Pages 4-5)
export const TEAM_MEMBERS = [
  {
    order: 1,
    id: 'santhosh',
    name: 'Santhosh',
    title: 'Founder and CEO',
    bio: 'Leads company vision, business strategy, and end-to-end technology direction, aligning client goals with scalable, resilient, and high-impact digital solutions.',
    keyFocus: ['Leadership & Vision', 'Business Strategy', 'System Architecture'],
    webp: '/assets/team/santhosh.webp',
    jpg: '/assets/team/santhosh.jpg',
    alt: 'Portrait of Santhosh, Founder and CEO at AATHIAA VENTURE SOLUTIONS',
    width: 800,
    height: 960
  },
  {
    order: 2,
    id: 'maanshi',
    name: 'Maanshi',
    title: 'Managing Director',
    bio: 'Oversees organizational operations, strategic project planning, and cross-team execution to drive milestones and ensure consistent, high-quality delivery.',
    keyFocus: ['Operations Leadership', 'Project Planning', 'Execution & Delivery'],
    webp: '/assets/team/maanshi.webp',
    jpg: '/assets/team/maanshi.jpg',
    alt: 'Portrait of Maanshi, Managing Director at AATHIAA VENTURE SOLUTIONS',
    width: 800,
    height: 960
  },
  {
    order: 3,
    id: 'vijai-anand',
    name: 'Vijai Anand',
    title: 'HR (Human Resource)',
    bio: 'Manages talent acquisition, onboarding, and people operations, fostering a collaborative team culture and aligning human capital with organizational goals.',
    keyFocus: ['Talent Acquisition', 'People Operations', 'Team Culture & Growth'],
    webp: '/assets/team/vijai-anand.webp',
    jpg: '/assets/team/vijai-anand.jpg',
    alt: 'Portrait of Vijai Anand, HR (Human Resource) at AATHIAA VENTURE SOLUTIONS',
    width: 800,
    height: 960
  },
  {
    order: 4,
    id: 'kavin-kumar',
    name: 'Kavin Kumar',
    title: 'Lead Software Architect (Head of Engineering & Cloud)',
    bio: 'Specializes in distributed cloud infrastructure, robust API architectures, and resilient web platforms engineered for scale, speed, and reliability.',
    keyFocus: ['Cloud Architecture', 'Distributed Systems', 'Backend Engineering'],
    webp: '/assets/team/kavin-kumar.webp',
    jpg: '/assets/team/kavin-kumar.jpg',
    alt: 'Portrait of Kavin Kumar, Lead Software Architect (Head of Engineering & Cloud) at AATHIAA VENTURE SOLUTIONS',
    width: 800,
    height: 960
  },
  {
    order: 5,
    id: 'pavithra',
    name: 'Pavithra',
    title: 'Product & AI',
    bio: 'Spearheads product strategy and AI integration, translating complex user needs and emerging intelligent technologies into intuitive, scalable, and high-impact digital products.',
    keyFocus: ['Product Strategy', 'Artificial Intelligence', 'UI/UX & Product Design'],
    webp: '/assets/team/pavithra.webp',
    jpg: '/assets/team/pavithra.jpg',
    alt: 'Portrait of Pavithra, Product & AI at AATHIAA VENTURE SOLUTIONS',
    width: 800,
    height: 960
  }
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand goals, audience, and requirements.'
  },
  {
    step: '02',
    title: 'Plan',
    description: 'Define scope, deliverables, milestones, and estimate.'
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Build, review, test, and share progress.'
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Hand over the solution, documentation, and agreed support.'
  }
];

export const PACKAGES = [
  {
    id: 'launch',
    name: 'Launch',
    badge: 'Starter Presence',
    price: '₹6,999',
    priceNote: 'Reference base price (landing page tier) — confirmed against final scope before kickoff.',
    summary: 'Focused single-page landing site built for fast launch, clear messaging, and verified quote capture.',
    recommended: false,
    details: {
      scope: '1 responsive landing page (up to 5 core sections), contact/quote form, basic on-page SEO meta tags & mobile menu.',
      revisions: '2 structured design/copy revision rounds before final sign-off.',
      content: 'Client supplies brand logo, verified copy, and photography (or approves sourced placeholders).',
      timeline: '5 – 7 business days after content & advance confirmation.',
      domainHosting: 'Excluded — domain registration and hosting billed separately on client-owned accounts.',
      integrations: 'Standard quote email/webhook hook included; paid CRM/analytics connectors quoted separately.',
      maintenance: '14-day post-handover bug-fix support included; monthly care retainers optional.',
      taxes: 'GST / applicable statutory taxes charged extra as invoiced.',
      milestones: '50% project advance on kickoff, 50% on staging approval prior to production handover.',
      exclusions: 'Multi-page CMS, custom backend portals, payment gateways, paid stock/fonts, and ongoing content updates.'
    }
  },
  {
    id: 'elevate',
    name: 'Elevate',
    badge: 'Growth Standard',
    price: '₹17,999',
    priceNote: 'Reference base price (business website tier) — confirmed against final scope before kickoff.',
    summary: 'Complete multi-section business website engineered for credibility, service clarity, and conversion.',
    recommended: true,
    details: {
      scope: 'Up to 5 responsive pages/views (Home, About, Services, Portfolio/Showcase, FAQ & Quote Form), technical SEO setup (sitemap, robots, OG preview) & accessibility audit.',
      revisions: '3 structured revision rounds across design, layout, and staging review.',
      content: 'Client supplies business text, verified contact details, and media; structural copy polishing included.',
      timeline: '10 – 15 business days after content & advance confirmation.',
      domainHosting: 'Excluded — deployed to client-owned hosting/DNS at actual provider cost.',
      integrations: 'Validated quote API endpoint + up to 2 lightweight webhook/form integrations included; third-party SaaS plans separate.',
      maintenance: '30-day post-launch warranty for defects; extended feature/content retainers quoted separately.',
      taxes: 'GST / applicable statutory taxes charged extra as invoiced.',
      milestones: '40% kickoff advance, 40% staging preview approval, 20% final deployment handover.',
      exclusions: 'E-commerce checkout, custom AI pipelines, third-party subscription fees, and paid licensing.'
    }
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'Custom Architecture',
    price: 'Custom Quotation',
    priceNote: 'Scoped individually after technical discovery.',
    summary: 'Tailored web applications, e-commerce systems, AI integrations, IoT prototypes, and business automation.',
    recommended: false,
    details: {
      scope: 'Custom software architecture, portals/dashboards, role-based workflows, AI assistants, payment integrations, or embedded/IoT PoCs.',
      revisions: 'Milestone-based sprint reviews agreed per Statement of Work (SOW).',
      content: 'Joint discovery documentation; client provides domain data, API access, and subject-matter review.',
      timeline: '3 – 8+ weeks depending on modules, integrations, and testing phases.',
      domainHosting: 'Excluded — cloud servers, managed databases, and SSL/CDN provisioned on client accounts.',
      integrations: 'Bespoke REST/webhook, payment gateway, and AI API integrations; third-party API & gateway fees remain client-paid.',
      maintenance: 'Agreed handover documentation + optional SLA support plan defined in SOW.',
      taxes: 'GST / applicable statutory taxes charged extra as invoiced.',
      milestones: 'Typically 40% kickoff, 30% core build milestone, 30% UAT & production deployment.',
      exclusions: 'Hardware procurement, third-party SaaS/API usage charges, payment MDR fees, and out-of-scope change requests.'
    }
  }
];

export const SERVICE_RATES = [
  {
    service: 'Landing Page Development',
    rate: '₹6,999',
    scope: 'Single conversion-focused page, responsive layout, quote form, basic SEO',
    revisions: '2 rounds',
    content: 'Client-provided copy & assets',
    timeline: '5–7 days',
    domainHosting: 'Separate',
    integrations: 'Basic form webhook',
    maintenance: '14-day bug support',
    taxes: 'GST extra as applicable',
    milestones: '50% / 50%',
    exclusions: 'Multi-page routing, CMS, paid licenses'
  },
  {
    service: 'Portfolio Website Development',
    rate: '₹8,999',
    scope: 'Showcase sections, project cards, team/bio layout, responsive gallery, contact form',
    revisions: '2 rounds',
    content: 'Client-provided bio, projects & photos',
    timeline: '7–10 days',
    domainHosting: 'Separate',
    integrations: 'Contact form + social links',
    maintenance: '14-day bug support',
    taxes: 'GST extra as applicable',
    milestones: '50% / 50%',
    exclusions: 'Custom backend admin, paid plugins'
  },
  {
    service: 'AI Integration & Solutions',
    rate: '₹14,999',
    scope: 'Focused AI assistant, workflow summarization, or prompt-backed endpoint with server-side key safety',
    revisions: '2 tuning rounds',
    content: 'Client knowledge docs & sample cases',
    timeline: '7–14 days',
    domainHosting: 'Separate (API usage extra)',
    integrations: 'Model API + secure backend proxy',
    maintenance: '14-day integration support',
    taxes: 'GST extra as applicable',
    milestones: '50% / 50%',
    exclusions: 'LLM token billing, custom model training'
  },
  {
    service: 'Business Website Development',
    rate: '₹17,999',
    scope: 'Up to 5 pages/sections, service & pricing matrices, FAQ accordion, quote endpoint, SEO & sitemap',
    revisions: '3 rounds',
    content: 'Client business assets & verified info',
    timeline: '10–15 days',
    domainHosting: 'Separate',
    integrations: 'Quote API + up to 2 webhooks',
    maintenance: '30-day defect support',
    taxes: 'GST extra as applicable',
    milestones: '40% / 40% / 20%',
    exclusions: 'E-commerce cart, custom portals'
  },
  {
    service: 'E-commerce Website Development',
    rate: '₹29,999',
    scope: 'Product catalogue, cart & checkout integration, order workflow & enquiry notifications',
    revisions: '3 rounds',
    content: 'Client SKU catalogue, pricing & policies',
    timeline: '2–3 weeks',
    domainHosting: 'Separate',
    integrations: 'Payment gateway + order notifications',
    maintenance: '30-day defect support',
    taxes: 'GST extra as applicable',
    milestones: '40% / 30% / 30%',
    exclusions: 'Gateway MDR fees, ERP sync, bulk SKU entry'
  },
  {
    service: 'Custom Web Application Development',
    rate: '₹39,999',
    scope: 'Custom portal/dashboard, role flows, persistent backend API & structured validation',
    revisions: '3 milestone reviews',
    content: 'Joint functional spec & test data',
    timeline: '3–5 weeks',
    domainHosting: 'Separate (cloud/DB extra)',
    integrations: 'Auth, REST API & webhooks',
    maintenance: '30-day handover support',
    taxes: 'GST extra as applicable',
    milestones: '40% / 30% / 30%',
    exclusions: 'Cloud server bills, native mobile apps'
  },
  {
    service: 'Custom Business Automation',
    rate: '₹29,999 onwards',
    scope: 'Bespoke workflow pipelines, IoT/embedded PoCs, CRM sync & multi-system automation',
    revisions: 'Per agreed SOW',
    content: 'Client workflow audit & API credentials',
    timeline: 'Scoped per project',
    domainHosting: 'Separate',
    integrations: 'Custom APIs, webhooks & hardware',
    maintenance: 'Optional monthly SLA',
    taxes: 'GST extra as applicable',
    milestones: 'Defined in SOW',
    exclusions: 'Third-party SaaS plans, hardware units'
  }
];

export const FAQS = [
  {
    id: 'faq-start',
    question: 'What is needed to start a project?',
    answer:
      'To begin, share your project objective, target audience, required features, preferred timeline, and any reference links or brand assets (logo, text, and verified contact details) via our Request a Quote form. We follow up with a Discovery conversation to clarify requirements and confirm an exact written scope before work starts.'
  },
  {
    id: 'faq-cost',
    question: 'How is the cost calculated?',
    answer:
      'Pricing reflects the technical scope, number of views or modules, third-party integrations (such as payment gateways, AI APIs, or CRM webhooks), custom backend complexity, and testing requirements. Reference tiers start from ₹6,999 for a Launch landing page and ₹17,999 for an Elevate business website, while custom web apps and automations are quoted transparently after Discovery.'
  },
  {
    id: 'faq-domain-hosting',
    question: 'Are domain and hosting included?',
    answer:
      'No. Domain registration, SSL/DNS, cloud hosting, database plans, payment gateway transaction fees, and third-party API or SaaS subscriptions are charged separately on client-owned accounts so you retain full administrative ownership and pay only actual provider rates.'
  },
  {
    id: 'faq-updates',
    question: 'Can the project be updated after delivery?',
    answer:
      'Yes. We build clean, modular codebases with handover documentation so future pages, integrations, or features can be added cleanly. Minor defect fixes are covered during the agreed handover window, and post-launch feature updates can be scheduled either on a fixed mini-scope quote or an optional maintenance plan.'
  },
  {
    id: 'faq-timeline',
    question: 'What is the expected timeline?',
    answer:
      'Typical reference timelines are 5–7 business days for a focused Landing Page, 10–15 business days for a Business Website, 2–3 weeks for E-commerce, and 3–5+ weeks for custom Web Applications or prototypes—measured from final scope approval, advance payment, and receipt of required client content.'
  },
  {
    id: 'faq-support',
    question: 'Do you provide maintenance/support?',
    answer:
      'Yes. Every handover includes a defined post-launch defect support period (14 to 30 days depending on tier) along with setup documentation. Ongoing dependency updates, uptime checks, backup monitoring, and iterative improvements are available under a separate, clearly scoped maintenance agreement.'
  },
  {
    id: 'faq-payments',
    question: 'How do payments and milestones work?',
    answer:
      'Projects are billed against clear milestones rather than blind upfront totals: standard builds follow either 50% kickoff / 50% staging approval or 40% kickoff / 40% staging review / 20% final deployment handover. Applicable GST/taxes and third-party pass-through expenses are itemized explicitly on your written quote.'
  }
];
