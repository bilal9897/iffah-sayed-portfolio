import type { Metadata } from 'next';
import { ExperienceRoom } from '@/components/rooms/ExperienceRoom';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'UAE Experience & Project Coordination — Iffah Sayed',
  description:
    'Professional experience across Sales & Project Coordination at Skylight Printing & Graphics (UAE) and Data Analyst Internship at Analyst International FZE (UAE).',
  alternates: { canonical: '/experience/' },
  openGraph: {
    title: 'UAE Experience & Project Coordination — Iffah Sayed',
    description:
      'UAE professional experience in Zoho operations, stakeholder coordination and data analytics.',
    url: `${SITE_METADATA.siteUrl}/experience/`,
  },
};

export default function ExperiencePage() {
  return <ExperienceRoom />;
}
