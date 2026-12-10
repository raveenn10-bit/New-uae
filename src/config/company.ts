export interface SocialLink {
  platform: string;
  url: string;
  verified: boolean;
}

export interface ClientPartner {
  id: string;
  name: string;
  sector: string;
  logoPath: string;
  approved: boolean;
}

export const companyConfig = {
  legalName: 'PETROCON TECHNICAL WORKS LLC',
  shortName: 'PETROCON',
  tagline: 'Engineering Excellence. Powering Industry.',
  industry: 'Oil & Gas, Technical Works and Industrial Manpower Solutions',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.petrocon.ae',

  // Brand Logo Assets (Original uploaded logo preserved in /public/brand/)
  brand: {
    logoLightBg: '/brand/petrocon-logo.png',
    logoDarkBg: '/brand/petrocon-logo-light.png',
    ogImage: '/images/og-image.jpg',
    colors: {
      primaryBlue: '#354B60',
      deepNavy: '#101820',
      industrialBlack: '#101820',
      steelGrey: '#354B60',
      lightGrey: '#F0F5F7',
      pureWhite: '#FFFFFF',
    },
  },

  // Configurable Contact Details
  // Set `verified: true` and provide real details once confirmed by PETROCON.
  // Unverified fields remain hidden on the live frontend.
  contact: {
    address: {
      verified: true,
      line1: 'Office No. 05, M-Floor, Building C-06, Shabiya-12',
      line2: 'Mussafah Commercial, P.O. Box: 133046',
      city: 'Abu Dhabi',
      country: 'AE',
      fullText:
        'Office No. 05, M-Floor, Building C-06, Shabiya-12, Mussafah Commercial, P.O. Box: 133046, Abu Dhabi, U.A.E',
    },
    telephone: {
      verified: true,
      display: '+971 2 679 2576',
      href: 'tel:+97126792576',
    },
    whatsapp: {
      // Only activates Floating WhatsApp button and WhatsApp form dispatch when verified === true
      verified: true,
      numberE164: '971553842555',
      display: '+971 55 384 2555',
      defaultMessage:
        'Hello PETROCON Technical Works LLC, we would like to enquire about your Oil & Gas technical and manpower solutions.',
    },
    email: {
      verified: true,
      general: 'info@petroconuae.com',
      recruitment: 'info@petroconuae.com',
    },
    businessHours: {
      verified: false,
      schedule: '',
    },
    googleMaps: {
      // Same Abu Dhabi office pin as the Pak Arab Manpower Supply site
      verified: true,
      embedUrl: 'https://www.google.com/maps?q=%D8%A8%D9%86%D8%A7%D9%8A%D8%A9%20%D8%A7%D9%84%D8%AF%D9%87%D9%8A%D9%85%D9%8A%20-%2055%20Ar%20Rasi%20St%20-%20Mohamed%20Bin%20Zayed%20City%20-%20ME12%20-%20Abu%20Dhabi&output=embed',
      directionsUrl: 'https://maps.app.goo.gl/kf37HP9V3XnApEXy6',
    },
  },

  // Social Media Links (Only verified links are rendered)
  socialLinks: [] as SocialLink[],

  // Certifications (from company profile)
  certifications: [
    { id: 'iso-9001', name: 'ISO 9001:2015', label: 'Quality Management' },
    { id: 'iso-14001', name: 'ISO 14001:2015', label: 'Environmental Management' },
    { id: 'iso-45001', name: 'ISO 45001:2015', label: 'Occupational Health & Safety' },
    { id: 'adnoc-icv', name: 'ADNOC ICV', label: 'In-Country Value Certified' },
  ],

  // Clients & Partners (client-approved list, Dec 2026)
  clientsSection: {
    enabled: true,
    title: 'Our Clients & Partners',
    subtitle: 'Trusted by industrial operators and engineering contractors.',
    clients: [
      { id: 'mems', name: 'MEMS', sector: 'Engineering & Contracting', logoPath: '/images/clients/mems.webp', approved: true },
      { id: 'platinum-steel', name: 'Platinum Steel Fabrication LLC', sector: 'Fabrication & Engineering', logoPath: '/images/clients/platinum-steel.webp', approved: true },
      { id: 'al-wathba-insurance', name: 'Al Wathba National Insurance Co.', sector: 'Insurance', logoPath: '/images/clients/al-wathba-insurance.webp', approved: true },
      { id: 'fanar-al-khaleej', name: 'Fanar Al Khaleej', sector: 'Contracting', logoPath: '/images/clients/fanar-al-khaleej.webp', approved: true },
      { id: 'mab', name: 'MAB', sector: 'Contracting', logoPath: '/images/clients/mab.webp', approved: true },
      { id: 'burj-al-qudrah', name: 'Burj Al Qudrah Technical Contracting', sector: 'Technical Contracting', logoPath: '/images/clients/burj-al-qudrah.webp', approved: true },
      { id: 'adnoc', name: 'ADNOC', sector: 'Oil & Gas', logoPath: '/images/clients/adnoc.webp', approved: true },
      { id: 'altrad', name: 'ALTRAD', sector: 'Industrial Services', logoPath: '/images/clients/altrad.webp', approved: true },
      { id: 'etisalat', name: 'Etisalat by e&', sector: 'Telecommunications', logoPath: '/images/clients/etisalat.webp', approved: true },
      { id: 'ali-and-sons', name: 'Ali & Sons', sector: 'Oil & Gas / Diversified', logoPath: '/images/clients/ali_and_sons.webp', approved: true },
      { id: 'asgc', name: 'ASGC', sector: 'Construction', logoPath: '/images/clients/asgc.webp', approved: true },
      { id: 'al-jaber', name: 'Al Jaber Group', sector: 'Engineering & Construction', logoPath: '/images/clients/al_jaber.webp', approved: true },
      { id: 'probus', name: 'Probus', sector: 'Engineering & Construction', logoPath: '/images/clients/probus.webp', approved: true },
      { id: 'ogasco', name: 'Ogasco', sector: 'Oil & Gas', logoPath: '/images/clients/ogasco.webp', approved: true },
      { id: 'china-comservice', name: 'China Comservice', sector: 'Infrastructure & Telecom', logoPath: '/images/clients/china_comservice.webp', approved: true },
      { id: 'eppi', name: 'EPPI', sector: 'Industrial Manufacturing', logoPath: '/images/clients/eppi.webp', approved: true },
      { id: 'emirates-steel', name: 'Emirates Steel', sector: 'Steel & Heavy Industry', logoPath: '/images/clients/emirates_steel.webp', approved: true },
      { id: 'micoda', name: 'MICODA', sector: 'Process Systems', logoPath: '/images/clients/micoda.webp', approved: true },
      { id: 'robt-stone', name: 'ROBT STONE', sector: 'EPC & Energy', logoPath: '/images/clients/robt_stone.webp', approved: true },
      { id: 'denholm-yam', name: 'Denholm Yam', sector: 'Contracting & Industrial', logoPath: '/images/clients/denholm_yam.webp', approved: true },
      { id: 'lamprell', name: 'Lamprell', sector: 'Offshore & Marine', logoPath: '/images/clients/lamprell.webp', approved: true },
      { id: 'descon', name: 'Descon', sector: 'Engineering & Construction', logoPath: '/images/clients/descon.webp', approved: true },
      { id: 'npcc', name: 'NPCC', sector: 'Offshore Oil & Gas', logoPath: '/images/clients/npcc.webp', approved: true },
      { id: 'gisco', name: 'GISCO', sector: 'Industrial Services', logoPath: '/images/clients/gisco.webp', approved: true },
      { id: 'al-shoumoukh', name: 'Al Shoumoukh', sector: 'Energy & Trading', logoPath: '/images/clients/al_shoumoukh.webp', approved: true },
      { id: 'nsh', name: 'NSH', sector: 'Industrial Contracting', logoPath: '/images/clients/nsh.webp', approved: true },
      { id: 'tekzone', name: 'Tekzone', sector: 'Industrial Construction', logoPath: '/images/clients/tekzone.webp', approved: true },
      { id: 'archirodon', name: 'Archirodon', sector: 'Marine & Infrastructure', logoPath: '/images/clients/archirodon.webp', approved: true },
      { id: 'tecnicas-reunidas', name: 'Técnicas Reunidas', sector: 'EPC & Energy', logoPath: '/images/clients/tecnicas_reunidas.webp', approved: true },
      { id: 'al-nasr', name: 'Al Nasr', sector: 'Contracting', logoPath: '/images/clients/alnasr.webp', approved: true },
      { id: 'galva-coat', name: 'Galva Coat Industries', sector: 'Industrial Manufacturing', logoPath: '/images/clients/galva_coat.webp', approved: true },
      { id: 'cpp', name: 'China Petroleum Pipeline Engineering Company', sector: 'Pipeline & Energy', logoPath: '/images/clients/cpp.webp', approved: true },
      { id: 'tecnimont', name: 'Tecnimont', sector: 'EPC & Petrochemicals', logoPath: '/images/clients/tecnimont.webp', approved: true },
      { id: 'sinopec', name: 'Sinopec', sector: 'Oil & Gas / Petrochemicals', logoPath: '/images/clients/sinopec.webp', approved: true },
      { id: 'cpecc', name: 'CPECC', sector: 'Oil & Gas EPC', logoPath: '/images/clients/cpecc.webp', approved: true },
      { id: 'nbtc', name: 'NBTC', sector: 'Industrial & Engineering Services', logoPath: '/images/clients/nbtc.webp', approved: true },
      { id: 'oilserv', name: 'Oilserv', sector: 'Oil & Gas Services', logoPath: '/images/clients/oilserv.webp', approved: true },
      { id: 'albaddad', name: 'Al Baddad', sector: 'Engineering & Contracting', logoPath: '/images/clients/albaddad.webp', approved: true },
      { id: 'butec', name: 'Butec', sector: 'EPC & Construction', logoPath: '/images/clients/butec.webp', approved: true },
    ] as ClientPartner[],
  },

  // Corporate Profile Content (Editable — free of unverified claims, dates, or headcounts)
  about: {
    introHeadline: 'Technical Expertise. Industrial Strength.',
    introParagraphs: [
      'PETROCON TECHNICAL WORKS LLC was formed in 2020 in Abu Dhabi to provide Onshore and Offshore Oil & Gas Fields and Facilities Services, Electromechanical Equipment Installation and Maintenance, and Buildings Maintenance.',
      'PETROCON has lived up to its promise and built an impressive record of successfully completed projects across Abu Dhabi, Dubai, Sharjah, Al Ain and Fujairah. The company is professionally managed with established management principles and policies that are continuously refined to meet market dynamics.',
      'We execute mechanical construction projects from start to completion. Our project teams bring together project managers, supervisors, foremen, pipe fabricators, fitters, welders, riggers, millwrights, electricians, mechanics, insulators and painters, backed by a project support group for HR, planning, procurement and material handling.',
    ],
    foundedYear: 2020,
    mission:
      'To harness the synergy of the skills and expertise of our group companies in carrying out turnkey projects, and to achieve customer satisfaction by providing quality products and services in a cost-effective and environmentally friendly manner.',
    vision:
      'To excel as one of the most reliable contracting companies, setting the benchmark for quality, safety and productivity.',
    principles: [
      'Act with honesty & integrity',
      'Constantly focus on safety & quality',
      'Provide professional and technical excellence',
      'Promote a co-operative team environment',
      'Respect for our employees, clients, partners, vendors & subcontractors',
      'Cultivate long-term relationships with our clients',
    ],
    quote: 'Alone, we can do so little; together, we can do so much.',
    qualitySystem: [
      {
        title: 'Quality Management System',
        description:
          'A fully documented Quality Management System commits us to delivering services to internationally accepted standards at every level of the company.',
      },
      {
        title: 'Quality Manual',
        description:
          'Defines our quality policy, system procedures, organisation, the responsibility and authority of key personnel, and the communication channels with each client.',
      },
      {
        title: 'Quality Assurance Procedures',
        description:
          'Documented procedures for every department: business development, proposals, planning, HR, procurement, stores, production, maintenance, sub-contracting and IT.',
      },
      {
        title: 'Site Monitoring & Inspection',
        description:
          'Quality Inspection Plans are prepared before every job. Work is monitored by QA/QC against the plan, recorded on approved formats and handed over as a complete inspection dossier.',
      },
    ],
    coreValues: [
      {
        title: 'Safety',
        description:
          'Constant focus on safety and quality: every task begins with hazard awareness, PPE compliance and protecting people and facilities.',
      },
      {
        title: 'People',
        description:
          'Respect for our employees, clients, partners, vendors and subcontractors in a co-operative team environment.',
      },
      {
        title: 'Performance',
        description:
          'Professional and technical excellence, with the right people matched to every scope and schedule.',
      },
      {
        title: 'Integrity',
        description:
          'We act with honesty and integrity and cultivate long-term relationships with our clients.',
      },
      {
        title: 'Innovation',
        description:
          'Management principles and methods continuously refined to meet changing market and project demands.',
      },
    ],
    corporateApproach: [
      {
        step: '01',
        title: 'Requirement Scoping',
        description:
          'Detailed alignment with client engineering and HR teams on trade qualifications, site conditions, and project timelines.',
      },
      {
        step: '02',
        title: 'Technical Vetting',
        description:
          'Screening and trade-readiness verification to match personnel capabilities with onshore, offshore, or plant environments.',
      },
      {
        step: '03',
        title: 'Coordinated Deployment',
        description:
          'Organized mobilization, site induction alignment, and ongoing workforce administration throughout the project.',
      },
      {
        step: '04',
        title: 'Continuous Oversight',
        description:
          'Active communication with site leadership to maintain quality, attendance, and safety discipline.',
      },
    ],
  },

  whyChoose: [
    {
      id: 'professional-workforce',
      title: 'Professional Workforce',
      description:
        'Disciplined technical tradesmen, engineers, and site personnel selected for industrial readiness and accountability.',
      iconName: 'Users',
    },
    {
      id: 'technical-expertise',
      title: 'Technical Expertise',
      description:
        'Focused capabilities spanning mechanical works, electrical and instrumentation, pipeline fabrication, and plant maintenance.',
      iconName: 'Cpu',
    },
    {
      id: 'safety-focused',
      title: 'Safety-Focused Approach',
      description:
        'Strong emphasis on workplace safety practices, proper PPE usage, and proactive hazard awareness on every site.',
      iconName: 'ShieldCheck',
    },
    {
      id: 'quality-commitment',
      title: 'Quality Commitment',
      description:
        'Consistent execution standards and attention to detail across technical works and workforce deployment.',
      iconName: 'Award',
    },
    {
      id: 'operational-reliability',
      title: 'Operational Reliability',
      description:
        'Dependable support for ongoing operations, shutdowns, and time-sensitive industrial turnarounds.',
      iconName: 'Clock',
    },
    {
      id: 'client-focused',
      title: 'Client-Focused Solutions',
      description:
        'Flexible staffing and technical support models structured around your project schedule and operational goals.',
      iconName: 'Handshake',
    },
  ],

  hse: {
    eyebrow: 'Health, Safety & Environment',
    headline: 'Safety Discipline Built Into Every Operation.',
    description:
      'In Oil & Gas and heavy industrial environments, operational performance is inseparable from workplace safety and environmental care. PETROCON prioritizes responsible site practices, proper protective equipment, and active risk awareness across all workforce and technical activities.',
    pillars: [
      {
        title: 'Workplace Safety',
        description:
          'Promoting safe work procedures, pre-task briefings, and full compliance with client site safety rules and PPE requirements.',
      },
      {
        title: 'Environmental Responsibility',
        description:
          'Encouraging disciplined housekeeping, waste minimization, and environmentally mindful industrial practices.',
      },
      {
        title: 'Professional Working Practices',
        description:
          'Maintaining clear supervision, tool discipline, and accountable conduct across onshore and offshore worksites.',
      },
      {
        title: 'Risk Awareness',
        description:
          'Continuous hazard identification and communication before and during mechanical, electrical, and fabrication tasks.',
      },
      {
        title: 'Quality-Focused Operations',
        description:
          'Structured execution that respects engineering tolerances, inspection checkpoints, and client technical specifications.',
      },
    ],
  },

  developerCredit: {
    label: 'Designed & Developed by Harsh Apex Digital Solutions',
    url: 'https://harshapex.com.lk',
  },
} as const;
