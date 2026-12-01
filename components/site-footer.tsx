import * as React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/primitives';
import { CONTACT_EMAIL, SECURITY_EMAIL } from '@/lib/seo-config';

export function SiteFooter({
  socConsoleUrl = 'https://soc.logclerk.dev',
}: {
  socConsoleUrl?: string;
}): React.JSX.Element {
  const baseSoc = socConsoleUrl.replace(/\/$/, '');

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <Container className="py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--foreground)]"
            >
              <svg
                viewBox="0 0 28 30"
                fill="none"
                className="h-6 w-6 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M14 2L4 6.2V14.5C4 21.1 8.26 26.95 14 28.8V2Z"
                  fill="var(--primary)"
                />
                <path
                  d="M14 2L24 6.2V14.5C24 21.1 19.74 26.95 14 28.8V2Z"
                  fill="var(--secondary)"
                  fillOpacity="0.9"
                />
              </svg>
              <span>logClerk</span>
            </Link>
            <p className="max-w-sm text-sm text-[var(--muted-foreground)]">
              Managed Security Operations for growing businesses. Continuous
              threat detection, understandable incident reporting, and
              policy-controlled response—without the cost of building an
              in-house SOC.
            </p>
            <p className="text-xs text-[var(--muted-foreground)]">
              Built for SMEs, technology teams, and IT service providers in
              Nigeria and across Africa.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Platform &amp; Partners
            </h2>
            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
              <li>
                <Link
                  href="/#platform"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  How logClerk Protects You
                </Link>
              </li>
              <li>
                <Link
                  href="/integrations"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Integrations Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  MSP &amp; IT Partners
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Industry Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Pricing &amp; Definitions
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Documentation
            </h2>
            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
              <li>
                <Link
                  href="/docs/getting-started"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Getting Started
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/endpoint-installation"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Endpoint Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/automated-response"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Automated Response (SOAR)
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/api-documentation"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  REST API Reference (/v1)
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Sample Reports &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Trust, Legal &amp; Access
            </h2>
            <ul className="space-y-2 text-sm text-[var(--muted-foreground)]">
              <li>
                <Link
                  href="/contact?type=SECURITY_ASSESSMENT"
                  className="font-semibold text-[var(--accent)] hover:underline"
                >
                  Get a Security Assessment
                </Link>
              </li>
              <li>
                <Link
                  href="/security"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Security, NDPA &amp; Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Privacy &amp; Data Protection
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`${baseSoc}/login`}
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  SOC Control Plane Sign In →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} logClerk Technologies. All rights
              reserved.
            </p>
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                Contact Us:{' '}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono text-[var(--foreground)] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </span>
              <span aria-hidden="true">•</span>
              <span>
                Vulnerability disclosure:{' '}
                <a
                  href={`mailto:${SECURITY_EMAIL}`}
                  className="font-mono text-[var(--foreground)] hover:underline"
                >
                  {SECURITY_EMAIL}
                </a>
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://github.com/JosephIgbaji/logClerk-web"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://x.com/logclerk"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              X (Twitter)
            </a>
            <a
              href="https://linkedin.com/company/logclerk"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--foreground)] transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
