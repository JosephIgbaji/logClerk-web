import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import * as React from 'react';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ThemeProvider } from '@/components/theme-provider';
import { getWebEnv } from '@/lib/env';
import './globals.css';

const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://logclerk.dev'),
  title: {
    default: 'logClerk — Cybersecurity Without the Complexity',
    template: '%s | logClerk',
  },
  description:
    'Monitor, detect and respond to cyber threats with intelligent security monitoring and automated incident response. Protect your business without building your own Security Operations Centre.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://logclerk.dev',
    siteName: 'logClerk',
    title: 'logClerk — Cybersecurity Without the Complexity',
    description:
      'Multi-tenant Cybersecurity-as-a-Service platform powered by Wazuh SIEM and Shuffle SOAR.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'logClerk — Cybersecurity Without the Complexity',
    description:
      'Managed security monitoring, threat detection, and policy-controlled automated incident response.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const env = getWebEnv();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'logClerk',
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Windows, Linux, Cloud Web',
    url: 'https://logclerk.dev',
    description:
      'Cybersecurity-as-a-Service (CaaS) and Managed SIEM/SOAR platform powered by Wazuh and Shuffle.',
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'NGN',
      lowPrice: '85000',
      offerCount: '4',
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fontSans.variable} ${fontMono.variable}`}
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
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
