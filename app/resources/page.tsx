import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import { BookOpen, Code2, FileCheck2, Shield, Terminal } from 'lucide-react';
import { EditorialPageHero } from '@/components/editorial-page-hero';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cybersecurity Guides & OpenAPI Resources',
  description:
    'Technical guides, Windows & Linux agent onboarding playbooks, 3-tier SOAR response blueprints, and OpenAPI 3.1 REST API references for logClerk.',
  canonicalPath: '/resources',
  keywords: [
    'endpoint security agent installation guide Windows Linux',
    '3-tier SOAR incident response playbooks',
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
      'How logClerk classifies Low, Moderate, and High-impact SOAR playbooks and enforces mandatory human approval.',
    href: '/docs/automated-response',
    icon: Shield,
  },
  {
    title: 'Security & Multi-Tenant Isolation Model',
    category: 'Trust & Governance',
    description:
      'Deep dive into our 5-layer defense-in-depth tenancy model, KMS secret isolation, and data minimization practices.',
    href: '/security',
    icon: FileCheck2,
  },
] as const;

export default function ResourcesPage(): React.JSX.Element {
  return (
    <div>
      <EditorialPageHero
        eyebrow="RESOURCES & REFERENCE"
        title="Technical guides, blueprints &"
        highlight="operational references."
        description="Explore documentation, onboarding playbooks, 3-tier SOAR architecture blueprints, and OpenAPI 3.1 contracts for IT administrators, security managers, and developers."
        metaItems={[
          { label: 'Documentation', value: '17 Operator Guides' },
          { label: 'REST API', value: 'OpenAPI 3.1 (/v1)' },
          { label: 'SOAR Model', value: '3-Tier Approval Gates' },
          { label: 'Trust Model', value: '5-Layer Isolation' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <Container className="space-y-10">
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
                      <StatusBadge variant="neutral">
                        {card.category}
                      </StatusBadge>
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
    </div>
  );
}
