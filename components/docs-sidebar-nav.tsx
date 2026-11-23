'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { DOCS_ARTICLES } from '@/lib/docs-catalog';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  'Onboarding',
  'Endpoint Management',
  'Security Operations',
  'Administration & Billing',
  'Developers & Reference',
] as const;

export function DocsSidebarNav(): React.JSX.Element {
  const pathname = usePathname();
  const isOverviewActive = pathname === '/docs';

  return (
    <nav aria-label="Documentation articles" className="space-y-5">
      <div>
        <Link
          href="/docs"
          aria-current={isOverviewActive ? 'page' : undefined}
          className={cn(
            'flex items-center justify-between rounded-lg px-3 py-2 text-xs transition-colors',
            isOverviewActive
              ? 'border border-[var(--border)] bg-[var(--surface)] font-semibold text-[var(--foreground)] shadow-xs'
              : 'font-medium text-[var(--muted-foreground)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]',
          )}
        >
          <span>Overview &amp; All Guides</span>
          {isOverviewActive && (
            <span
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              aria-hidden="true"
            />
          )}
        </Link>
      </div>

      {CATEGORIES.map((category) => {
        const items = DOCS_ARTICLES.filter((a) => a.category === category);
        return (
          <div key={category} className="space-y-1.5">
            <h2 className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
              {category}
            </h2>
            <ul className="space-y-1 border-l border-[var(--border)] ml-3 pl-2 text-xs">
              {items.map((doc) => {
                const href = `/docs/${doc.slug}`;
                const isActive = pathname === href;
                return (
                  <li key={doc.slug}>
                    <Link
                      href={href}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        '-ml-[9px] flex items-center justify-between rounded-r-lg border-l-2 px-3 py-1.5 transition-all',
                        isActive
                          ? 'border-l-[var(--accent)] bg-[var(--surface)] font-semibold text-[var(--foreground)] shadow-xs'
                          : 'border-l-transparent font-medium text-[var(--muted-foreground)] hover:border-l-[var(--border)] hover:bg-[var(--surface-muted)]/70 hover:text-[var(--foreground)]',
                      )}
                    >
                      <span>{doc.title}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
