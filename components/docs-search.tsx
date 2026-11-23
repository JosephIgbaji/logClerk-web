'use client';

import * as React from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { DOCS_ARTICLES, searchDocsCatalog } from '@/lib/docs-catalog';

export function DocsSearch(): React.JSX.Element {
  const [query, setQuery] = React.useState('');
  const [open, setOpen] = React.useState(false);

  const results = React.useMemo(
    () => (query.trim() ? searchDocsCatalog(query) : DOCS_ARTICLES.slice(0, 6)),
    [query],
  );

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted-foreground)]"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="Search docs (Ctrl+K)..."
          aria-label="Search documentation"
          className="h-9 w-full rounded-md border border-[var(--input)] bg-[var(--surface)] pl-8 pr-16 text-xs text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search query"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-[var(--border)] bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
            Ctrl+K
          </kbd>
        )}
      </div>

      {open && (
        <div
          role="region"
          aria-label="Documentation search results"
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 max-h-80 overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 shadow-lg"
        >
          <div className="flex items-center justify-between px-2 py-1 text-[11px] font-medium text-[var(--muted-foreground)]">
            <span>
              {query.trim()
                ? `${results.length} matching articles`
                : 'Quick links'}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs hover:text-[var(--foreground)]"
            >
              Close
            </button>
          </div>
          {results.length === 0 ? (
            <p className="p-3 text-xs text-[var(--muted-foreground)]">
              No documentation articles matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-1 pt-1">
              {results.map((doc) => (
                <li key={doc.slug}>
                  <Link
                    href={`/docs/${doc.slug}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-md px-2.5 py-2 hover:bg-[var(--surface-muted)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[var(--foreground)]">
                        {doc.title}
                      </span>
                      <span className="text-[10px] text-[var(--accent)]">
                        {doc.category}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-1 text-[11px] text-[var(--muted-foreground)]">
                      {doc.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
