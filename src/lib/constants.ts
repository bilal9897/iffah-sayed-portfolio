import { DoorInfo, StoryChapter } from '@/types';

export const SKILLS = [
  'Data Analytics',
  'Cybersecurity',
  'Digital Forensics',
  'Project Coordination',
  'Business Intelligence',
] as const;

export const DOORS: DoorInfo[] = [
  {
    id: 0,
    slug: 'data-analytics',
    route: '/data-analytics/',
    title: 'Data Analytics & BI',
    subtitle: 'SalesInsight Forecasting, Credit Card Analysis & Insights',
    color: '#B85D7D',
    colorDark: '#8E415D',
    details: [
      'SalesInsight — Forecasting BI',
      'Credit Card Financial Analysis',
      'SQL · Python · Excel',
      'Pandas · NumPy · Scikit-learn',
    ],
  },
  {
    id: 1,
    slug: 'cybersecurity',
    route: '/cybersecurity/',
    title: 'Cybersecurity & Forensics',
    subtitle: 'Information Security, Network Defense & Digital Forensics',
    color: '#1E3A5F',
    colorDark: '#162C47',
    details: [
      'Cybersecurity Fundamentals',
      'Network Security Fundamentals',
      'Digital Forensics Concepts',
      'Google Cybersecurity Certs',
    ],
  },
  {
    id: 2,
    slug: 'experience',
    route: '/experience/',
    title: 'Project & Operations',
    subtitle: 'UAE Sales & Project Coordination & Business Operations',
    color: '#27374D',
    colorDark: '#1B2738',
    details: [
      'Skylight Printing · UAE',
      'Analyst International FZE',
      'Zoho & Client Coordination',
    ],
  },
  {
    id: 3,
    slug: 'web-development',
    route: '/web-development/',
    title: 'Web & Digital Platforms',
    subtitle: 'UAE Corporate Advisory Platform & Farm Hub Portal',
    color: '#1D4E89',
    colorDark: '#153A66',
    details: [
      'Analyst UAE — Corporate Portal',
      'Farm Hub — Agri Connectivity',
    ],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    year: '2026',
    when: 'Current · UAE',
    title: 'Sales & Project Coordinator',
    org: 'Skylight Printing & Graphics | United Arab Emirates',
    bullets: [
      'Coordinate with clients, suppliers and internal teams to support ongoing projects.',
      'Prepare quotations, invoices, sales orders and delivery documentation using Zoho.',
      'Monitor project progress, pending requirements, delivery schedules, purchase orders, payments and approvals.',
      'Assist project timelines, operational activities, lead handling and basic digital marketing.',
    ],
    isNow: true,
  },
  {
    year: '2025',
    when: 'Internship · UAE',
    title: 'Data Analyst Intern',
    org: 'Analyst International FZE | United Arab Emirates',
    bullets: [
      'Gained exposure to data analytics and analytical workflows in a corporate advisory environment.',
      'Worked on understanding data processing, interpretation and data-driven reporting.',
      'Explored business intelligence concepts and supported project documentation and analytical presentation.',
    ],
  },
  {
    year: '2025',
    when: 'Academic Degree',
    title: 'Bachelor of Computer Applications (BCA)',
    org: 'Specialisation in Cybersecurity, Digital Forensics & Data Science',
    bullets: [
      'Developed academic foundations in data analytics, information security principles, and digital forensics.',
      'Completed structured projects across forecasting systems (SalesInsight), financial analysis, and agricultural connectivity (Farm Hub).',
    ],
  },
];

export const LOADER_PILLS = [
  { k: 0, c: '#0F172A', t: '#F8FAFC', dir: 1, label: 'Data Analytics' },
  { k: 1, c: '#1E3A5F', t: '#F8FAFC', dir: -1, label: 'Cybersecurity' },
  { k: 2, c: '#27374D', t: '#F8FAFC', dir: 1, label: 'Digital Forensics' },
  { k: 3, c: '#1D4E89', t: '#F8FAFC', dir: -1, label: 'Project Coordination' },
  { k: 4, c: '#334155', t: '#F8FAFC', dir: 1, label: 'Business Intelligence' },
  { k: 5, c: '#DBEAFE', t: '#0F172A', dir: -1, label: 'UAE Operations' },
];

export const CONTACT_EMAIL = 'iffahsayedco@gmail.com';
export const LOCATION_LABEL = 'United Arab Emirates';

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/iffahsayed',
  email: 'mailto:iffahsayedco@gmail.com',
  resume: '/Iffah_Sayed_Resume.pdf',
};

export const SITE_METADATA = {
  title: 'Iffah Sayed — Data Analytics | Cybersecurity | Project Coordination (UAE)',
  description:
    'Portfolio of Iffah Sayed, a BCA graduate specialising in Cybersecurity, Digital Forensics and Data Science with UAE experience in Sales & Project Coordination and Data Analytics.',
  author: 'Iffah Sayed',
  siteUrl: 'https://iffahsayed.com',
  keywords: [
    'Iffah Sayed',
    'Data Analytics UAE',
    'Cybersecurity',
    'Digital Forensics',
    'Project Coordinator UAE',
    'Business Intelligence',
    'SQL',
    'Python',
    'Microsoft Excel',
    'Zoho',
    'SalesInsight',
    'Credit Card Financial Analysis',
    'Farm Hub',
  ],
};
