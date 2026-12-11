import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Cpu,
  Database,
  HelpCircle,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { EditorialPageHero } from '@/components/editorial-page-hero';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { getWebEnv } from '@/lib/env';
import { PRICING_PLANS } from '@/lib/pricing-data';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title: 'Managed SOC, SIEM & SOAR Pricing in Naira',
  description:
    'Compare logClerk Naira plans—Essential (₦85k), Growth (₦240k), Managed (₦580k), and Enterprise—with AI token budgets, endpoints, and SOAR gating.',
  canonicalPath: '/pricing',
  keywords: [
    'managed SOC pricing Nigeria',
    'SIEM pricing in Naira',
    'Wazuh Cloud pricing vs logClerk',
    'Blumira pricing alternative Africa',
    'Huntress MDR pricing alternative Nigeria',
    'Troan Digital SOC pricing comparison',
    'affordable cybersecurity subscription SME Nigeria',
  ],
});

const COMPARISON_ROWS = [
  {
    feature: 'Monthly Naira Subscription',
    starter: '₦85,000 / mo',
    business: '₦240,000 / mo',
    professional: '₦580,000 / mo',
    enterprise: 'Custom Quotation',
  },
  {
    feature: 'Included Endpoint Allowance',
    starter: 'Up to 15 endpoints',
    business: 'Up to 50 endpoints',
    professional: 'Up to 150 endpoints',
    enterprise: '250+ (Custom quota)',
  },
  {
    feature: 'Effective Price per Endpoint (Full Capacity)',
    starter: '₦5,667 / endpoint',
    business: '₦4,800 / endpoint',
    professional: '₦3,867 / endpoint',
    enterprise: 'Volume tiered',
  },
  {
    feature: 'Fair-Use Monthly Log Ingestion',
    starter: '25 GB / month',
    business: '100 GB / month',
    professional: '250 GB / month',
    enterprise: '1 TB+ Dedicated Indexer',
  },
  {
    feature: 'Searchable Hot Incident Retention',
    starter: '30 Days searchable',
    business: '90 Days searchable',
    professional: '180 Days searchable',
    enterprise: '365+ Days custom',
  },
  {
    feature: 'Encrypted Cold Evidence Archive',
    starter: '90 Days cold archive',
    business: '180 Days cold archive',
    professional: '365 Days cold archive',
    enterprise: 'Multi-year custom S3',
  },
  {
    feature: 'Infrastructure Deployment Model',
    starter: 'Shared Managed Pool',
    business: 'Shared Managed Pool',
    professional: 'Shared Managed Pool',
    enterprise: 'Dedicated Single-Tenant Stack',
  },
  {
    feature: 'Automated Response & Approval Gate',
    starter: 'Low-impact notifications',
    business: '3-Tier Policy Engine + Approvals',
    professional: '3-Tier Policy Engine + Custom Policies',
    enterprise: 'Dedicated SOAR & Custom Playbooks',
  },
  {
    feature: 'Human SOC Analyst Coverage Hours',
    starter: 'Self-service automated',
    business: 'Self-service + Engineering Ticket Escalation',
    professional: 'Mon–Sat 08:00–20:00 WAT + Critical On-Call',
    enterprise: 'Agreed Contractual SLA & Dedicated Team',
  },
  {
    feature: 'Onboarding & Custom Integration Tuning',
    starter: 'Self-service guided tokens',
    business: 'Standard onboarding included',
    professional: 'Assisted workshop & policy tuning',
    enterprise: 'Scoped deployment & custom parser project',
  },
] as const;

