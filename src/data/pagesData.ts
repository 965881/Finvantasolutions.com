export interface PageFaq {
  question: string;
  answer: string;
}

export interface PageExample {
  title: string;
  scenario: string;
  outcome: string;
}

export interface CapabilityGroup {
  heading: string;
  items: string[];
}

export interface ServicePageData {
  slug: string;
  url: string;
  navLabel: string;
  seoTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  intro: string;
  overview: string;
  capabilities: [CapabilityGroup, CapabilityGroup];
  examples: PageExample[];
  deliverables: string;
  faqs: PageFaq[];
  relatedSlugs: string[];
}

export const SITE_URL = 'https://www.finvantasolutions.com';

export const SERVICE_PAGES: Record<string, ServicePageData> = {
  'accounting-automation': {
    slug: 'accounting-automation',
    url: '/services/accounting-automation/',
    navLabel: 'Accounting Automation',
    seoTitle: 'Accounting Automation Services | finvantasolutions.com',
    metaDescription:
      'Automate Excel, VBA macros, bank and ledger reconciliation, Trial Balance, P&L, and multi-entity consolidation for CA firms and accounting practices.',
    kicker: 'Core Service · Accounting Automation',
    h1: 'Accounting Automation for CA Firms & Practices',
    intro:
      'Eliminate manual data entry, repetitive checks, and spreadsheet bottlenecks across recurring monthly accounting work.',
    overview:
      'We build repeatable, rule-based accounting workflows around your existing chart of accounts, source files, and review format—so your team spends less time copying numbers and more time reviewing insights and advising clients.',
    capabilities: [
      {
        heading: 'Accounting Workflows',
        items: [
          'Ledger reconciliation and exception reporting',
          'Trial Balance (TB) processing and analysis',
          'General Ledger (GL) data review and reporting',
          'Profit & Loss (P&L) preparation and automation',
          'Balance Sheet reporting and schedules',
          'Budget vs Actual analysis',
          'Multi-entity data consolidation',
        ],
      },
      {
        heading: 'Excel & Task Automation',
        items: [
          'Excel automation using formulas and VBA macros',
          'Custom Excel templates and business tools',
          'Automated data entry, cleaning and formatting',
          'Combining and consolidating multiple files',
          'PDF-to-Excel data extraction and structuring',
          'Invoice and transaction data processing',
          'Automated email and report distribution',
          'AI-assisted accounting workflows',
        ],
      },
    ],
    examples: [
      {
        title: 'Monthly Accounting Workflow',
        scenario:
          'Typical engagement for practices processing recurring source exports across multiple client entities every month.',
        outcome:
          'A repeatable workbook or workflow takes source files, organises and validates data, prepares schedules or summaries, and outputs a structured review pack.',
      },
      {
        title: 'Bank & Ledger Reconciliation Support',
        scenario:
          'Typical engagement where staff spend hours matching bank statements against ledger extracts line by line.',
        outcome:
          'A customised reconciliation workflow compares bank and ledger entries, separates matched and unmatched items, and outputs a clear exception list for staff review.',
      },
    ],
    deliverables:
      'Automated Excel workbooks, VBA macros, reconciliation templates, data-processing workflows, and documented handover instructions.',
    faqs: [
      {
        question: 'What accounting tasks can be automated?',
        answer:
          'Common tasks include bank and ledger reconciliations, Trial Balance and General Ledger reviews, P&L and Balance Sheet schedule preparation, PDF-to-Excel data extraction, multi-file consolidation, and recurring report formatting.',
      },
      {
        question: 'Can you work with our existing Excel templates and exports?',
        answer:
          'Yes. Solutions are built around your current source files, naming conventions, reconciliation rules, and final presentation format so your team can adopt them smoothly.',
      },
      {
        question: 'Is accounting automation delivered as a one-time project?',
        answer:
          'Yes—automation workbooks and workflows can be delivered as a one-time scoped project with handover documentation, or maintained with ongoing support as your needs grow.',
      },
    ],
    relatedSlugs: [
      'business-process-automation',
      'financial-reporting-mis',
      'ai-powered-business-solutions',
    ],
  },
  'financial-reporting-mis': {
    slug: 'financial-reporting-mis',
    url: '/services/financial-reporting-mis/',
    navLabel: 'Financial Reporting & MIS',
    seoTitle: 'Financial Reporting & MIS Dashboards | finvantasolutions.com',
    metaDescription:
      'Structured monthly MIS reports, Power BI and Excel dashboards, cash flow summaries, and Budget vs Actual analysis for accounting firms and SMEs.',
    kicker: 'Core Service · Financial Reporting & BI',
    h1: 'Financial Reporting, MIS & Business Intelligence',
    intro:
      'Turn financial and operational spreadsheets into clear, decision-ready MIS reports and interactive dashboards.',
    overview:
      'We standardise recurring reporting across entities and locations so business owners, managers, and clients always see consistent numbers, variance commentary, and KPI trends without rebuilding decks every month.',
    capabilities: [
      {
        heading: 'Financial & Management Reports',
        items: [
          'Monthly Management Information System (MIS) reports',
          'Profit & Loss and Balance Sheet reports',
          'Cash flow reporting and summaries',
          'Budget vs Actual reports',
          'Revenue, expense and cost analysis',
          'Financial performance and KPI reporting',
          'Year-over-Year (YoY) comparisons',
          'Month-over-Month (MoM) comparisons',
        ],
      },
      {
        heading: 'Dashboards & Client Reporting',
        items: [
          'Power BI dashboard development',
          'Excel dashboard development',
          'Interactive charts, filters and KPI cards',
          'Multi-location and multi-entity reporting',
          'Automated client reporting packs',
          'Professional PDF and Excel report generation',
          'Customised financial reports for clients',
          'Management summaries and variance analysis',
        ],
      },
    ],
    examples: [
      {
        title: 'Automated Monthly MIS Pack',
        scenario:
          'Typical engagement for growing businesses or advisory practices preparing recurring monthly packs with repeated manual formatting.',
        outcome:
          'A standardised reporting workflow applies agreed data mappings and calculation rules to produce consistent monthly MIS layouts ready for review.',
      },
      {
        title: 'Management Performance Dashboard',
        scenario:
          'Typical engagement where owners want a single view across revenue, expenses, profitability, and branches.',
        outcome:
          'An interactive Excel or Power BI dashboard bringing together revenue, cost breakdowns, budget variances, and location-wise performance with filters.',
      },
    ],
    deliverables:
      'Excel and Power BI dashboards, reporting templates, financial analysis, automated report packs, and client-ready presentation formats.',
    faqs: [
      {
        question: 'Should we choose Excel dashboards or Power BI?',
        answer:
          'Excel dashboards are ideal when teams prefer self-contained spreadsheet files they already edit and share. Power BI is well suited for interactive multi-entity dashboards, drill-down filters, and automated refreshes.',
      },
      {
        question: 'Can you automate multi-entity and multi-location MIS reporting?',
        answer:
          'Yes. We consolidate source files from multiple branches or entities using agreed mapping rules to generate both consolidated and individual views.',
      },
      {
        question: 'Do you include variance and trend comparisons?',
        answer:
          'Yes. Reports commonly include Budget vs Actual variances alongside Month-over-Month (MoM) and Year-over-Year (YoY) comparisons.',
      },
    ],
    relatedSlugs: [
      'accounting-automation',
      'business-process-automation',
      'ai-powered-business-solutions',
    ],
  },
  'business-process-automation': {
    slug: 'business-process-automation',
    url: '/services/business-process-automation/',
    navLabel: 'Business Process Automation',
    seoTitle: 'Business Process Automation | finvantasolutions.com',
    metaDescription:
      'Eliminate repetitive manual work with business process automation, intelligent workflows, API integration, and document processing for growing businesses.',
    kicker: 'Core Service · Business Process Automation',
    h1: 'Automate Your Business. Focus on What Matters.',
    intro:
      'We help businesses eliminate repetitive manual work through AI-powered automation, intelligent workflows and business process integration.',
    overview:
      'Every team handles recurring handoffs—collecting files, cleaning spreadsheets, tracking approvals, sending reports, and updating records. We map where manual effort slows you down and build practical automation tailored to the way your business actually operates.',
    capabilities: [
      {
        heading: 'Workflow & Document Automation',
        items: [
          'End-to-end repetitive workflow automation',
          'Automated data entry, cleaning and formatting',
          'Combining and consolidating multiple business files',
          'PDF-to-Excel data extraction and structuring',
          'Invoice and transaction data processing',
          'Automated email and report distribution',
          'Task routing and approval management workflows',
        ],
      },
      {
        heading: 'Process & System Integration',
        items: [
          'API integrations between business tools',
          'Database setup and workflow integration',
          'Client request and document tracking workflows',
          'AI-assisted process automation utilities',
          'Automated recurring reporting pipelines',
          'Custom calculators and operational utilities',
          'Standardised handover documentation and guides',
        ],
      },
    ],
    examples: [
      {
        title: 'Internal Workflow & Approval Tool',
        scenario:
          'Typical engagement for teams coordinating recurring assignments, reviews, and approvals across email and chat.',
        outcome:
          'A customised workflow system to assign tasks, track progress, route approvals, and show a clear view of pending items.',
      },
      {
        title: 'Automated Reporting & Distribution Pipeline',
        scenario:
          'Typical engagement where multiple source files must be cleaned, consolidated, formatted, and emailed on schedule.',
        outcome:
          'A structured process that ingests inputs, runs checks, builds standardised outputs, and prepares consistent summaries for distribution.',
      },
    ],
    deliverables:
      'Process automation workflows, integrated data pipelines, custom templates, automation scripts, user guides, and handover support.',
    faqs: [
      {
        question: 'How do we identify which process to automate first?',
        answer:
          'Start with recurring weekly or monthly tasks that involve heavy copying, cleaning, matching, or follow-ups across multiple files. During scoping, we review your current workflow and recommend practical quick wins.',
      },
      {
        question: 'Do we need to replace all our existing software?',
        answer:
          'No. Wherever practical, we integrate with or build around the spreadsheets, accounting exports, databases, and business tools your team already uses.',
      },
      {
        question: 'Can business process automation be expanded in phases?',
        answer:
          'Yes. Most businesses begin with one high-effort workflow as a scoped project and add further automations, integrations, or dashboards once the first workflow is running smoothly.',
      },
    ],
    relatedSlugs: [
      'accounting-automation',
      'ai-powered-business-solutions',
      'financial-reporting-mis',
    ],
  },
  'ai-powered-business-solutions': {
    slug: 'ai-powered-business-solutions',
    url: '/services/ai-powered-business-solutions/',
    navLabel: 'AI-Powered Solutions',
    seoTitle: 'AI-Powered Business Solutions | finvantasolutions.com',
    metaDescription:
      'Custom software, client portals, internal workflow apps, API integrations, and AI-assisted business tools tailored around how your organisation works.',
    kicker: 'Core Service · Custom Software & AI',
    h1: 'Custom Software & AI-Powered Business Solutions',
    intro:
      'Practical client portals, internal business applications, and AI-assisted workflows designed around your exact operations.',
    overview:
      'When spreadsheets or off-the-shelf tools reach their limit, we build focused web applications, document portals, API integrations, and AI-assisted tools tailored specifically for internal teams and client interactions.',
    capabilities: [
      {
        heading: 'Custom Applications & Portals',
        items: [
          'Custom business software and web applications',
          'Client portals and client dashboards',
          'Document upload and management portals',
          'Client task and request tracking systems',
          'Workflow and approval management tools',
          'Internal business applications',
          'Custom CRM-style applications',
          'Employee, attendance and leave tools',
        ],
      },
      {
        heading: 'AI, Data & Integrations',
        items: [
          'AI chatbots for business enquiries',
          'AI-assisted financial analysis tools',
          'Automated reporting applications',
          'Custom business calculators',
          'API integrations between business tools',
          'Database setup and workflow integration',
          'Business process automation using AI',
          'Custom dashboards and data utilities',
        ],
      },
    ],
    examples: [
      {
        title: 'Client Document Portal',
        scenario:
          'Typical engagement for practices or service firms tired of collecting client documents across scattered emails and chats.',
        outcome:
          'A central portal where clients submit documents, view open requests, track task status, and access agreed reports or files.',
      },
      {
        title: 'Internal Task & Approval Application',
        scenario:
          'Typical engagement for growing teams needing clear visibility into assigned work and review stages.',
        outcome:
          'A tailored internal application to assign tasks, record progress, route approvals, and review pending work in one place.',
      },
    ],
    deliverables:
      'Custom web applications, client portals, workflow tools, AI-assisted features, API integrations, user guides, and handover support.',
    faqs: [
      {
        question: 'What kind of AI-powered tools do you build?',
        answer:
          'We focus on practical business uses—such as AI-assisted financial analysis utilities, enquiry assistants, document structuring workflows, and AI-supported process automation integrated with your business data.',
      },
      {
        question: 'Can you connect custom apps to our existing tools via API?',
        answer:
          'Yes. Where supported by your software stack, we build API integrations and database workflows so information moves smoothly between systems without manual re-entry.',
      },
      {
        question: 'Do you provide user guides and support after launch?',
        answer:
          'Yes. Every build includes handover guidance and documentation, with optional ongoing maintenance and feature enhancements.',
      },
    ],
    relatedSlugs: [
      'business-process-automation',
      'website-development',
      'financial-reporting-mis',
    ],
  },
  'website-development': {
    slug: 'website-development',
    url: '/services/website-development/',
    navLabel: 'Website Development',
    seoTitle: 'Website Development & Maintenance | finvantasolutions.com',
    metaDescription:
      'Professional business websites, landing pages, enquiry forms, client portal integration, updates, performance improvements, and SEO foundations.',
    kicker: 'Supporting Service · Website Solutions',
    h1: 'Website Development & Digital Solutions',
    intro:
      'Establish and maintain a clean, fast, responsive online presence tailored to your services and client workflows.',
    overview:
      'From new company websites and focused landing pages to routine content updates, portal integration, and foundational technical SEO, we help businesses keep their public web presence clear and reliable.',
    capabilities: [
      {
        heading: 'Website Development',
        items: [
          'Business website development',
          'Professional portfolio and company websites',
          'Website redesign and revamp',
          'Landing page development',
          'Contact and enquiry forms',
          'Blog and resource section development',
        ],
      },
      {
        heading: 'Updates & Maintenance',
        items: [
          'Existing website content updates',
          'New pages and section additions',
          'Client login and portal integration',
          'Website maintenance and routine changes',
          'Basic search engine optimisation (SEO)',
          'Website performance and usability improvements',
        ],
      },
    ],
    examples: [
      {
        title: 'Business Website & Lead Forms',
        scenario:
          'Typical engagement for firms establishing a clear service-focused web presence that works smoothly on mobile and desktop.',
        outcome:
          'A responsive business website structured around your offerings, paired with clean enquiry forms and foundational SEO metadata.',
      },
      {
        title: 'Portal-Integrated Web Presence',
        scenario:
          'Typical engagement linking a public company website directly with an internal or client-facing workflow tool.',
        outcome:
          'Seamless navigation connecting your public site to client login, document upload portals, or ongoing updates.',
      },
    ],
    deliverables:
      'Responsive websites, landing pages, integrated enquiry forms, SEO foundations, client portal links, and ongoing maintenance support.',
    faqs: [
      {
        question: 'Can you update or revamp an existing website?',
        answer:
          'Yes. We handle both new business websites and practical updates—new pages, content revisions, redesigns, usability fixes, and performance improvements.',
      },
      {
        question: 'Do your websites include mobile responsiveness and basic SEO?',
        answer:
          'Yes. Every website is designed for mobile and desktop viewports and configured with clean titles, meta descriptions, headings, canonical tags, sitemaps, and robots.txt foundations.',
      },
      {
        question: 'Can you integrate a client login or document portal?',
        answer:
          'Yes. We can connect your business website with custom client portals and enquiry workflows built around your team’s process.',
      },
    ],
    relatedSlugs: [
      'ai-powered-business-solutions',
      'business-process-automation',
      'accounting-automation',
    ],
  },
};

