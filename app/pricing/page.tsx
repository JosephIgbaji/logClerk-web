import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import { CheckCircle2, HelpCircle, ShieldCheck, Cpu } from 'lucide-react';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { getWebEnv } from '@/lib/env';
import { PRICING_PLANS } from '@/lib/pricing-data';

export const metadata: Metadata = {
  title: 'Pricing & Subscription Plans',
  description:
    'Transparent subscription plans for logClerk Managed SIEM and SOAR. Compare endpoint allowances, retention policies, shared vs. dedicated infrastructure, and SOC support levels.',
  alternates: {
    canonical: '/pricing',
  },
};

const COMPARISON_ROWS = [
  {
    feature: 'Included Endpoint Allowance',
    starter: 'Up to 15 endpoints',
    business: 'Up to 50 endpoints',
    professional: 'Up to 150 endpoints',
    enterprise: '250+ (Custom quota)',
  },
  {
    feature: 'Supported Operating Systems',
    starter: 'Windows & Linux',
    business: 'Windows & Linux',
    professional: 'Windows & Linux',
    enterprise: 'Windows, Linux & Custom Sources',
  },
  {
    feature: 'Infrastructure Deployment Model',
    starter: 'Shared Managed Pool',
    business: 'Shared Managed Pool',
    professional: 'Shared Managed Pool',
    enterprise: 'Dedicated Single-Tenant Pod',
  },
  {
    feature: 'Alert & Incident Metadata Retention',
    starter: '30 Days',
    business: '90 Days',
    professional: '180 Days',
    enterprise: '365+ Days (Custom)',
  },
  {
    feature: 'Wazuh SIEM Log & FIM Detection',
    starter: 'Included',
    business: 'Included',
    professional: 'Included',
    enterprise: 'Dedicated Manager & Indexer',
  },
  {
    feature: 'Shuffle SOAR Automated Playbooks',
    starter: 'Low-impact notifications',
    business: '3-Tier Policy Engine + Approvals',
    professional: '3-Tier Policy Engine + Custom Thresholds',
    enterprise: 'Dedicated Shuffle Instance & Custom Workflows',
  },
  {
    feature: 'Human-Managed SOC Analyst Review',
    starter: 'Self-service automated',
    business: 'Self-service automated',
    professional: 'Included (Escalation & Triage)',
    enterprise: 'Dedicated SOC Analyst Coverage',
  },
  {
    feature: 'PDF & CSV Compliance Reporting',
    starter: 'Monthly summaries',
    business: 'On-demand & Monthly',
    professional: 'On-demand, Monthly & Evidence Exports',
    enterprise: 'Custom Executive & Audit Exports',
  },
  {
    feature: 'Support Level',
    starter: 'Standard Email (Business Hours)',
    business: 'Priority Email & Ticket',
    professional: '24/7 Critical Incident Escalation',
    enterprise: 'Dedicated Engineering Channel',
  },
] as const;

export default function PricingPage(): React.JSX.Element {
  const env = getWebEnv();
  const baseSoc = env.NEXT_PUBLIC_SOC_CONSOLE_URL.replace(/\/$/, '');

  return (
    <div className="divide-y divide-[var(--border)]">
      <section className="py-14 sm:py-20">
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <StatusBadge variant="info">Subscription Plans</StatusBadge>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Transparent cybersecurity pricing built for predictable scaling
            </h1>
            <p className="text-base text-[var(--muted-foreground)]">
              Every plan includes authenticated Wazuh SIEM alert ingestion,
              tenant-isolated dashboards, TOTP Multi-Factor Authentication, and
              immutable audit logging. Payments are processed securely via
              Paystack.
            </p>
          </div>

          {/* Explicit Distinction Between Automated Monitoring & Human-Managed SOC */}
          <div className="grid gap-6 md:grid-cols-2">
            <SurfaceCard className="space-y-2 border-l-4 border-l-[var(--accent)]">
              <div className="flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[var(--accent)]" />
                <h2 className="text-sm font-semibold">
                  Automated Monitoring &amp; Policy SOAR (Starter &amp; Business)
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Designed for internal IT and security teams. logClerk automates
                endpoint log collection, threat correlation, and policy-driven
                Shuffle SOAR workflows while your team reviews alerts and
                approves high-impact containment actions in the SOC console.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2 border-l-4 border-l-[var(--success)]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--success)]" />
                <h2 className="text-sm font-semibold">
                  Human-Managed SOC Analyst Services (Professional &amp; Enterprise)
                </h2>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Combines full automated SIEM/SOAR orchestration with human SOC
                analysts who investigate high-severity incidents across your
                queue, provide contextual remediation guidance, and escalate
                verified threats to your administrators.
              </p>
            </SurfaceCard>
          </div>

          {/* 4 Plan Cards */}
          <div className="grid gap-6 lg:grid-cols-4">
            {PRICING_PLANS.map((plan) => {
              const href =
                plan.ctaHrefType === 'contact_sales'
                  ? '/contact?subject=Enterprise%20Deployment'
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

                    <div className="border-y border-[var(--border)] py-3.5">
                      <p className="font-mono text-xl font-semibold tabular-nums">
                        {plan.monthlyPriceNgn}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">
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
                        <span className="font-semibold">Retention: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.retentionPolicy}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Infrastructure: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.deploymentModel}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Operations: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.monitoringModel}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold">Support: </span>
                        <span className="text-[var(--muted-foreground)]">
                          {plan.supportLevel}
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

      {/* Feature Comparison Table */}
      <section className="py-14 sm:py-20" aria-labelledby="comparison-heading">
        <Container className="space-y-6">
          <h2
            id="comparison-heading"
            className="text-2xl font-semibold tracking-tight"
          >
            Plan Feature &amp; Entitlement Matrix
          </h2>
          <div className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]">
                  <th className="p-3.5 font-semibold">Capability</th>
                  <th className="p-3.5 font-semibold">Starter</th>
                  <th className="p-3.5 font-semibold">Business</th>
                  <th className="p-3.5 font-semibold">Professional</th>
                  <th className="p-3.5 font-semibold">Enterprise</th>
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

      {/* Subscription & Retention Governance Note */}
      <section className="py-12">
        <Container>
          <SurfaceCard className="space-y-3 bg-[var(--surface-muted)]">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-[var(--accent)]" />
              <h2 className="text-sm font-semibold">
                Subscription Enforcement &amp; Data Retention Policy
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
              Endpoint allowances and retention windows are enforced by the
              logClerk backend control plane. If a subscription enters a past-due
              or expired state, logClerk applies a controlled grace period and
              does not immediately destroy existing customer security evidence,
              allowing administrators to export reports and incident records.
            </p>
          </SurfaceCard>
        </Container>
      </section>
    </div>
  );
}
