import type { Metadata } from 'next';
import { Boldonse, Elms_Sans, JetBrains_Mono } from 'next/font/google';
import * as React from 'react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ThemeProvider } from '@/components/theme-provider';
import { getWebEnv } from '@/lib/env';
import {
  ALL_GLOBAL_SEO_KEYWORDS,
  buildGlobalJsonLdGraph,
  SITE_NAME,
  SITE_URL,
} from '@/lib/seo-config';
import './globals.css';

const fontDisplay = Boldonse({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display',
  display: 'swap',
  adjustFontFallback: false,
});

const fontSans = Elms_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  adjustFontFallback: false,
});

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: 'logClerk — Managed SIEM, SOAR & AI Security Operations',
    template: '%s | logClerk',
  },
  description:
    'Continuous Windows & Linux security monitoring, plain-English AI investigations, bounded threat hunting, and approval-gated SOAR response.',
  keywords: ALL_GLOBAL_SEO_KEYWORDS,
  authors: [{ name: 'logClerk Security Engineering', url: SITE_URL }],
  creator: 'logClerk Technologies',
  publisher: 'logClerk Technologies',
  category: 'Cybersecurity, Managed SOC, SIEM, SOAR',
  alternates: {
    canonical: '/',
    languages: {
      'en-NG': '/',
      en: '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'logClerk — Managed SIEM, SOAR & AI Security Operations',
    description:
      'Continuous Windows & Linux security monitoring, plain-English AI investigations, bounded threat hunting, and approval-gated SOAR response.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'logClerk — Managed SIEM, SOAR & AI Security Operations',
    description:
      'Continuous Windows & Linux security monitoring, plain-English AI investigations, bounded threat hunting, and approval-gated SOAR response.',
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
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const env = getWebEnv();
  const structuredDataGraph = buildGlobalJsonLdGraph();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--primary-foreground)]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <ThemeProvider>
          <SiteHeader socConsoleUrl={env.NEXT_PUBLIC_SOC_CONSOLE_URL} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter socConsoleUrl={env.NEXT_PUBLIC_SOC_CONSOLE_URL} />
        </ThemeProvider>
      </body>
    </html>
  );
}
