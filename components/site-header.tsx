'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

const DARK_HERO_ROUTES = new Set([
  '/',
  '/solutions',
  '/integrations',
  '/pricing',
  '/security',
  '/partners',
  '/resources',
  '/contact',
]);

const TELEMETRY_MODES = [
  'SIEM · STREAMING',
  'AI ANALYST · ARMED',
  'SOAR · POLICY-GATED',
  '5-LAYER · ISOLATED',
] as const;

const PLATFORM_MEGA_ITEMS = [
  {
    num: '01',
    title: 'Managed SIEM & Telemetry',
    desc: 'Windows, Linux, Active Directory & Proxmox monitoring.',
    href: '/#platform',
  },
  {
    num: '02',
    title: 'AI Analyst & Copilot',
    desc: 'Evidence-first investigations & bounded threat hunting.',
    href: '/#ai-operations',
  },
  {
    num: '03',
    title: 'Approval-Gated SOAR',
    desc: '3-tier policy automation with human isolation gates.',
    href: '/#how-logclerk-responds',
  },
  {
    num: '04',
    title: 'Integrations Directory',
    desc: '11 endpoint, firewall, identity & cloud telemetry sources.',
    href: '/integrations',
  },
  {
    num: '05',
    title: 'Industry Solutions',
    desc: 'SMEs, FinTech, SaaS, financial services & universities.',
    href: '/solutions',
  },
  {
    num: '06',
    title: 'Security & NDPA Trust',
    desc: '5-layer tenant isolation & tamper-evident audit ledger.',
    href: '/security',
  },
] as const;

const TOP_NAV_LINKS = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/partners', label: 'Partners' },
  { href: '/resources', label: 'Resources' },
  { href: '/docs', label: 'Docs' },
] as const;

const MOBILE_EXTRA_LINKS = [
  { href: '/solutions', label: 'Industry Solutions' },
  { href: '/integrations', label: 'Integrations Directory' },
  { href: '/security', label: 'Security, Trust & NDPA' },
  { href: '/docs/api-documentation', label: 'REST API Reference (/v1)' },
  { href: '/contact', label: 'Book a Security Assessment' },
] as const;

