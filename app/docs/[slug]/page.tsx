import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { StatusBadge, SurfaceCard } from '@/components/ui/primitives';
import { DOCS_ARTICLES, getDocBySlug } from '@/lib/docs-catalog';
import { buildPageMetadata } from '@/lib/seo-config';

export function generateStaticParams(): { slug: string }[] {
  return DOCS_ARTICLES.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) {
    return { title: 'Documentation Not Found' };
  }
  return buildPageMetadata({
    title: `${doc.title} — ${doc.category} Guide`,
    description: `${doc.summary} Step-by-step operator guide for logClerk Managed Security Operations (Wazuh SIEM & Shuffle SOAR).`,
    canonicalPath: `/docs/${doc.slug}`,
    ogType: 'article',
    keywords: [doc.title, doc.category, `logClerk ${doc.slug.replace(/-/g, ' ')}`],
  });
}

export default async function DocArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<React.JSX.Element> {
  const { slug } = await params;
  const index = DOCS_ARTICLES.findIndex((d) => d.slug === slug);
  if (index === -1) {
    notFound();
  }

  const doc = DOCS_ARTICLES[index];
  const prevDoc = index > 0 ? DOCS_ARTICLES[index - 1] : null;
  const nextDoc =
    index < DOCS_ARTICLES.length - 1 ? DOCS_ARTICLES[index + 1] : null;

  return (
    <article className="space-y-8">
      <div className="space-y-3 border-b border-[var(--border)] pb-6">
        <div className="flex items-center gap-2">
          <StatusBadge variant="info">{doc.category}</StatusBadge>
          <span className="font-mono text-xs text-[var(--muted-foreground)]">
            /docs/{doc.slug}
          </span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-[var(--foreground)]">
          {doc.title}
        </h1>
        <p className="text-base text-[var(--muted-foreground)]">{doc.summary}</p>
      </div>

      <div className="space-y-6">
        {doc.sections.map((section) => (
          <SurfaceCard key={section.heading} className="space-y-3">
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              {section.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              {section.body}
            </p>
            {section.codeBlock && (
              <pre className="overflow-x-auto rounded-md border border-[var(--border)] bg-[var(--surface-muted)] p-4 font-mono text-xs text-[var(--foreground)]">
                <code>{section.codeBlock.code}</code>
              </pre>
            )}
          </SurfaceCard>
        ))}
      </div>

      <nav
        aria-label="Documentation article pagination"
        className="flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row"
      >
        {prevDoc ? (
          <Link
            href={`/docs/${prevDoc.slug}`}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous: {prevDoc.title}</span>
          </Link>
        ) : (
          <div />
        )}

        {nextDoc && (
          <Link
            href={`/docs/${nextDoc.slug}`}
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
          >
            <span>Next: {nextDoc.title}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </article>
  );
}
