import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Landmark,
  Layers,
} from 'lucide-react';
import { EditorialPageHero } from '@/components/editorial-page-hero';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { getWebEnv } from '@/lib/env';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title: 'Managed SOC & AI Security Solutions by Industry',
  description:
    'Managed SIEM, AI Security Copilot, and approval-gated SOAR built for SMEs, SaaS & FinTech teams, financial institutions, schools, and enterprises.',
  canonicalPath: '/solutions',
  keywords: [
    'fintech cybersecurity compliance Nigeria',
    'microfinance bank SOC monitoring Nigeria',
    'SME ransomware and brute force protection Africa',
    'university and school network security monitoring',
    'dedicated single-tenant SIEM enterprise deployment',
  ],
});

const SOLUTIONS_LIST = [
  {
    id: 'small-businesses',
    title: 'Small & Medium Businesses',
    badge: 'Shared Managed Infrastructure',
    icon: Building2,
    challenge:
      'SMEs face the same automated ransomware, phishing, and credential brute-force attacks as large corporations, but lack the budget to hire internal SIEM engineers.',
    solution:
      'logClerk provides an instant, multi-tenant managed SIEM, AI investigation, and SOAR platform. Enroll Windows and Linux endpoints in minutes using short-lived tokens and receive clear email notifications and monthly executive summaries.',
    capabilities: [
      'Guided Windows & Linux agent enrollment without manual SIEM server setup',
      'Automated brute-force, unauthorized file change detection & AI alert triage',
      'Predictable NGN subscription billing via Paystack',
      'Deterministic 8-dimension posture baseline & monthly PDF security summaries',
    ],
  },
  {
    id: 'technology-companies',
    title: 'Technology & SaaS Companies',
    badge: 'Shared or Dedicated Infrastructure',
    icon: Cpu,
    challenge:
      'Engineering organizations manage dynamic Linux servers, cloud VMs, and developer endpoints where unpatched packages or unauthorized SSH/file changes can expose customer data.',
    solution:
      'logClerk monitors SSH authentication logs, sudo escalations, critical file integrity (FIM), and installed package CVEs across Linux and Windows fleets, correlating related alerts into actionable incidents.',
    capabilities: [
      'Linux & Windows file integrity monitoring (FIM) on critical configuration paths',
      'Package vulnerability (CVE) inventory & AI Security Analyst investigations',
      'Tenant-scoped AI Security Copilot & bounded natural-language Threat Hunting',
      '3-tier SOAR automation & policy-gated AI response recommendations with human approval',
    ],
  },
  {
    id: 'financial-services',
    title: 'Financial & Professional Services',
    badge: 'High-Isolation & Audit Governance',
    icon: Landmark,
    challenge:
      'Fintechs, microfinance institutions, law firms, and accounting practices require strict access governance, separation of duties, and verifiable audit trails for internal and external reviews.',
    solution:
      'logClerk enforces TOTP Multi-Factor Authentication, granular permission checks, and an append-only audit trail recording every login, role change, policy update, and incident containment action.',
    capabilities: [
      'Immutable AuditLog & ai_decision_audit_logs for administrative and AI recommendations',
      'Dedicated Auditor role with read-only access to reports, posture trends, and audit logs',
      'Mandatory human approval workflow before high-impact endpoint isolation or response actions',
      'Downloadable PDF, CSV, JSON, and Markdown incident, posture, and threat-hunt reports',
    ],
  },
  {
    id: 'education',
    title: 'Educational Institutions',
    badge: 'Endpoint Group Segmentation',
    icon: GraduationCap,
    challenge:
      'Universities and schools operate diverse networks spanning administrative registries, finance workstations, and campus servers with limited central security staffing.',
    solution:
      'Organize endpoints into logical groups (e.g., Registry, Finance, Campus Servers), track online/offline agent health, and isolate brute-force or malware alerts before they spread across campus networks.',
    capabilities: [
      'Logical Endpoint Group segmentation by department or campus role',
      'Centralized alert filtering by severity, hostname, and rule category',
      'Automated email alerts when critical servers disconnect',
      'Structured incident notes and timeline tracking for IT administrators',
    ],
  },
  {
    id: 'enterprise',
    title: 'Enterprise Organizations',
    badge: 'Dedicated Single-Tenant Security Pod',
    icon: Layers,
    challenge:
      'Large enterprises and regulated institutions require dedicated SIEM/SOAR compute, isolated data indexes, and custom retention policies without losing the usability of a modern SaaS control plane.',
    solution:
      'logClerk provisions dedicated single-tenant SIEM, isolated telemetry indexes, and SOAR automation pods mapped exclusively to your organization, managed seamlessly through the centralized logClerk control plane.',
    capabilities: [
      'Dedicated single-tenant SIEM, isolated telemetry index & SOAR instances',
      'Private-hosted AI model routing (RESTRICTED_PRIVATE_ONLY) & zero unconsented shared training',
      'Managed SOC Analyst workspace support with fully audited support access & AI evaluation gates',
      'Custom endpoint allowances, log retention windows, and private network connectivity',
    ],
  },
] as const;

export default function SolutionsPage(): React.JSX.Element {
  const env = getWebEnv();
  const baseSoc = env.NEXT_PUBLIC_SOC_CONSOLE_URL.replace(/\/$/, '');

  return (
    <div className="divide-y divide-[var(--border)]">
      <EditorialPageHero
        eyebrow="INDUSTRY SOLUTIONS"
        title="Security operations adapted to"
        highlight="your operational model."
        description="Whether you protect 10 workstations in a growing SME or 500 servers across a regulated financial institution, logClerk delivers the right isolation, AI triage, and approval-gated response tier."
        metaItems={[
          { label: 'SMEs & Retail', value: 'Instant Managed SIEM' },
          { label: 'FinTech & SaaS', value: 'FIM + CVE + AI Copilot' },
          { label: 'Financial Services', value: 'Audit Ledger + NDPA' },
          { label: 'Regulated Enterprise', value: 'Dedicated Single-Tenant' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <Container className="space-y-8">
          {SOLUTIONS_LIST.map((item) => {
            const Icon = item.icon;
            return (
              <SurfaceCard
                key={item.id}
                id={item.id}
                className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12"
              >
                <div className="space-y-3 lg:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <StatusBadge variant="neutral">{item.badge}</StatusBadge>
                  </div>
                  <h2 className="text-xl font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    <strong className="text-[var(--foreground)]">
                      The Challenge:{' '}
                    </strong>
                    {item.challenge}
                  </p>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <p className="text-sm leading-relaxed text-[var(--foreground)]">
                    {item.solution}
                  </p>
                  <ul className="grid gap-2.5 sm:grid-cols-2 text-xs">
                    {item.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`${baseSoc}/register`}
                      className="inline-flex h-9 items-center justify-center rounded-md bg-[var(--primary)] px-4 text-xs font-semibold text-[var(--primary-foreground)]"
                    >
                      Deploy for {item.title}
                    </a>
                    <Link
                      href="/contact"
                      className="inline-flex h-9 items-center justify-center rounded-md border border-[var(--border)] px-4 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--surface-muted)]"
                    >
                      Speak with Architecture Team
                    </Link>
                  </div>
                </div>
              </SurfaceCard>
            );
          })}
        </Container>
      </section>
    </div>
  );
}
