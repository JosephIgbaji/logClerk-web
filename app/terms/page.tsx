import type { Metadata } from 'next';
import * as React from 'react';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Service & Managed Security Operations Agreement',
  description:
    'Terms governing the use of the logClerk Managed Security Operations (SIEM & SOAR) platform, endpoint agents, 3-tier SOAR automation policies, and Paystack subscription billing.',
  canonicalPath: '/terms',
  keywords: [
    'logClerk terms of service',
    'managed SOC subscription agreement Nigeria',
  ],
});

export default function TermsPage(): React.JSX.Element {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-4xl space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <StatusBadge variant="info">Legal Agreement</StatusBadge>
          <h1 className="text-3xl font-semibold tracking-tight">
            logClerk Terms of Service
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Effective Date: November 2026
          </p>
        </div>

        <div className="space-y-6">
          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              1. Authorized Endpoint Enrollment
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              You may only enroll servers, workstations, and infrastructure
              assets that your organization owns or is legally authorized to
              monitor. Enrollment tokens are confidential and scoped exclusively
              to your organization tenant.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              2. Automated Response &amp; Approval Responsibility
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              Customer administrators are responsible for configuring their
              organization&apos;s Response Policies and reviewing high-impact
              containment actions in the approval queue. logClerk executes only
              workflows authorized by your configured policies or explicit
              administrator approval.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              3. Subscriptions, Billing &amp; Usage Quotas
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              Subscriptions are billed in advance according to the selected plan
              tier via Paystack. Endpoint limits, ingestion quotas, and
              retention windows are enforced per tenant.
            </p>
          </SurfaceCard>
        </div>
      </Container>
    </section>
  );
}
