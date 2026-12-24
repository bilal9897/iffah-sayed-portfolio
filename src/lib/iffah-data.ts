export interface CoreInterestGroup {
  id: string;
  title: string;
  eyebrow: string;
  summary: string;
  items: string[];
  route: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  category: string;
  description: string;
  skills: { name: string; focus: string }[];
}

export interface PortfolioProjectDetail {
  id: string;
  slug: string;
  code: string;
  category: string;
  route: string;
  title: string;
  subtitle: string;
  summary: string;
  objective: string;
  highlightsLabel: string;
  highlights: string[];
  analysisOrWorkflow: string[];
  technologies: string[];
  contribution: string;
  outcome: string;
  previewImage: string;
  altText: string;
  previewNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  summary: string;
  responsibilities: string[];
  skillsDemonstrated: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  domain: 'Data Analytics' | 'Cybersecurity' | 'Technical Learning';
}

export const HOME_BIO = {
  name: 'Iffah Sayed',
  roleLine: 'Data Analytics | Cybersecurity | Project Coordination',
  headlineTagline:
    'Turning data into insights, technology into solutions, and ideas into organised execution.',
  paragraphs: [
    'I am a BCA graduate specialising in Cybersecurity, Digital Forensics and Data Science, with an interest in data-driven decision-making, information security and project coordination.',
    'I enjoy working at the intersection of technology, analysis and business operations, combining technical knowledge with structured problem-solving, communication and organisational skills.',
  ],
};

export const ABOUT_ME = [
  'I am an IT graduate with an academic background in Cybersecurity, Digital Forensics and Data Science.',
  'My interests span data analytics, cybersecurity, technical problem-solving and project management. Through academic projects, internship experience and professional responsibilities, I have developed an understanding of analysing information, documenting processes, coordinating tasks and supporting business operations.',
  'I am particularly interested in opportunities where I can combine analytical thinking, technology and project coordination to contribute to business objectives.',
  'I believe in continuous learning, practical problem-solving and developing solutions that create measurable value.',
];

export const CAREER_OBJECTIVE = [
  'To build a career in technology-driven business environments where I can apply my knowledge of data analytics, cybersecurity and project coordination.',
  'I am interested in contributing to data-driven projects, supporting technology operations, improving workflows and collaborating with teams to deliver effective solutions.',
];

export const CORE_INTERESTS: CoreInterestGroup[] = [
  {
    id: 'analytics',
    eyebrow: '01 · Analytics',
    title: 'Data Analytics',
    summary:
      'Transforming structured datasets into clear insights, clean reporting and decision-ready intelligence.',
    items: [
      'Data Analysis and Interpretation',
      'Data Cleaning and Preparation',
      'Business Intelligence Fundamentals',
      'Data Visualisation',
      'Reporting and Documentation',
      'Predictive Analytics Fundamentals',
    ],
    route: '/data-analytics/',
  },
  {
    id: 'cybersecurity',
    eyebrow: '02 · Security',
    title: 'Cybersecurity & Digital Forensics',
    summary:
      'Applying structured information security principles, network protection concepts and forensic discipline.',
    items: [
      'Cybersecurity Fundamentals',
      'Network Security Fundamentals',
      'Digital Forensics',
      'Threat Identification Fundamentals',
      'Security Awareness',
      'Information Security Principles',
    ],
    route: '/cybersecurity/',
  },
  {
    id: 'coordination',
    eyebrow: '03 · Operations',
    title: 'Project Coordination & Management',
    summary:
      'Bridging technical stakeholders, clients and vendors through structured documentation and execution.',
    items: [
      'Project Coordination',
      'Stakeholder Communication',
      'Task Tracking and Follow-ups',
      'Documentation and Reporting',
      'Client and Vendor Coordination',
      'Workflow Organisation',
      'Operational Support',
    ],
    route: '/experience/',
  },
];

