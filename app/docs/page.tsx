import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { StatusBadge, SurfaceCard } from '@/components/ui/primitives';
import { DOCS_ARTICLES } from '@/lib/docs-catalog';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title:
    'Documentation & Operator Knowledge Base (Wazuh SIEM, Shuffle SOAR & API)',
  description:
    'Complete 14-guide technical documentation for logClerk: account registration, TOTP MFA, Windows & Linux endpoint installation, alert triage, incident correlation, Shuffle SOAR approval policies, and REST API v1.',
  canonicalPath: '/docs',
  keywords: [
    'logClerk documentation',
    'how to install Wazuh agent on Ubuntu and Windows Server',
    'how to configure Shuffle SOAR automated response',
    'incident correlation and triage guide',
  ],
});

export default function DocsIndexPage(): React.JSX.Element {
  return (
    <div className="space-y-8">
      <div className="space-y-3 border-b border-[var(--border)] pb-6">
        <StatusBadge variant="info">logClerk Knowledge Base</StatusBadge>
        <h1 className="text-3xl font-semibold tracking-tight">
          Documentation &amp; Operator Guides
        </h1>
        <p className="max-w-2xl text-sm text-[var(--muted-foreground)]">
          Everything you need to onboard your organization, enroll Windows and
          Linux endpoints, investigate correlated incidents, configure 3-tier
          SOAR response policies, and integrate with the OpenAPI 3.1 REST API.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {DOCS_ARTICLES.map((doc) => (
          <SurfaceCard
            key={doc.slug}
            className="flex flex-col justify-between space-y-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {doc.category}
                </span>
                <BookOpen className="h-3.5 w-3.5 text-[var(--muted-foreground)]" />
              </div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                <Link
                  href={`/docs/${doc.slug}`}
                  className="hover:text-[var(--accent)]"
                >
                  {doc.title}
                </Link>
              </h2>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                {doc.summary}
              </p>
            </div>
            <Link
              href={`/docs/${doc.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Read guide</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </SurfaceCard>
        ))}
      </div>
    </div>
  );
}