export default function PricingPage(): React.JSX.Element {
  const env = getWebEnv();
  const baseSoc = env.NEXT_PUBLIC_SOC_CONSOLE_URL.replace(/\/$/, '');

  return (
    <div className="divide-y divide-[var(--border)]">
      <EditorialPageHero
        eyebrow="TRANSPARENT NAIRA PRICING"
        title="Predictable security tiers."
        highlight="Zero USD surprises."
        description="Every plan includes authenticated telemetry ingestion, TOTP Multi-Factor Authentication, tamper-evident audit logging, and Paystack billing—with clear operational boundaries between automated monitoring and analyst-assisted SOC."
        metaItems={[
          { label: 'Essential', value: '₦85,000 / mo · 15 Endpoints' },
          {
            label: 'Growth (Recommended)',
            value: '₦240,000 / mo · 50 Endpoints',
          },
          { label: 'Managed SOC', value: '₦580,000 / mo · 150 Endpoints' },
          { label: 'Enterprise', value: 'Dedicated Single-Tenant · 250+' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <Container className="space-y-10">
          {/* Explicit Distinction Between Automated Monitoring & Human-Assisted SOC */}
          <div className="grid gap-6 md:grid-cols-2">
            <SurfaceCard className="space-y-2 border-l-4 border-l-[var(--accent)]">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="text-sm font-semibold">
                  Automated Detection &amp; Policy SOAR (Essential &amp; Growth)
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Built for internal IT teams and MSPs. logClerk continuously
                collects endpoint logs, correlates suspicious activity into
                plain-English incidents, and runs pre-approved low/moderate
                response playbooks while routing high-impact containment to your
                approval queue.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2 border-l-4 border-l-[var(--success)]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--success)]" />
                <h2 className="text-sm font-semibold">
                  Analyst-Assisted Security Operations (Managed &amp;
                  Enterprise)
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Adds scheduled analyst-assisted incident reviews (Mon–Sat,
                08:00–20:00 WAT plus critical incident escalation), custom
                response policy tuning, and quarterly security posture reviews
                for teams that want expert guidance alongside automation.
              </p>
            </SurfaceCard>
          </div>

          {/* 4 Plan Cards */}
          <div className="grid gap-6 lg:grid-cols-4">
            {PRICING_PLANS.map((plan) => {
              const href =
                plan.ctaHrefType === 'contact_sales'
                  ? '/contact?type=DEDICATED_ENTERPRISE'
                  : `${baseSoc}/register?plan=${plan.id}`;

              return (
                <SurfaceCard
                  key={plan.id}
                  className={`flex flex-col justify-between space-y-6 ${
                    plan.highlighted
                      ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                      : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-lg font-semibold text-[var(--foreground)]">
                        {plan.name}
                      </h2>
                      {plan.highlighted && (
                        <StatusBadge variant="info">Recommended</StatusBadge>
                      )}
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {plan.tagline}
                    </p>

                    <div className="border-y border-[var(--border)] py-3.5 space-y-1">
                      <p className="font-mono text-xl font-semibold tabular-nums">
                        {plan.monthlyPriceNgn}
                      </p>
                      <p className="text-[11px] font-medium text-[var(--accent)]">
                        {plan.effectivePerEndpointNgn}
                      </p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">
                        {plan.annualBillingNote}
                      </p>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      <div>
                        <span className="font-semibold">Endpoints: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.endpointAllowance}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Fair-Use Data: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.fairUseIngestionAllowance}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Searchable: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.searchableRetention}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Cold Archive: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.archiveRetention}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Analyst Hours: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.analystCoverageHours}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Onboarding: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.onboardingTerms}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 border-t border-[var(--border)] pt-3 text-xs">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {plan.ctaHrefType === 'contact_sales' ? (
                    <Link
                      href={href}
                      className="inline-flex h-10 w-full items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-4 text-xs font-semibold text-[var(--foreground)] hover:opacity-90"
                    >
                      {plan.ctaLabel}
                    </Link>
                  ) : (
                    <a
                      href={href}
                      className={`inline-flex h-10 w-full items-center justify-center rounded-md px-4 text-xs font-semibold transition-opacity hover:opacity-90 ${
                        plan.highlighted
                          ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                          : 'border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]'
                      }`}
                    >
                      {plan.ctaLabel}
                    </a>
                  )}
                </SurfaceCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Commercial Definitions: Endpoint vs Log Source, Fair-Use Allowance, Searchable vs Archive Retention, Onboarding */}
      <section className="py-14 sm:py-20" aria-labelledby="definitions-heading">
        <Container className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Commercial Transparency
            </p>
            <h2
              id="definitions-heading"
              className="text-2xl font-semibold tracking-tight"
            >
              How we define endpoints, log volume, retention, and onboarding
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <SurfaceCard className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Cpu className="h-4 w-4 text-[var(--accent)]" />
                <span>1. What counts as an Endpoint vs. a Log Source?</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                One <strong>Endpoint</strong> is any single Windows or Linux
                server, virtual machine, or workstation running the logClerk
                security agent (1 server = 1 endpoint slot; 1 workstation = 1
                endpoint slot). High-volume network appliances (such as
                perimeter syslog collectors or Domain Controllers) are sized
                transparently during onboarding so you never face surprise unit
                reclassification.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Database className="h-4 w-4 text-[var(--accent)]" />
                <span>2. Fair-Use Log Ingestion Allowance</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Each tier includes a generous monthly fair-use ingestion
                allowance (25 GB on Essential, 100 GB on Growth, 250 GB on
                Managed). If a misconfigured application or noisy firewall spike
                pushes you toward 80% of your allowance, logClerk sends an
                automated threshold alert and helps you tune noisy rules before
                any overage fee or throttling is applied.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <HelpCircle className="h-4 w-4 text-[var(--accent)]" />
                <span>3. Searchable Retention vs. Encrypted Cold Archive</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                <strong>Searchable Retention</strong> (30 / 90 / 180 days) means
                incidents, alerts, and evidence are live-indexed and immediately
                queryable in your SOC dashboard.{' '}
                <strong>Cold Archive Retention</strong> (90 / 180 / 365 days)
                stores encrypted snapshot archives in S3/MinIO object storage
                that can be exported or restored for compliance audits.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Users className="h-4 w-4 text-[var(--accent)]" />
                <span>4. Standard vs. Advanced Paid Onboarding</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Standard guided onboarding (generating enrollment tokens and
                deploying Windows/Linux agents) is included free in every plan.
                For organizations requiring custom log decoders, complex network
                syslog routing, or bespoke automated response playbooks, we
                scope a transparent one-time onboarding package upfront.
              </p>
            </SurfaceCard>
          </div>
        </Container>
      </section>

      {/* Feature Comparison Table */}
      <section className="py-14 sm:py-20" aria-labelledby="comparison-heading">
        <Container className="space-y-6">
          <h2
            id="comparison-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            Complete Plan Feature &amp; Entitlement Matrix
          </h2>
          <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]">
                  <th className="p-3.5 font-semibold">Capability</th>
                  <th className="p-3.5 font-semibold">Essential (Starter)</th>
                  <th className="p-3.5 font-semibold">Growth (Business)</th>
                  <th className="p-3.5 font-semibold">
                    Managed (Professional)
                  </th>
                  <th className="p-3.5 font-semibold">Enterprise Dedicated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-3.5 font-medium text-[var(--foreground)]">
                      {row.feature}
                    </td>
                    <td className="p-3.5 text-[var(--muted-foreground)]">
                      {row.starter}
                    </td>
                    <td className="p-3.5 text-[var(--muted-foreground)]">
                      {row.business}
                    </td>
                    <td className="p-3.5 text-[var(--muted-foreground)]">
                      {row.professional}
                    </td>
                    <td className="p-3.5 text-[var(--muted-foreground)]">
                      {row.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      {/* Evidence Preservation on Expiry Note */}
      <section className="py-12">
        <Container>
          <SurfaceCard className="space-y-3 bg-[var(--surface-muted)]">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-sm font-semibold">
                Zero-Loss Forensic Evidence Preservation Policy
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
              If your subscription enters a past-due, cancelled, or expired
              state, logClerk pauses new endpoint enrollments after a grace
              period but <strong>never automatically deletes</strong> your
              historical security alerts, incidents, or audit logs during your
              retention window—allowing you to export your forensic evidence at
              any time.
            </p>
          </SurfaceCard>
        </Container>
      </section>
    </div>
  );
}