export const ALL_SERVICE_PAGE_LIST = [
  SERVICE_PAGES['accounting-automation'],
  SERVICE_PAGES['financial-reporting-mis'],
  SERVICE_PAGES['business-process-automation'],
  SERVICE_PAGES['ai-powered-business-solutions'],
  SERVICE_PAGES['website-development'],
];

export const HOW_WE_WORK = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Discuss the requirement, current process and desired outcome.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'Agree the scope, deliverables, timeline and inputs.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Develop and configure the solution around the agreed requirements.',
  },
  {
    number: '04',
    title: 'Test & Hand Over',
    description:
      'Review the output, make agreed refinements and provide handover guidance.',
  },
];

export const ABOUT_FAQS: PageFaq[] = [
  {
    question: 'Who does finvantasolutions.com support?',
    answer:
      'We support CA firms, accounting practices, consultants, SMEs, service businesses, and growing companies seeking practical automation, reporting, custom software, and website solutions.',
  },
  {
    question: 'How are engagements structured?',
    answer:
      'Every business has a different process. We scope each assignment based on required features, data sources, integrations, complexity, and support needs—delivered either as a one-time project or ongoing maintenance and improvement.',
  },
  {
    question: 'Do you provide handover documentation after delivery?',
    answer:
      'Yes. Deliverables are accompanied by practical handover guidance and documentation so staff can operate automated workbooks, dashboards, or applications confidently.',
  },
];

export const CONTACT_FAQS: PageFaq[] = [
  {
    question: 'What details help when reaching out?',
    answer:
      'Sharing the service area you are interested in, a brief description of the manual task or reporting need, and your preferred timeline helps us scope an initial discussion efficiently.',
  },
  {
    question: 'Can we start with a small single workflow or report?',
    answer:
      'Yes. Many engagements begin with one clearly defined reconciliation, MIS report, or automation task before expanding to additional workflows or portals.',
  },
  {
    question: 'How can we contact the team directly?',
    answer:
      'You can call Dhruv Kanbi (9594006993) or Omkar Bomble (9987347794), or email contact.finvantasolutions@gmail.com.',
  },
];
