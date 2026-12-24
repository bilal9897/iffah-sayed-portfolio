import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { WebProjectDetailView } from '@/features/web-development/components/WebProjectDetailView';
import {
  getRelatedWebProjects,
  getWebProjectBySlug,
  WEB_PROJECTS,
} from '@/features/web-development/data/web-projects';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE_METADATA } from '@/lib/constants';

export const dynamicParams = false;

export function generateStaticParams() {
  return WEB_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getWebProjectBySlug(slug);
  if (!project) {
    return {
      title: 'Project Not Found — Iffah Sayed',
    };
  }

  const canonicalPath = `/web-development/${project.slug}/`;
  const ogImageUrl = `${SITE_METADATA.siteUrl}${project.previewImage}`;

  return {
    title: project.seo.metaTitle,
    description: project.seo.metaDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: project.seo.metaTitle,
      description: project.seo.metaDescription,
      url: `${SITE_METADATA.siteUrl}${canonicalPath}`,
      siteName: 'Iffah Sayed',
      locale: 'en_AE',
      type: 'article',
      images: [
        {
          url: ogImageUrl,
          width: project.width,
          height: project.height,
          type: 'image/webp',
          alt: project.altText,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: project.seo.metaTitle,
      description: project.seo.metaDescription,
      images: [ogImageUrl],
    },
  };
}

export default async function WebProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getWebProjectBySlug(slug);
  if (!project) notFound();

  const relatedProjects = getRelatedWebProjects(project.slug);

  const detailJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: project.title,
        headline: project.subtitle,
        description: project.overview,
        creator: { '@id': `${SITE_METADATA.siteUrl}/#iffah` },
        url: `${SITE_METADATA.siteUrl}/web-development/${project.slug}/`,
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
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `${SITE_METADATA.siteUrl}/web-development/${project.slug}/`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={detailJsonLd} />
      <WebProjectDetailView project={project} relatedProjects={relatedProjects} />
    </>
  );
}
