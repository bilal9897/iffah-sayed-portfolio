import type { Metadata } from 'next';
import { CybersecurityRoom } from '@/components/rooms/CybersecurityRoom';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Cybersecurity & Digital Forensics — Iffah Sayed',
  description:
    'Cybersecurity, Network Security Fundamentals, Digital Forensics and Google Cybersecurity credentials by Iffah Sayed.',
  alternates: { canonical: '/cybersecurity/' },
  openGraph: {
    title: 'Cybersecurity & Digital Forensics — Iffah Sayed',
    description:
      'BCA specialisation in Cybersecurity, Digital Forensics & Data Science alongside Google Cybersecurity certifications.',
    url: `${SITE_METADATA.siteUrl}/cybersecurity/`,
  },
};

export default function CybersecurityPage() {
  return <CybersecurityRoom />;
}
