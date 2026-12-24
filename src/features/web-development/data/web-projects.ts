import { WebProject } from '../types/web-project';

export const WEB_PROJECTS: WebProject[] = [
  {
    id: 'analyst-uae',
    slug: 'analyst-uae',
    kind: 'UAE Corporate Platform & Internship Environment',
    title: 'Analyst UAE — Analyst International FZE',
    subtitle: 'UAE Financial Advisory Presence & Analytical Workflow Exposure',
    description:
      'UAE-based corporate consulting and intelligence platform associated with Analyst International FZE (UAE), where I completed my Data Analyst Internship supporting data interpretation, BI concepts and project documentation.',
    overview:
      'Analyst UAE (Analyst International FZE) provides corporate advisory, feasibility and analytical intelligence services in the United Arab Emirates. During my Data Analyst Internship at Analyst International FZE | UAE, I gained exposure to structured analytical workflows, data processing, reporting concepts and project documentation within this business environment.',
    problemStatement:
      'Advisory engagements require clear executive communication alongside disciplined data processing, reporting workflows and technical documentation that stakeholders can act on reliably.',
    solution:
      'Paired a credible corporate web presence in the UAE with organised analytical workflows, clean documentation support and structured business intelligence exploration.',
    tags: ['UAE Corporate', 'Data Analytics', 'BI Concepts', 'Documentation', 'Reporting'],
    liveUrl: 'https://analystuae.com/',
    previewImage: '/images/web-development/analyst-uae/preview.webp',
    altText:
      'Analyst UAE corporate financial advisory website homepage serving business clients in the United Arab Emirates',
    width: 1100,
    height: 2420,
    keyFeatures: [
      'Corporate web presence built for UAE executive and advisory audiences',
      'Practical internship exposure to analytical workflows inside a UAE FZE organisation',
      'Structured understanding of data processing, interpretation and BI reporting concepts',
      'Consistent documentation and analytical presentation support across deliverables',
    ],
    systemArchitecture: [
      {
        layer: 'Corporate Presence (UAE)',
        detail:
          'Client-facing web platform presenting advisory and enterprise intelligence practices across the United Arab Emirates.',
      },
      {
        layer: 'Analytical Workflow Exposure',
        detail:
          'Hands-on learning in data preparation, structured interpretation and business intelligence reporting concepts.',
      },
      {
        layer: 'Documentation & Presentation',
        detail:
          'Project documentation and clear analytical summaries prepared for internal review and operational clarity.',
      },
    ],
    developmentChallenges: [
      'Bridging raw operational datasets with concise, decision-ready business intelligence reporting.',
      'Maintaining accuracy and clarity in documentation across multi-stakeholder consulting workflows.',
    ],
    actualContribution: [
      'Completed Data Analyst Internship at Analyst International FZE | UAE.',
      'Gained practical exposure to data analytics workflows, data processing and interpretation.',
      'Explored data-driven reporting and business intelligence concepts and supported project documentation and analytical presentation.',
    ],
    metrics: 'UAE Corporate Internship · Analyst International FZE',
    relatedIds: ['farm-hub'],
    faqs: [
      {
        question: 'What was Iffah Sayed’s role with Analyst International FZE (UAE)?',
        answer:
          'Iffah completed a Data Analyst Internship at Analyst International FZE in the United Arab Emirates, supporting analytical workflows, data interpretation understanding, BI concepts and project documentation.',
      },
    ],
    seo: {
      metaTitle: 'Analyst UAE & Analyst International FZE Experience | Iffah Sayed',
      metaDescription:
        'Overview of Analyst UAE and Data Analyst Internship experience at Analyst International FZE in the United Arab Emirates by Iffah Sayed.',
    },
  },
  {
    id: 'farm-hub',
    slug: 'farm-hub',
    kind: 'Academic Digital Platform Project',
    title: 'Farm Hub',
    subtitle: 'Agricultural Services & Digital Connectivity Platform',
    description:
      'An academic technology project focused on developing a digital platform related to agricultural services and connectivity — linking growers with equipment, local suppliers and structured service coordination.',
    overview:
      'Farm Hub is an academic technology project designed to centralise agricultural services and connectivity in a unified digital portal. The project explores how structured web workflows can connect farmers with service providers, equipment availability and local support resources efficiently.',
    problemStatement:
      'Agricultural communities and local service providers often rely on fragmented offline referrals, making equipment scheduling, advisory discovery and supplier coordination slow and inconsistent.',
    solution:
      'Designed an organised digital portal concept featuring service directories, connectivity workflows, resource coordination views and clear academic documentation covering user flows and technical modules.',
    tags: ['Digital Platform', 'Connectivity', 'Python / Flask Concepts', 'Documentation', 'Web UI'],
    previewImage: '/images/projects/farm-hub-platform.webp',
    altText:
      'Farm Hub digital connectivity platform architecture showing farmer portal, service directory and resource tracking',
    width: 1280,
    height: 800,
    keyFeatures: [
      'Centralised farmer and agricultural service discovery portal',
      'Structured supplier, equipment hire and service connectivity workflows',
      'Organised resource tracking and coordination views',
      'Clear requirement framing and academic technical documentation',
    ],
    systemArchitecture: [
      {
        layer: 'Service Discovery Portal',
        detail:
          'Categorised access to agricultural services, inputs, equipment availability and local provider information.',
      },
      {
        layer: 'Connectivity & Coordination',
        detail:
          'Structured workflows connecting service requests from growers with local providers cleanly.',
      },
      {
        layer: 'Documentation & Reporting',
        detail:
          'Complete academic project documentation detailing objectives, functional specifications and user journeys.',
      },
    ],
    developmentChallenges: [
      'Keeping service discovery workflows intuitive for non-technical agricultural stakeholders.',
      'Aligning multiple stakeholder needs (growers, equipment owners and service coordinators) in one organised portal.',
    ],
    actualContribution: [
      'Contributed to project objective framing, functional workflow mapping and platform concept documentation.',
      'Supported UI structure organisation and academic project presentation deliverables.',
    ],
    metrics: 'Academic Technology Project · Agricultural Connectivity',
    relatedIds: ['analyst-uae'],
    faqs: [
      {
        question: 'What is the purpose of Farm Hub?',
        answer:
          'Farm Hub is an academic technology project focused on creating an organised digital platform connecting agricultural services, equipment resources and local stakeholders.',
      },
    ],
    seo: {
      metaTitle: 'Farm Hub — Agricultural Connectivity Platform Case Study | Iffah Sayed',
      metaDescription:
        'Case study for Farm Hub, an academic digital connectivity platform for agricultural services featuring workflow organisation and technical documentation by Iffah Sayed.',
    },
  },
];

export function getWebProjectBySlug(slug: string): WebProject | undefined {
  return WEB_PROJECTS.find((p) => p.slug === slug || p.id === slug);
}

export function getRelatedWebProjects(currentSlug: string): WebProject[] {
  const current = getWebProjectBySlug(currentSlug);
  if (!current) return WEB_PROJECTS;
  const related = current.relatedIds
    .map((id) => WEB_PROJECTS.find((p) => p.id === id))
    .filter((p): p is WebProject => Boolean(p));
  return related.length > 0 ? related : WEB_PROJECTS.filter((p) => p.slug !== currentSlug);
}
