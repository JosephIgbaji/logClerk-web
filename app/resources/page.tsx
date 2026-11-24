import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import { BookOpen, Code2, FileCheck2, Shield, Terminal } from 'lucide-react';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title:
    'Cybersecurity Guides, SIEM/SOAR Playbooks & OpenAPI v1 Developer Resources',
  description:
    'Technical guides, Windows & Linux Wazuh agent onboarding playbooks, Shuffle SOAR 3-tier response policy blueprints, and OpenAPI 3.1 REST API references for logClerk.',
  canonicalPath: '/resources',
  keywords: [
    'Wazuh agent installation guide Windows Linux',
    'Shuffle SOAR incident response playbooks',
    'cybersecurity posture report template',
    'SIEM REST API documentation',
  ],
});

const RESOURCE_CARDS = [
  {
    title: 'Getting Started & Onboarding Guide',
    category: 'Onboarding',
    description:
      'Step-by-step instructions to create your organization, configure MFA, and enroll your first Windows or Linux endpoints.',
    href: '/docs/getting-started',
    icon: BookOpen,
  },
  {
    title: 'Windows & Linux Agent Installation',
    category: 'Endpoint Engineering',
    description:
      'Reference guides for short-lived enrollment tokens, service verification, and connectivity troubleshooting.',
    href: '/docs/endpoint-installation',
    icon: Terminal,
  },
  {
    title: 'REST API v1 & OpenAPI 3.1 Contract',
    category: 'Developer API',
    description:
      'Standard request headers, correlation IDs, pagination envelopes, error codes, and webhook signature verification.',
    href: '/docs/api-documentation',
    icon: Code2,
  },
  {
    title: '3-Tier SOAR Response Policy Architecture',
    category: 'Automation & SOAR',
    description:
      'How logClerk classifies Low, Moderate, and High-impact Shuffle SOAR playbooks and enforces mandatory human approval.',
    href: '/docs/automated-response',
    icon: Shield,
  },
  {
    title: 'Security & Multi-Tenant Isolation Model',
    category: 'Trust & Governance',
    description:
      'Deep dive into our 5-layer defense-in-depth tenancy model, Vault secret references, and data minimization practices.',
    href: '/security',
    icon: FileCheck2,
  },
] as const;

export default function ResourcesPage(): React.JSX.Element {
  return (
    <section className="py-14 sm:py-20">
      <Container className="space-y-10">
        <div className="max-w-3xl space-y-3">
          <StatusBadge variant="info">Resources &amp; Reference</StatusBadge>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Technical guides, architecture blueprints, and operational references
          </h1>
          <p className="text-base text-[var(--muted-foreground)]">
            Explore documentation and architectural specifications for IT
            administrators, security managers, and developers integrating with
            logClerk.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RESOURCE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <SurfaceCard
                key={card.title}
                className="flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <StatusBadge variant="neutral">{card.category}</StatusBadge>
                    <Icon
                      className="h-4 w-4 text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-base font-semibold text-[var(--foreground)]">
                    {card.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {card.description}
                  </p>
                </div>
                <Link
                  href={card.href}
                  className="text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  Open Resource →
                </Link>
              </SurfaceCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
