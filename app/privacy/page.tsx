import type { Metadata } from 'next';
import * as React from 'react';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title:
    'Privacy Policy & Nigeria Data Protection Act (NDPA 2023) Governance',
  description:
    'How logClerk collects, processes, minimizes, and retains organizational and security telemetry data in alignment with the Nigeria Data Protection Act (NDPA 2023).',
  canonicalPath: '/privacy',
  keywords: [
    'NDPA 2023 privacy policy Nigeria',
    'cybersecurity telemetry data protection',
    'logClerk data processing agreement',
  ],
});

export default function PrivacyPage(): React.JSX.Element {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-4xl space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <StatusBadge variant="info">Privacy &amp; Data Protection</StatusBadge>
          <h1 className="text-3xl font-semibold tracking-tight">
            Privacy Policy &amp; Data Protection Governance
          </h1>
          <p className="text-xs text-[var(--muted-foreground)]">
            Last Updated: November 2026
          </p>
        </div>

        <div className="space-y-6">
          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              1. Data Minimization &amp; Separation
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              logClerk separates business metadata from raw security event
              streams. Our primary application database (MongoDB) stores account
              profiles, organization memberships, subscription records, and
              normalized alert/incident metadata—never unnecessary raw sensitive
              payloads or plaintext credentials.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              2. Purpose of Processing
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              We process endpoint telemetry, IP addresses, hostnames, and
              authentication events strictly to provide security monitoring,
              threat detection, incident correlation, and customer-authorized
              automated response for your organization.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              3. Retention, Export &amp; Subscription Expiry
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              Security alerts, incident timelines, and generated reports are
              retained according to your subscription plan (30, 90, 180, or
              365+ days). When a subscription expires, logClerk does not
              immediately delete customer security evidence; administrators are
              provided a controlled retention and export window to download
              their historical reports and audit records.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              4. Nigeria Data Protection Act (NDPA) Alignment
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              logClerk supports data subject and customer organization rights to
              access, rectify, export, and request controlled deletion of
              personal and organizational data, subject to mandatory security
              audit log integrity requirements.
            </p>
          </SurfaceCard>
        </div>
      </Container>
    </section>
  );
}
