import React from 'react';
import { HomeClientShell } from '@/components/home/HomeClientShell';
import { JsonLd } from '@/components/seo/JsonLd';
import { DOORS, SITE_METADATA } from '@/lib/constants';
import { FEATURED_PROJECTS } from '@/lib/iffah-data';

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_METADATA.siteUrl}/#profilepage`,
      url: `${SITE_METADATA.siteUrl}/`,
      name: SITE_METADATA.title,
      description: SITE_METADATA.description,
      isPartOf: { '@id': `${SITE_METADATA.siteUrl}/#website` },
      mainEntity: { '@id': `${SITE_METADATA.siteUrl}/#iffah` },
      inLanguage: 'en-US',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_METADATA.siteUrl}/`,
        },
      ],
    },
    {
      '@type': 'ItemList',
      name: 'Core Focus Domains',
      itemListElement: DOORS.map((door, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: door.title,
        url: `${SITE_METADATA.siteUrl}${door.route}`,
      })),
    },
    {
      '@type': 'ItemList',
      name: 'Featured Analytical & Platform Projects',
      itemListElement: FEATURED_PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        description: project.summary,
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <HomeClientShell />
    </>
  );
}
