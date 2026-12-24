import type { MetadataRoute } from 'next';
import { SITE_METADATA } from '@/lib/constants';
import { WEB_PROJECTS } from '@/features/web-development/data/web-projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_METADATA.siteUrl;
  const lastModified = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${baseUrl}/data-analytics/`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/cybersecurity/`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/experience/`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/web-development/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/data-analytics/salesinsight/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/data-analytics/credit-card-analysis/`, lastModified, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/resume/`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/contact/`, lastModified, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${baseUrl}/privacy/`, lastModified, changeFrequency: 'yearly', priority: 0.4 },
  ];

  const webRoutes: MetadataRoute.Sitemap = WEB_PROJECTS.map((project) => ({
    url: `${baseUrl}/web-development/${project.slug}/`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...webRoutes];
}
