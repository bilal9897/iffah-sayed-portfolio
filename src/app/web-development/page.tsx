import type { Metadata } from 'next';
import { WebDevelopmentRoom } from '@/features/web-development/components/WebDevelopmentRoom';
import { WEB_PROJECTS } from '@/features/web-development/data/web-projects';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Web & Digital Platforms — Iffah Sayed',
  description:
    'UAE corporate exposure at Analyst International FZE (Analyst UAE) and academic digital platform work on Farm Hub by Iffah Sayed.',
  alternates: {
    canonical: '/web-development/',
  },
  openGraph: {
    title: 'Web & Digital Platforms — Iffah Sayed',
    description:
      'Analyst UAE corporate internship environment and Farm Hub academic digital connectivity platform by Iffah Sayed.',
    url: `${SITE_METADATA.siteUrl}/web-development/`,
    images: [
      {
        url: `${SITE_METADATA.siteUrl}/images/seo/iffah-sayed-og.webp`,
        width: 1200,
        height: 630,
        type: 'image/webp',
        alt: 'Iffah Sayed — Web and Digital Platforms',
      },
    ],
  },
};

const webJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      itemListElement: WEB_PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        description: project.description,
        url: `${SITE_METADATA.siteUrl}/web-development/${project.slug}/`,
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_METADATA.siteUrl}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Web & Digital Platforms',
          item: `${SITE_METADATA.siteUrl}/web-development/`,
        },
      ],
    },
  ],
};

export default function WebDevelopmentPage() {
  return (
    <>
      <JsonLd data={webJsonLd} />
      <WebDevelopmentRoom />
    </>
  );
}
