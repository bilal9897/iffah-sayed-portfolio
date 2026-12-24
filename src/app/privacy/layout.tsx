import type { Metadata } from 'next';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Privacy Policy — Iffah Sayed',
  description:
    'Privacy and data transparency statement for Iffah Sayed’s portfolio website.',
  alternates: { canonical: '/privacy/' },
  openGraph: {
    title: 'Privacy Policy — Iffah Sayed',
    url: `${SITE_METADATA.siteUrl}/privacy/`,
  },
};

export default function PrivacyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
