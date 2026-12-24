import type { Metadata } from 'next';
import { DataAnalyticsRoom } from '@/components/rooms/DataAnalyticsRoom';
import { SITE_METADATA } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Data Analytics & BI Projects — Iffah Sayed',
  description:
    'Data Analytics and Business Intelligence projects including SalesInsight forecasting system and Credit Card Financial Analysis by Iffah Sayed.',
  alternates: { canonical: '/data-analytics/' },
  openGraph: {
    title: 'Data Analytics & BI Projects — Iffah Sayed',
    description:
      'SalesInsight AI-powered forecasting BI and Credit Card Financial Analysis projects.',
    url: `${SITE_METADATA.siteUrl}/data-analytics/`,
  },
};

export default function DataAnalyticsPage() {
  return <DataAnalyticsRoom />;
}
