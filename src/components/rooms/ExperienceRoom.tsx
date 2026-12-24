'use client';

import React from 'react';
import { StackedDoorRoom, DoorShowcaseItem } from './StackedDoorRoom';

const ITEMS: DoorShowcaseItem[] = [
  {
    id: 'skylight-printing',
    kind: 'UAE Experience · Operations',
    title: 'Skylight Printing & Graphics',
    subtitle: 'Sales & Project Coordinator | United Arab Emirates',
    description:
      'Coordinating clients, suppliers and internal teams while preparing Zoho quotations, invoices, sales orders and delivery schedules.',
    tags: ['Zoho', 'Project Coordination', 'Vendor Management', 'Documentation'],
    primaryLabel: 'View Full Resume',
    primaryHref: '/resume/',
    previewImage: '/images/projects/skylight-operations.webp',
    altText:
      'Skylight Printing and Graphics UAE project coordination workflow overview',
  },
  {
    id: 'analyst-international',
    kind: 'UAE Internship · Data Analytics',
    title: 'Analyst International FZE',
    subtitle: 'Data Analyst Intern | United Arab Emirates',
    description:
      'Gained exposure to analytical workflows, data processing, business intelligence reporting concepts and technical documentation in the UAE.',
    tags: ['Data Analytics', 'BI Concepts', 'Reporting', 'Documentation'],
    primaryLabel: 'Project Details',
    primaryHref: '/web-development/analyst-uae/',
    secondaryLabel: 'Visit Website',
    secondaryHref: 'https://analystuae.com/',
    previewImage: '/images/web-development/analyst-uae/preview.webp',
    altText:
      'Analyst UAE corporate advisory homepage associated with Analyst International FZE',
  },
];

export function ExperienceRoom() {
  return (
    <StackedDoorRoom
      heading="Experience & Operations"
      intro="UAE experience across Zoho commercial coordination, stakeholder communication, and analytical workflow support."
      countLabel="02 · UAE ROLES"
      items={ITEMS}
      footerEyebrow="Complete Career Overview"
      footerHeading="Ready for UAE teams."
      footerCtaLabel="Download Resume"
      footerCtaHref="/resume/"
    />
  );
}
