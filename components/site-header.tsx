'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Container } from '@/components/ui/primitives';
import { cn } from '@/lib/utils';

const PRIMARY_NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/#product', label: 'Platform' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/resources', label: 'Resources' },
  { href: '/pricing', label: 'Pricing' },
] as const;

const MORE_MENU_ITEMS = [
  { href: '/docs', label: 'Documentation & Guides' },
  { href: '/docs/api-documentation', label: 'REST API Reference (/v1)' },
  { href: '/security', label: 'Security Architecture' },
  { href: '/contact', label: 'Contact & Sales' },
] as const;

export function SiteHeader({
  socConsoleUrl = 'https://soc.logclerk.dev',
}: {
  socConsoleUrl?: string;
}): React.JSX.Element {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [moreOpen, setMoreOpen] = React.useState(false);

  const signInUrl = `${socConsoleUrl.replace(/\/$/, '')}/login`;
  const getStartedUrl = `${socConsoleUrl.replace(/\/$/, '')}/register`;

  return (
    <header className="sticky top-0 z-40 bg-[var(--background)]/90 backdrop-blur-md">
      <Container className="flex h-20 items-center justify-between gap-4">
        {/* Left: Shield Half-Split Logo Mark + Brand Name */}
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-semibold tracking-tight text-[var(--foreground)]"
          aria-label="logClerk Home"
        >
          <svg
            viewBox="0 0 28 30"
            fill="none"
            className="h-7 w-7 text-[var(--foreground)]"
            aria-hidden="true"
          >
            <path
              d="M14 2L4 6.2V14.5C4 21.1 8.26 26.95 14 28.8C19.74 26.95 24 21.1 24 14.5V6.2L14 2Z"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M14 3.5V27.2C9.2 25.45 5.6 20.3 5.6 14.5V7.3L14 3.5Z"
              fill="currentColor"
            />
          </svg>
          <span>logClerk</span>
        </Link>

        {/* Center-Right Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-2">
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-1.5"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : item.href !== '/#product' &&
                    pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-xl px-4 py-2 text-sm font-medium transition-all',
                    isActive
                      ? 'bg-[var(--surface)] text-[var(--foreground)] shadow-xs'
                      : 'text-[var(--muted-foreground)] hover:bg-[var(--surface)]/60 hover:text-[var(--foreground)]',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* More Dropdown (Docs, API, Security, Contact, Sign In) */}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMoreOpen((p) => !p)}
                aria-expanded={moreOpen}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors',
                  pathname.startsWith('/docs') ||
                    pathname.startsWith('/security') ||
                    pathname.startsWith('/contact')
                    ? 'bg-[var(--surface)] text-[var(--foreground)] shadow-xs'
                    : 'text-[var(--muted-foreground)] hover:bg-[var(--surface)]/60 hover:text-[var(--foreground)]',
                )}
              >
                <span>More</span>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {moreOpen && (
                <div className="absolute right-0 top-full pt-2 w-60 z-50">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl">
                    {MORE_MENU_ITEMS.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMoreOpen(false)}
                        className="block rounded-lg px-3 py-2 text-xs font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                    <div className="my-1 border-t border-[var(--border)]" />
                    <a
                      href={signInUrl}
                      className="block rounded-lg px-3 py-2 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-muted)]"
                    >
                      Sign in to SOC Console →
                    </a>
                  </div>
                </div>
              )}
            </div>
          </nav>

          <div className="ml-3 flex items-center gap-3">
            <ThemeToggle />
            <a
              href={getStartedUrl}
              className="inline-flex h-10 items-center justify-center rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-foreground)] shadow-xs transition-opacity hover:opacity-90"
            >
              Get Started
            </a>
          </div>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex lg:hidden items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div className="border-y border-[var(--border)] bg-[var(--surface)] lg:hidden">
          <Container className="space-y-4 py-4">
            <nav
              aria-label="Mobile navigation"
              className="flex flex-col space-y-1"
            >
              {PRIMARY_NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                >
                  {item.label}
                </Link>
              ))}
              {MORE_MENU_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center justify-end gap-2 border-t border-[var(--border)] pt-3">
              <a
                href={signInUrl}
                className="rounded-xl border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--foreground)]"
              >
                Sign in
              </a>
              <a
                href={getStartedUrl}
                className="rounded-xl bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)]"
              >
                Get Started
              </a>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
