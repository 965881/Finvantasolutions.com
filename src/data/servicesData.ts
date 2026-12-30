export interface ServiceColumn {
  heading: string;
  items: string[];
}

export interface ServiceExample {
  title: string;
  description: string;
}

export interface ServiceArea {
  id: string;
  number: string;
  tier: 'Core Service' | 'Supporting Service';
  shortTitle: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  columns: [ServiceColumn, ServiceColumn];
  examples: ServiceExample[];
  deliverables: string;
  iconKey: 'calculator' | 'chart' | 'code' | 'globe';
}

export interface ContactPerson {
  name: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  initials: string;
}

export const CONTACT_EMAIL = 'contact.finvantasolutions@gmail.com';

export const CONTACTS: ContactPerson[] = [
  {
    name: 'Dhruv Kanbi',
    phoneDisplay: '9594006993',
    phoneHref: 'tel:+919594006993',
    whatsappHref: 'https://wa.me/919594006993',
    initials: 'DK',
  },
  {
    name: 'Omkar Bomble',
    phoneDisplay: '9987347794',
    phoneHref: 'tel:+919987347794',
    whatsappHref: 'https://wa.me/919987347794',
    initials: 'OB',
  },
];

export const WHO_WE_SUPPORT = [
  'CA firms',
  'Accounting practices',
  'Consultants',
  'SMEs',
  'Service businesses',
  'Growing companies',
];

export const SERVICES: ServiceArea[] = [
  {
    id: 'automation',
    number: '01',
    tier: 'Core Service',
    shortTitle: 'Automation',
    title: 'Accounting & Business Process Automation',
    tagline:
      'Automate Excel-based work, reconciliations, data processing and recurring accounting tasks.',
    description:
      'We streamline repetitive accounting and operational tasks so teams can spend less time on manual preparation, copying, checking and follow-ups.',
    highlights: [
      'Excel & VBA Automation',
      'Bank & Ledger Reconciliation',
      'Automated MIS & Reporting',
      'Multi-Entity Consolidation',
    ],
    columns: [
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
        description:
          'A repeatable process that takes source files, organises and checks the data, prepares schedules or summaries, and produces a structured output for review.',
      },
      {
        title: 'Reconciliation Support',
        description:
          'A customised workbook or workflow that compares bank and ledger data, highlights matched and unmatched items, and provides an exception list for staff review.',
      },
    ],
    deliverables:
      'Automated Excel workbooks, VBA macros, reconciliation templates, data-processing workflows and documented handover instructions.',
    iconKey: 'calculator',
  },
  {
    id: 'reporting',
    number: '02',
    tier: 'Core Service',
    shortTitle: 'Reporting & BI',
    title: 'Financial Reporting, MIS & Business Intelligence',
    tagline:
      'Create clear MIS reports, financial analysis and interactive dashboards.',
    description:
      'We turn financial and operational data into structured reports and dashboards that help business owners, managers and their clients understand performance.',
    highlights: [
      'Power BI Dashboards',
      'Custom Financial Reports',
      'Budget vs Actual Analysis',
      'Professional Client Reporting',
    ],
    columns: [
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
        title: 'Automated Monthly MIS',
        description:
          'A standardised reporting process that uses agreed source data and reporting rules to prepare recurring monthly reports with consistent layouts and calculations.',
      },
      {
        title: 'Management Dashboard',
        description:
          'A consolidated view of selected business measures such as revenue, expenses, profitability, budget variances and location-wise performance.',
      },
    ],
    deliverables:
      'Excel and Power BI dashboards, reporting templates, financial analysis, automated report packs and client-ready presentation formats.',
    iconKey: 'chart',
  },
  {
    id: 'software',
    number: '03',
    tier: 'Core Service',
    shortTitle: 'Software & AI',
    title: 'Custom Software & AI-Powered Business Solutions',
    tagline:
      'Build practical portals, internal tools and AI-assisted business applications.',
    description:
      'We design and build practical digital tools around the way a business works. Solutions can be tailored to internal teams, client interactions or specific workflows.',
    highlights: [
      'Client Portals & Internal Tools',
      'Workflow Automation',
      'AI-Powered Business Tools',
      'API Integrations',
    ],
    columns: [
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
        description:
          'A central portal where clients can submit documents, view requests, track task status and access agreed reports or files.',
      },
      {
        title: 'Internal Workflow Application',
        description:
          'A customised tool to assign tasks, record progress, route approvals and provide a clear view of pending work.',
      },
    ],
    deliverables:
      'Custom web applications, client portals, workflow tools, AI-assisted features, integrations, user guides and handover support.',
    iconKey: 'code',
  },
  {
    id: 'websites',
    number: '04',
    tier: 'Supporting Service',
    shortTitle: 'Websites',
    title: 'Website Development & Digital Solutions',
    tagline:
      'Develop, update and maintain professional business websites.',
    description:
      'We help businesses establish and maintain a professional online presence, from new websites to practical updates and ongoing maintenance.',
    highlights: [
      'Business Website Development',
      'Website Updates & Maintenance',
      'Landing Pages & Forms',
      'Modern, Responsive Design',
    ],
    columns: [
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
        description:
          'A fast, responsive company site structured around your service offering, paired with clean enquiry forms and clear calls to action.',
      },
      {
        title: 'Portal-Integrated Web Presence',
        description:
          'Connecting your public website seamlessly to a client login, document submission workflow, or ongoing content updates.',
      },
    ],
    deliverables:
      'Responsive websites, landing pages, integrated enquiry forms, SEO foundations, client portal links and ongoing maintenance support.',
    iconKey: 'globe',
  },
];
