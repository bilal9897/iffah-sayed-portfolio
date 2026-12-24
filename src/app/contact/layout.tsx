import type { Metadata } from 'next';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Contact — Iffah Sayed | United Arab Emirates',
  description:
    'Contact Iffah Sayed for opportunities in Data Analytics, Cybersecurity, Business Intelligence, and Project Coordination in the United Arab Emirates.',
  alternates: { canonical: '/contact/' },
  openGraph: {
    title: 'Contact — Iffah Sayed',
    description:
      'Connect via email (iffahsayedco@gmail.com) or LinkedIn (/in/iffahsayed).',
    url: `${SITE_METADATA.siteUrl}/contact/`,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
