'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_EMAIL, SECURITY_EMAIL } from '@/lib/seo-config';

export function SiteFooter({
  socConsoleUrl = 'https://soc.logclerk.dev',
}: {
  socConsoleUrl?: string;
}): React.JSX.Element {
  const baseSoc = socConsoleUrl.replace(/\/$/, '');
  const [clockText, setClockText] = React.useState('WAT · SYNCING');

  React.useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const wat = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setClockText(`${wat} WAT`);
      } catch {
        setClockText('WAT · LIVE');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t border-[#0a081c]/14 bg-[#ecf1e5] text-[#0a081c]">
      {/* Giant Cropped Geometric logClerk Shield Watermark */}
      <svg
        viewBox="0 0 280 300"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-10 h-[360px] w-[360px] select-none opacity-[0.075] sm:h-[460px] sm:w-[460px]"
      >
        <path d="M140 16L32 62V150C32 222 79 282 140 294V16Z" fill="#003399" />
        <path
          d="M140 16L248 62V150C248 222 201 282 140 294V16Z"
          fill="#0a081c"
        />
        <path
          d="M140 42L56 78V148C56 204 92 252 140 264C188 252 224 204 224 148V78L140 42Z"
          stroke="#0a081c"
          strokeWidth="3"
        />
      </svg>

      <div className="lc-container relative py-16 sm:py-20">
        {/* Top Monumental Editorial Closing Statement */}
        <div className="grid gap-10 border-b border-[#0a081c]/14 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#003399]">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                SOC TELEMETRY LIVE · {clockText}
              </span>
              <span className="text-[#0a081c]/30">/</span>
              <span className="text-[#525166]">
                LAGOS · ABUJA · AFRICA · GLOBAL
              </span>
            </div>

            <h2 className="lc-section-title max-w-3xl text-[#0a081c]">
              Managed SIEM, AI triage &amp; approval-gated SOAR.
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-[#525166]">
              Continuous threat detection, plain-English incident briefs, and
              policy-controlled containment for growing SMEs, technology teams,
              and MSPs—without building an in-house SOC.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <Link
              href="/contact?type=SECURITY_ASSESSMENT"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#003399] px-7 text-xs font-semibold uppercase tracking-[0.08em] text-[#fffbfa] transition-colors hover:bg-[#00287a]"
            >
              <span>Book Security Assessment</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#525166]">
              AUDIT TRAIL SEALED · 5-LAYER ISOLATION HELD{' '}
              <span className="lc-blink inline-block text-[#e5582c]">▋</span>
            </p>
          </div>
        </div>

        {/* 4-Column Hairline Directory */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#003399]">
              01 / Platform &amp; Partners
            </p>
            <ul className="space-y-2.5 text-sm text-[#525166]">
              <li>
                <Link
                  href="/#platform"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  How logClerk Protects You
                </Link>
              </li>
              <li>
                <Link
                  href="/integrations"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Integrations Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/partners"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  MSP &amp; IT Partners
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Industry Solutions
                </Link>
              </li>
              <li>
                <Link
                  href="/pricing"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Pricing &amp; Definitions
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#003399]">
              02 / Documentation
            </p>
            <ul className="space-y-2.5 text-sm text-[#525166]">
              <li>
                <Link
                  href="/docs/getting-started"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Getting Started
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/endpoint-installation"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Endpoint Installation
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/automated-response"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Automated Response (SOAR)
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/ai-security-analyst-and-copilot"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  AI Analyst &amp; Copilot
                </Link>
              </li>
              <li>
                <Link
                  href="/docs/api-documentation"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  REST API Reference (/v1)
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Sample Reports &amp; Guides
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#003399]">
              03 / Trust &amp; Legal
            </p>
            <ul className="space-y-2.5 text-sm text-[#525166]">
              <li>
                <Link
                  href="/security"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Security, NDPA &amp; Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Privacy &amp; Data Protection
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/contact?type=SECURITY_ASSESSMENT"
                  className="font-semibold text-[#e5582c] hover:underline"
                >
                  Get a Security Assessment →
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#003399]">
              04 / Console &amp; Channels
            </p>
            <ul className="space-y-2.5 text-sm text-[#525166]">
              <li>
                <a
                  href={`${baseSoc}/login`}
                  className="font-medium text-[#0a081c] hover:text-[#003399]"
                >
                  SOC Control Plane Sign In →
                </a>
              </li>
              <li>
                <a
                  href={`${baseSoc}/register`}
                  className="transition-colors hover:text-[#0a081c]"
                >
                  Self-Service Onboarding →
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-mono text-xs text-[#0a081c] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SECURITY_EMAIL}`}
                  className="font-mono text-xs text-[#525166] hover:text-[#0a081c] hover:underline"
                >
                  {SECURITY_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Strip */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#0a081c]/14 pt-6 text-xs text-[#525166] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-display text-sm text-[#0a081c]">
              logClerk
            </span>
            <span>
              © {new Date().getFullYear()} logClerk Technologies. All rights
              reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.1em]">
            <a
              href="https://github.com/JosephIgbaji/logClerk-web"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#0a081c]"
            >
              GitHub
            </a>
            <a
              href="https://x.com/logclerk"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#0a081c]"
            >
              X (Twitter)
            </a>
            <a
              href="https://linkedin.com/company/logclerk"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#0a081c]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
