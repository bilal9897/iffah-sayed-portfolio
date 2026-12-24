import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { FEATURED_PROJECTS } from '@/lib/iffah-data';
import { ProjectDetailView } from '@/components/rooms/ProjectDetailView';
import { SITE_METADATA } from '@/lib/constants';

export const dynamicParams = false;

const ANALYTICS_SLUGS = ['salesinsight', 'credit-card-analysis'];

export function generateStaticParams() {
  return ANALYTICS_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found — Iffah Sayed' };

  return {
    title: `${project.title} — ${project.category} | Iffah Sayed`,
    description: project.summary,
    alternates: { canonical: `/data-analytics/${project.slug}/` },
    openGraph: {
      title: `${project.title} | Iffah Sayed`,
      description: project.summary,
      url: `${SITE_METADATA.siteUrl}/data-analytics/${project.slug}/`,
      images: [{ url: `${SITE_METADATA.siteUrl}${project.previewImage}`, width: 1280, height: 800 }],
    },
  };
}

export default async function DataAnalyticsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return <ProjectDetailView project={project} />;
}
