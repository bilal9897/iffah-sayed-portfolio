'use client';

import React from 'react';
import { StackedDoorRoom, DoorShowcaseItem } from './StackedDoorRoom';

const ITEMS: DoorShowcaseItem[] = [
  {
    id: 'cybersecurity-foundations',
    kind: 'Core Discipline · Security & Networks',
    title: 'Cybersecurity & Network Defense',
    subtitle: 'Google Security Foundations & Network Principles',
    description:
      'Grounding in network protection, threat identification fundamentals, security awareness and organisational information security principles.',
    tags: ['Network Security', 'Google Cybersecurity', 'Threat Awareness', 'InfoSec'],
    primaryLabel: 'View Credentials',
    primaryHref: '/resume/',
    previewImage: '/images/projects/cybersecurity-overview.webp',
    altText:
      'Cybersecurity foundations and network defense concepts diagram',
  },
  {
    id: 'digital-forensics',
    kind: 'BCA Specialisation · Forensics',
    title: 'Digital Forensics & Governance',
    subtitle: 'Evidence Integrity & Structured Security Documentation',
    description:
      'BCA academic specialisation covering digital forensics concepts, evidence preservation discipline and risk-aware documentation standards.',
    tags: ['Digital Forensics', 'Evidence Discipline', 'CIA Principles', 'BCA Degree'],
    primaryLabel: 'Explore Experience',
    primaryHref: '/experience/',
    previewImage: '/images/projects/digital-forensics-overview.webp',
    altText:
      'Digital Forensics and Information Security governance pillars overview',
  },
];

export function CybersecurityRoom() {
  return (
    <StackedDoorRoom
      heading="Cybersecurity & Forensics"
      intro="BCA specialisation in Cybersecurity & Digital Forensics supported by Google security and network defense foundations."
      countLabel="02 · SECURITY FOCUS AREAS"
      items={ITEMS}
      footerEyebrow="Technical Stack & Certifications"
      footerHeading="Review full credentials."
      footerCtaLabel="Open Resume"
      footerCtaHref="/resume/"
    />
  );
}