export function SiteHeader({
  socConsoleUrl = 'https://soc.logclerk.dev',
}: {
  socConsoleUrl?: string;
}): React.JSX.Element {
  const pathname = usePathname();
  const hasDarkHero = DARK_HERO_ROUTES.has(pathname);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [megaOpen, setMegaOpen] = React.useState(false);
  const [overDarkHero, setOverDarkHero] = React.useState(hasDarkHero);
  const [modeIdx, setModeIdx] = React.useState(0);

  const signInUrl = `${socConsoleUrl.replace(/\/$/, '')}/login`;
  const registerUrl = `${socConsoleUrl.replace(/\/$/, '')}/register`;

  React.useEffect(() => {
    const interval = window.setInterval(() => {
      setModeIdx((prev) => (prev + 1) % TELEMETRY_MODES.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  React.useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);

    if (!hasDarkHero) {
      setOverDarkHero(false);
      return;
    }

    const updateTone = () => {
      const heroEl = document.querySelector<HTMLElement>(
        '[data-dark-hero="true"]',
      );
      if (!heroEl) {
        setOverDarkHero(window.scrollY < 320);
        return;
      }
      const rect = heroEl.getBoundingClientRect();
      setOverDarkHero(rect.bottom > 74);
    };

    updateTone();
    window.addEventListener('scroll', updateTone, { passive: true });
    window.addEventListener('resize', updateTone, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateTone);
      window.removeEventListener('resize', updateTone);
    };
  }, [pathname, hasDarkHero]);

  const isDarkSurface = hasDarkHero && overDarkHero;

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 h-[68px] border-b transition-colors duration-300',
          isDarkSurface
            ? 'border-white/12 bg-[#0a081c]/75 text-[#fffbfa]'
            : 'border-[var(--border)] bg-[#fffbfa]/86 text-[#0a081c] dark:bg-[#0a081c]/86 dark:text-[#fffbfa]',
        )}
        style={{
          backdropFilter: 'blur(14px) saturate(140%)',
          WebkitBackdropFilter: 'blur(14px) saturate(140%)',
        }}
      >
        <div className="lc-container flex h-full items-center justify-between gap-4">
          {/* Brand Emblem + Live Telemetry Subtitle */}
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="logClerk Home"
          >
            <svg
              viewBox="0 0 28 30"
              fill="none"
              className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <path
                d="M14 2L4 6.2V14.5C4 21.1 8.26 26.95 14 28.8V2Z"
                fill={isDarkSurface ? '#97e2e8' : '#003399'}
              />
              <path
                d="M14 2L24 6.2V14.5C24 21.1 19.74 26.95 14 28.8V2Z"
                fill="#e5582c"
              />
              <path
                d="M14 2L4 6.2V14.5C4 21.1 8.26 26.95 14 28.8C19.74 26.95 24 21.1 24 14.5V6.2L14 2Z"
                stroke={isDarkSurface ? '#fffbfa' : '#0a081c'}
                strokeOpacity="0.22"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[17px] tracking-[-0.03em]">
                logClerk
              </span>
              <span
                className={cn(
                  'mt-1 hidden font-mono text-[9px] uppercase tracking-[0.16em] sm:inline-block',
                  isDarkSurface
                    ? 'text-[#97e2e8]/85'
                    : 'text-[#003399] dark:text-[#97e2e8]',
                )}
              >
                {TELEMETRY_MODES[modeIdx]}
              </span>
            </div>
          </Link>

          {/* Center Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {/* Platform 2-Column Numbered Mega-Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                onClick={() => setMegaOpen((prev) => !prev)}
                aria-expanded={megaOpen}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                  isDarkSurface
                    ? 'text-[#fffbfa]/82 hover:bg-white/10 hover:text-[#fffbfa]'
                    : 'text-[#0a081c]/75 hover:bg-[#0a081c]/6 hover:text-[#0a081c] dark:text-[#fffbfa]/80 dark:hover:bg-white/10 dark:hover:text-[#fffbfa]',
                )}
              >
                <span>Platform</span>
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-200',
                    megaOpen && 'rotate-180',
                  )}
                  aria-hidden="true"
                />
              </button>

              {megaOpen && (
                <div className="absolute left-0 top-full z-50 w-[560px] pt-3">
                  <div className="overflow-hidden rounded-2xl border border-[#0a081c]/12 bg-[#fffbfa] text-[#0a081c] shadow-2xl">
                    <div className="grid grid-cols-2 gap-px bg-[#0a081c]/10">
                      {PLATFORM_MEGA_ITEMS.map((item) => (
                        <Link
                          key={item.num}
                          href={item.href}
                          onClick={() => setMegaOpen(false)}
                          className="group bg-[#fffbfa] p-4 transition-colors hover:bg-[#ecf1e5]"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#003399]">
                              {item.num}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#525166] opacity-0 transition-opacity group-hover:opacity-100" />
                          </div>
                          <p className="mt-1.5 text-[13px] font-semibold text-[#0a081c]">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#525166]">
                            {item.desc}
                          </p>
                        </Link>
                      ))}
                    </div>
                    <div className="flex items-center justify-between border-t border-[#0a081c]/10 bg-[#ecf1e5]/75 px-4 py-3 text-xs">
                      <a
                        href={signInUrl}
                        className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#003399] hover:underline"
                      >
                        SOC Control Plane Sign In →
                      </a>
                      <a
                        href={registerUrl}
                        className="font-mono text-[11px] text-[#525166] hover:text-[#0a081c]"
                      >
                        Self-Service Onboarding →
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {TOP_NAV_LINKS.map((item) => {
              const isActive = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors',
                    isDarkSurface
                      ? isActive
                        ? 'bg-white/12 text-[#fffbfa]'
                        : 'text-[#fffbfa]/80 hover:bg-white/8 hover:text-[#fffbfa]'
                      : isActive
                        ? 'bg-[#0a081c]/8 text-[#0a081c] dark:bg-white/12 dark:text-[#fffbfa]'
                        : 'text-[#0a081c]/75 hover:bg-[#0a081c]/6 hover:text-[#0a081c] dark:text-[#fffbfa]/80 dark:hover:bg-white/10 dark:hover:text-[#fffbfa]',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Pill Cluster */}
          <div className="hidden items-center gap-3 lg:flex">
            <span
              className={cn(
                'hidden items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] xl:inline-flex',
                isDarkSurface
                  ? 'border-white/15 bg-white/5 text-[#97e2e8]'
                  : 'border-[#0a081c]/12 bg-[#ecf1e5] text-[#0a081c] dark:border-white/15 dark:bg-white/8 dark:text-[#97e2e8]',
              )}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="lc-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              SOC Operational
            </span>

            {!hasDarkHero && <ThemeToggle />}

            <a
              href={signInUrl}
              className={cn(
                'px-2.5 py-1.5 text-[13px] font-medium transition-opacity hover:opacity-75',
                isDarkSurface
                  ? 'text-[#fffbfa]/85'
                  : 'text-[#0a081c]/80 dark:text-[#fffbfa]/85',
              )}
            >
              Sign in
            </a>

            <Link
              href="/contact?type=SECURITY_ASSESSMENT"
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-full px-5 text-[12px] font-semibold tracking-[0.01em] transition-all',
                isDarkSurface
                  ? 'bg-[#e5582c] text-[#fffbfa] hover:bg-[#cf4920]'
                  : 'bg-[#003399] text-[#fffbfa] hover:bg-[#00287a] dark:bg-[#97e2e8] dark:text-[#0a081c]',
              )}
            >
              <span>Get Assessment</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            {!hasDarkHero && <ThemeToggle />}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className={cn(
                'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
                isDarkSurface
                  ? 'border-white/18 bg-white/8 text-[#fffbfa]'
                  : 'border-[#0a081c]/15 bg-[#fffbfa] text-[#0a081c] dark:border-white/15 dark:bg-[#12102c] dark:text-[#fffbfa]',
              )}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-b border-[#0a081c]/12 bg-[#fffbfa] text-[#0a081c] shadow-2xl lg:hidden">
            <div className="lc-container space-y-4 py-5">
              <nav
                aria-label="Mobile navigation"
                className="grid grid-cols-2 gap-1.5"
              >
                {[...TOP_NAV_LINKS, ...MOBILE_EXTRA_LINKS].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl border border-[#0a081c]/8 bg-[#fffbfa] px-3 py-2.5 text-xs font-medium text-[#0a081c] hover:bg-[#ecf1e5]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0a081c]/12 pt-4">
                <a
                  href={signInUrl}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-[#0a081c]/18 px-4 text-xs font-semibold text-[#0a081c]"
                >
                  SOC Console Sign In
                </a>
                <Link
                  href="/contact?type=SECURITY_ASSESSMENT"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#e5582c] px-5 text-xs font-semibold text-[#fffbfa]"
                >
                  <span>Get Assessment</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Prevent content overlap on pages that start with a light editorial surface */}
      {!hasDarkHero && <div className="h-[68px]" aria-hidden="true" />}
    </>
  );
}