export const TECHNICAL_SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'data-analytics',
    title: 'Data & Analytics',
    category: 'Analysis & Visualisation',
    description:
      'Data preparation, querying, statistical exploration and structured business reporting.',
    skills: [
      { name: 'Microsoft Excel', focus: 'Data cleaning, pivot reporting & financial summaries' },
      { name: 'SQL', focus: 'Structured querying, filtering & multi-table analysis' },
      { name: 'Python', focus: 'Data workflows, scripting & analytical foundations' },
      { name: 'Pandas', focus: 'Tabular transformation & missing-value preparation' },
      { name: 'NumPy', focus: 'Numerical arrays & quantitative calculation support' },
      { name: 'Scikit-learn', focus: 'Predictive modeling & evaluation fundamentals' },
      { name: 'Data Visualisation', focus: 'Executive charts, trend views & KPI storytelling' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    category: 'Security & Forensics',
    description:
      'Academic specialisation in Cybersecurity, Digital Forensics and Google security certifications.',
    skills: [
      { name: 'Network Security Fundamentals', focus: 'Protocols, network defense & risk controls' },
      { name: 'Cybersecurity Fundamentals', focus: 'Threats, risk posture & incident basics' },
      { name: 'Digital Forensics Concepts', focus: 'Evidence handling & structured investigation flow' },
      { name: 'Information Security', focus: 'Confidentiality, integrity & operational governance' },
    ],
  },
  {
    id: 'tools-tech',
    title: 'Tools & Technologies',
    category: 'Operations & Platforms',
    description:
      'Business operations software, documentation suites and technical project exposure.',
    skills: [
      { name: 'Zoho', focus: 'Quotations, invoices, sales orders & delivery tracking' },
      { name: 'Microsoft Office', focus: 'Documentation, operational tracking & presentations' },
      { name: 'React', focus: 'Understanding modern frontend project architecture' },
      { name: 'Flask', focus: 'API integration awareness for data applications' },
      { name: 'Git / GitHub', focus: 'Versioned collaboration & project repository workflows' },
    ],
  },
];

export const KEY_STRENGTHS = [
  'Analytical and critical thinking',
  'Problem-solving',
  'Project and task coordination',
  'Communication and stakeholder management',
  'Documentation and reporting',
  'Adaptability and continuous learning',
  'Attention to detail',
  'Organisational and time management skills',
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'skylight-printing',
    role: 'Sales & Project Coordinator',
    organization: 'Skylight Printing & Graphics',
    location: 'United Arab Emirates',
    period: 'UAE Experience',
    summary:
      'Coordinating daily project execution across clients, suppliers and internal teams while managing commercial documentation and schedules in Zoho.',
    responsibilities: [
      'Coordinate with clients, suppliers and internal teams to support ongoing projects.',
      'Prepare quotations, invoices, sales orders and delivery documentation using Zoho.',
      'Monitor project progress, pending requirements and delivery schedules.',
      'Follow up on quotations, purchase orders, payments and approvals.',
      'Assist in coordinating project timelines and operational activities.',
      'Maintain communication between clients, suppliers and management.',
      'Support lead handling and basic digital marketing activities.',
    ],
    skillsDemonstrated: [
      'Project Coordination',
      'Client Communication',
      'Documentation',
      'Vendor Management',
      'Operational Support',
      'Workflow Management',
    ],
  },
  {
    id: 'analyst-international',
    role: 'Data Analyst Intern',
    organization: 'Analyst International FZE',
    location: 'United Arab Emirates',
    period: 'Internship · UAE',
    summary:
      'Supported analytical workflows, business intelligence exploration and documentation within a UAE-based advisory environment.',
    responsibilities: [
      'Gained exposure to data analytics and analytical workflows.',
      'Worked on understanding data processing and interpretation.',
      'Explored data-driven reporting and business intelligence concepts.',
      'Supported project documentation and analytical presentation.',
    ],
    skillsDemonstrated: [
      'Data Processing Awareness',
      'Analytical Workflows',
      'BI Concepts',
      'Technical Documentation',
      'Presentation Support',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    domain: 'Data Analytics',
  },
  {
    title: 'Google Cybersecurity Foundations',
    issuer: 'Google',
    domain: 'Cybersecurity',
  },
  {
    title: 'IBM – Introduction to Data Analytics',
    issuer: 'IBM',
    domain: 'Data Analytics',
  },
  {
    title: 'University of Illinois – Predictive Analytics',
    issuer: 'University of Illinois',
    domain: 'Data Analytics',
  },
  {
    title: 'Google – Connect and Protect: Networks and Network Security',
    issuer: 'Google',
    domain: 'Cybersecurity',
  },
  {
    title: 'Additional Learning in Python, SQL, Java & Machine Learning',
    issuer: 'Continuous Technical Learning',
    domain: 'Technical Learning',
  },
];

