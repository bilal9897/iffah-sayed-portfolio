'use client';

import React from 'react';
import { StackedDoorRoom, DoorShowcaseItem } from './StackedDoorRoom';

const ITEMS: DoorShowcaseItem[] = [
  {
    id: 'salesinsight',
    kind: 'Project 01 · Business Intelligence',
    title: 'SalesInsight',
    subtitle: 'AI-Powered Sales Forecasting & BI System',
    description:
      'Transforming historical sales records into actionable trend analysis, seasonal patterns and forecasting visualisations to support business decisions.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'Flask', 'React'],
    primaryLabel: 'Project Details',
    primaryHref: '/data-analytics/salesinsight/',
    previewImage: '/images/projects/salesinsight-dashboard.webp',
    altText:
      'SalesInsight Business Intelligence dashboard architecture showing forecasting trajectory and analytical workflow',
  },
  {
    id: 'credit-card-analysis',
    kind: 'Project 03 · Financial Data Analytics',
    title: 'Credit Card Financial Analysis',
    subtitle: 'Financial Dataset Interpretation & Spend Reporting',
    description:
      'Structured SQL and Excel analysis examining credit card billing, category spend drivers and utilisation trends backed by clean management visualisations.',
    tags: ['SQL', 'Microsoft Excel', 'Data Visualisation', 'Reporting'],
    primaryLabel: 'Project Details',
    primaryHref: '/data-analytics/credit-card-analysis/',
    previewImage: '/images/projects/credit-card-analysis.webp',
    altText:
      'Credit Card Financial Analysis spend breakdown chart and structured SQL/Excel reporting workflow',
  },
  {
    id: 'analytics-credentials',
    kind: 'Skills & Verified Certifications',
    title: 'Analytics Stack & Credentials',
    subtitle: 'Google, IBM & University of Illinois Specialisations',
    description:
      'Formal training across data preparation, SQL querying, predictive analytics and visual reporting tools supporting business intelligence workflows.',
    tags: ['Google Data Analytics', 'IBM', 'Predictive Analytics', 'Python', 'SQL'],
    primaryLabel: 'View Resume',
    primaryHref: '/resume/',
    previewImage: '/images/projects/analytics-credentials.webp',
    altText:
      'Verified Data Analytics credentials including Google, IBM and University of Illinois certificates',
  },
];

export function DataAnalyticsRoom() {
  return (
    <StackedDoorRoom
      heading="Data Analytics & BI"
      intro="Analytical projects focused on data cleaning, SQL querying, forecasting visualisations and structured business reporting."
      countLabel="03 · ANALYTICS SHOWCASE"
      items={ITEMS}
      footerEyebrow="Verified Credentials & Resume"
      footerHeading="View full qualifications."
      footerCtaLabel="Open Resume"
      footerCtaHref="/resume/"
    />
  );
}
