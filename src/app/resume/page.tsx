import type { Metadata } from 'next';
import { ResumeView } from '@/components/rooms/ResumeView';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Resume — Iffah Sayed | Data Analytics, Cybersecurity & Project Coordination',
  description:
    'View or download Iffah Sayed’s structured resume covering UAE Sales & Project Coordination experience, Data Analyst Internship, projects and certifications.',
  alternates: { canonical: '/resume/' },
  openGraph: {
    title: 'Resume — Iffah Sayed',
    description:
      'Curriculum Vitae of Iffah Sayed — Data Analytics, Cybersecurity & Project Coordination (UAE).',
    url: `${SITE_METADATA.siteUrl}/resume/`,
  },
};

export default function ResumePage() {
  return <ResumeView />;
}