export const FEATURED_PROJECTS: PortfolioProjectDetail[] = [
  {
    id: 'salesinsight',
    slug: 'salesinsight',
    code: 'PROJECT 01',
    category: 'Data Analytics & Forecasting BI',
    route: '/data-analytics/salesinsight/',
    title: 'SalesInsight',
    subtitle: 'AI-Powered Sales Forecasting & Business Intelligence System',
    summary:
      'An analytical project focused on transforming historical sales data into meaningful insights and supporting data-driven business decisions through forecasting and visualisation.',
    objective:
      'Transform raw historical sales records into structured trend analysis, seasonal patterns and predictive forecasts accessible through clear visual dashboards.',
    highlightsLabel: 'Key Features',
    highlights: [
      'Sales data processing and analysis',
      'Data cleaning and preparation',
      'Predictive sales forecasting',
      'Trend and seasonal pattern analysis',
      'Interactive dashboards and data visualisation',
      'Performance evaluation using analytical metrics',
    ],
    analysisOrWorkflow: [
      'Structured ingestion and preparation of historical sales series using Pandas and NumPy.',
      'Exploratory trend analysis and seasonal pattern identification across time periods.',
      'Forecast modelling awareness using Scikit-learn and XGBoost served alongside React & Recharts views via Flask.',
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Flask', 'React', 'Recharts'],
    contribution:
      'Project documentation, analytical understanding, presentation and technical documentation support.',
    outcome:
      'Delivered clear technical documentation, structured analytical walkthroughs and stakeholder-ready presentation materials connecting predictive outputs to business decision support.',
    previewImage: '/images/projects/salesinsight-dashboard.webp',
    altText:
      'SalesInsight Business Intelligence dashboard architecture showing ETL preparation, seasonal forecasting trajectory and analytical pipeline',
    previewNote: 'Visual architecture preview · Analytical workflow & forecasting model structure',
  },
  {
    id: 'farm-hub',
    slug: 'farm-hub',
    code: 'PROJECT 02',
    category: 'Digital Connectivity Platform',
    route: '/web-development/farm-hub/',
    title: 'Farm Hub',
    subtitle: 'Agricultural Services & Digital Connectivity Platform',
    summary:
      'An academic technology project focused on developing a digital platform related to agricultural services and connectivity.',
    objective:
      'Provide a structured digital platform connecting agricultural stakeholders, service information and coordination workflows in an accessible portal.',
    highlightsLabel: 'Key Functionalities',
    highlights: [
      'Centralised access to agricultural service information and resource categories',
      'Structured digital listings connecting growers with equipment and service providers',
      'Workflow organisation designed for clear request routing and status visibility',
      'Academic system documentation covering user flows and platform requirements',
    ],
    analysisOrWorkflow: [
      'Mapped core agricultural service discovery and stakeholder connectivity requirements.',
      'Structured modular portal views covering service categories, resource navigation and coordination touchpoints.',
      'Documented system architecture, functional modules and presentation materials for academic evaluation.',
    ],
    technologies: ['Web Platform Concepts', 'UI Structure', 'Flask / Python Concepts', 'System Documentation'],
    contribution:
      'Requirement framing, workflow documentation, functional structure support and academic project presentation.',
    outcome:
      'Completed academic evaluation demonstrating how organised digital workflows can streamline agricultural service connectivity.',
    previewImage: '/images/projects/farm-hub-platform.webp',
    altText:
      'Farm Hub academic platform structure showing farmer portal, service directory, connectivity workflow and resource tracking',
    previewNote: 'Platform workflow visual · Academic architecture & functional overview',
  },
  {
    id: 'credit-card-analysis',
    slug: 'credit-card-analysis',
    code: 'PROJECT 03',
    category: 'Financial Data Analytics',
    route: '/data-analytics/credit-card-analysis/',
    title: 'Credit Card Financial Analysis',
    subtitle: 'Financial Dataset Interpretation, Spend Breakdown & Reporting',
    summary:
      'A data-focused project involving financial information and analytical interpretation to uncover transaction behaviour, category spend patterns and reporting insights.',
    objective:
      'Examine structured credit card and customer datasets to surface actionable spend trends, billing utilisation behaviour and clean executive summaries.',
    highlightsLabel: 'Analysis Performed',
    highlights: [
      'Dataset inspection, data cleaning and consistency validation across customer and transaction records',
      'Segmentation across spend categories, card tiers and monthly billing cycles',
      'Trend exploration highlighting recurring expenditure drivers and utilisation ratios',
      'Clear chart-driven reporting and analytical interpretation notes',
    ],
    analysisOrWorkflow: [
      'Dataset Overview: Structured financial records covering transaction amounts, spend categories and cardholder attributes.',
      'Analysis Performed: SQL querying and Microsoft Excel aggregation to compare category contribution and seasonal peaks.',
      'Key Findings & Outputs: Visual breakdown of category spend concentration paired with clear management reporting takeaways.',
    ],
    technologies: ['SQL', 'Microsoft Excel', 'Data Visualisation', 'Python / Pandas Concepts', 'Reporting'],
    contribution:
      'End-to-end dataset interpretation, structured analytical breakdowns, chart preparation and financial summary documentation.',
    outcome:
      'Translated multi-column financial transaction logs into scannable spend visualisations and concise executive findings.',
    previewImage: '/images/projects/credit-card-analysis.webp',
    altText:
      'Credit Card Financial Analysis breakdown showing category spend share bars and structured SQL and Excel workflow',
    previewNote: 'Analytical framework visual · Spend distribution & reporting structure',
  },
  {
    id: 'analyst-uae',
    slug: 'analyst-uae',
    code: 'UAE PLATFORM',
    category: 'UAE Corporate Exposure',
    route: '/web-development/analyst-uae/',
    title: 'Analyst UAE',
    subtitle: 'Analyst International FZE | Corporate Web & Analytical Environment',
    summary:
      'UAE corporate platform associated with Analyst International FZE — where I completed my Data Analyst Internship, supporting analytical workflows, data interpretation and business intelligence reporting.',
    objective:
      'Connect executive financial advisory and analytical intelligence services with UAE corporate clients through a credible digital presence and structured analytical reporting.',
    highlightsLabel: 'UAE Engagement & Platform Scope',
    highlights: [
      'Data Analyst Internship experience within the UAE corporate advisory environment at Analyst International FZE',
      'Exposure to data processing workflows, business intelligence reporting and analytical interpretation',
      'Corporate web platform tailored for UAE financial consulting and enterprise intelligence visibility',
      'Support with project documentation and structured analytical presentation',
    ],
    analysisOrWorkflow: [
      'Digital Presence: Responsive corporate platform (analystuae.com) communicating financial advisory and analytical services across the UAE.',
      'Internship Exposure: Hands-on familiarity with data analytics workflows, BI reporting concepts and documentation standards inside the organisation.',
    ],
    technologies: ['Data Analytics', 'BI Concepts', 'Reporting & Documentation', 'Corporate Web (UAE)'],
    contribution:
      'Supported analytical documentation, data processing understanding and BI reporting workflows during my Data Analyst Internship at Analyst International FZE (UAE).',
    outcome:
      'Strengthened practical readiness across UAE business reporting expectations, analytical documentation and client-facing advisory structure.',
    previewImage: '/images/web-development/analyst-uae/preview.webp',
    altText:
      'Analyst UAE corporate financial advisory website homepage serving clients across the United Arab Emirates',
    previewNote: 'Live UAE corporate platform preview (analystuae.com)',
  },
];
