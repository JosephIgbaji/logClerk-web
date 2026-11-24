import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  FileText,
  Layers,
  Lock,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title:
    'MSP & IT Service Provider Cybersecurity Partner Programme (Multi-Tenant SOC)',
  description:
    'Security operations for Nigerian and African MSPs and IT consultants. Deliver multi-tenant SIEM & SOAR monitoring, isolated client dashboards, and co-branded monthly executive PDF security reports—an African Naira alternative to Huntress for MSPs.',
  canonicalPath: '/partners',
  keywords: [
    'MSP cybersecurity partner program Nigeria',
    'multi-tenant SIEM for IT service providers Africa',
    'Huntress MSP alternative Nigeria',
    'white label SOC reports for IT consultants',
    'managed security services provider MSSP platform Africa',
  ],
});

const PARTNER_CAPABILITIES = [
  {
    title: 'Multi-Customer Workspace Management',
    description:
      'Switch seamlessly across multiple client organizations from a single MFA-verified partner account using our explicit tenant context switcher.',
    icon: Layers,
  },
  {
    title: 'Strict Client Data Isolation',
    description:
      'Every client organization gets its own isolated tenant boundary, enrollment tokens, and RBAC roles. One client can never see another client’s alerts or endpoints.',
    icon: Lock,
  },
  {
    title: 'Co-Branded Monthly Executive Reports',
    description:
      'Generate clear, non-technical PDF and CSV security posture summaries every month to demonstrate ongoing value to your retainer clients.',
    icon: FileText,
  },
  {
    title: 'Controlled Approval Gates',
    description:
      'Configure low-risk enrichment to run automatically while routing high-impact server isolation or account actions to your engineering team or the client owner.',
    icon: ShieldCheck,
  },
  {
    title: 'Rapid Windows & Linux Onboarding',
    description:
      'Deploy agents across client fleets in minutes using dynamically generated PowerShell and Bash scripts bound to short-lived single-use credentials.',
    icon: Building2,
  },
  {
    title: 'Predictable Partner Naira Margin',
    description:
      'Volume partner pricing in Naira (NGN) allows you to bundle managed security monitoring directly into your existing monthly IT support contracts.',
    icon: Users,
  },
] as const;

export default function PartnersPage(): React.JSX.Element {
  return (
    <div className="divide-y divide-[var(--border)]">
      <section className="py-14 sm:py-20">
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-4">
            <StatusBadge variant="info">
              MSP &amp; IT Service Provider Programme
            </StatusBadge>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
              Security operations for the IT providers who protect businesses.
            </h1>
            <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
              Many Nigerian and African SMEs do not have an internal security
              team—they rely on you to manage their servers, networks, and
              workstations. logClerk lets you add continuous threat detection,
              guided incident response, and monthly executive reporting to your
              managed IT services without building your own 24/7 SOC.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact?type=MSP_PARTNER"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--primary)] px-6 text-xs font-semibold text-[var(--primary-foreground)]"
              >
                Apply for the Partner Programme
              </Link>
              <Link
                href="/pricing"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 text-xs font-semibold text-[var(--foreground)]"
              >
                Review Base Naira Tiers
              </Link>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNER_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <SurfaceCard key={cap.title} className="space-y-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="text-base font-semibold text-[var(--foreground)]">
                    {cap.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {cap.description}
                  </p>
                </SurfaceCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* How Partner Multi-Tenancy Works */}
      <section className="py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-12 items-center">
          <div className="space-y-4 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Built-In Multi-Tenant Governance
            </p>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Manage 20 client organizations without ever mixing their data
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              Unlike shared spreadsheet trackers or makeshift open-source
              dashboards, logClerk’s control plane was architected from Day 1
              for multi-organization memberships:
            </p>
            <ul className="space-y-2.5 text-xs text-[var(--foreground)]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                <span>
                  <strong>Partner Engineer Memberships:</strong> Your engineers
                  hold explicit role assignments per client organization—and a
                  partner can never access another partner’s customers.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                <span>
                  <strong>Client Read-Only or Approval Access:</strong> Invite
                  your client’s Managing Director or IT Lead as an{' '}
                  <code className="font-mono">AUDITOR</code> or{' '}
                  <code className="font-mono">TENANT_OWNER</code> so they can
                  view reports and approve high-impact containment.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                <span>
                  <strong>Tamper-Evident Audit Trail:</strong> Every action
                  taken by your engineers inside a client workspace is logged
                  with actor identity, role, and timestamp.
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <SurfaceCard className="space-y-4 p-6">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <div>
                  <p className="text-xs font-semibold">
                    Illustrative Partner Client Roster
                  </p>
                  <p className="text-[11px] text-[var(--muted-foreground)]">
                    Demonstration view of isolated client workspaces
                  </p>
                </div>
                <StatusBadge variant="neutral">Demo Preview</StatusBadge>
              </div>
              <div className="space-y-2.5 text-xs">
                {[
                  {
                    client: 'Lagos Logistics & Freight Ltd',
                    endpoints: '28 / 50 endpoints online',
                    plan: 'Growth (Shared Pool)',
                    status: '0 Open Critical Incidents',
                  },
                  {
                    client: 'Crestview Microfinance Bank',
                    endpoints: '44 / 50 endpoints online',
                    plan: 'Managed (Analyst-Assisted)',
                    status: '1 Tier-3 Containment Awaiting Approval',
                  },
                  {
                    client: 'St. Jude Secondary School Campus',
                    endpoints: '14 / 15 endpoints online',
                    plan: 'Essential (Shared Pool)',
                    status: 'Monthly PDF Report Ready',
                  },
                ].map((row) => (
                  <div
                    key={row.client}
                    className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold text-[var(--foreground)]">
                        {row.client}
                      </p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">
                        {row.plan} • {row.endpoints}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] font-medium text-[var(--accent)]">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </SurfaceCard>
          </div>
        </Container>
      </section>
    </div>
  );
}
