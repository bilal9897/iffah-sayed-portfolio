import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { PageLoader } from '@/components/animations/PageLoader';
import { DoorCursor } from '@/components/cursor/DoorCursor';
import { ContentProtection } from '@/components/security/ContentProtection';
import { SITE_METADATA, SOCIAL_LINKS } from '@/lib/constants';

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
  keywords: SITE_METADATA.keywords,
  authors: [{ name: SITE_METADATA.author, url: SITE_METADATA.siteUrl }],
  creator: SITE_METADATA.author,
  publisher: SITE_METADATA.author,
  metadataBase: new URL(SITE_METADATA.siteUrl),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    url: SITE_METADATA.siteUrl,
    siteName: 'Iffah Sayed',
    locale: 'en_AE',
    type: 'profile',
    images: [
      {
        url: `${SITE_METADATA.siteUrl}/images/seo/iffah-sayed-og.webp`,
        width: 1200,
        height: 630,
        type: 'image/webp',
        alt: 'Iffah Sayed — Data Analytics, Cybersecurity & Project Coordination Portfolio (UAE)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [`${SITE_METADATA.siteUrl}/images/seo/iffah-sayed-og.webp`],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_METADATA.siteUrl}/#iffah`,
      name: 'Iffah Sayed',
      url: SITE_METADATA.siteUrl,
      image: `${SITE_METADATA.siteUrl}/images/profile/iffah-sayed-portrait.webp`,
      jobTitle: 'Data Analytics | Cybersecurity | Project Coordination',
      description: SITE_METADATA.description,
      email: 'mailto:iffahsayedco@gmail.com',
      homeLocation: {
        '@type': 'Place',
        name: 'United Arab Emirates',
        address: {
          '@type': 'PostalAddress',
          addressCountry: 'AE',
        },
      },
      sameAs: [SOCIAL_LINKS.linkedin],
      knowsAbout: SITE_METADATA.keywords,
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'Bachelor of Computer Applications (BCA) — Cybersecurity, Digital Forensics & Data Science',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_METADATA.siteUrl}/#website`,
      url: SITE_METADATA.siteUrl,
      name: 'Iffah Sayed — Portfolio',
      publisher: { '@id': `${SITE_METADATA.siteUrl}/#iffah` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Playfair+Display:ital,wght@1,400;1,600&family=Caveat:wght@500;600;700&family=Onest:wght@300;400;500;600;700;800;900&display=swap"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('iffah-mode')==='dark')document.documentElement.dataset.mode='dark';var p=location.pathname;var isBot=navigator.webdriver||/bot|crawl|spider|slurp|googlebot|bingbot|oai-searchbot|chatgpt|claude|perplexity|lighthouse|headless/i.test(navigator.userAgent||'');var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if((p==='/'||p==='')&&!isBot&&!reduce){document.documentElement.classList.add('anim-init');}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider>
          <a className="skip" href="#main">
            Skip to content
          </a>
          <ContentProtection />
          <PageLoader />
          <DoorCursor />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
