import type { Metadata } from 'next';
import * as React from 'react';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';

export const metadata: Metadata = {
  title: 'Security Architecture & Trust',
  description:
    'How logClerk enforces multi-tenant isolation, Vault secrets management, TOTP MFA, 3-tier SOAR approval governance, and immutable audit logging.',
  alternates: {
    canonical: '/security',
  },
};

export default function SecurityPage(): React.JSX.Element {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-4xl space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <StatusBadge variant="info">Trust &amp; Security</StatusBadge>
          <h1 className="text-3xl font-semibold tracking-tight">
            logClerk Security Architecture &amp; Trust Boundaries
          </h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            logClerk is designed from the ground up with defense-in-depth
            multi-tenancy, least-privilege execution, and transparent
            operational governance.
          </p>
        </div>

        <div className="space-y-6">
          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              1. Strict Separation of Control Plane and Security Engines
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              The public website (logclerk.dev), authenticated SOC console
              (soc.logclerk.dev), and backend API (api.logclerk.dev) operate as
              independent applications. Browser clients never connect directly
              to Wazuh Manager, Wazuh Indexer, Shuffle SOAR, MongoDB, Redis, or
              RabbitMQ.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              2. Five-Layer Multi-Tenant Isolation
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              Tenant context is never trusted from unauthenticated payloads.
              Every operation is verified across five layers: (1) Authenticated
              membership verification in TenantGuard, (2) Mandatory
              TenantScopedRepository query filtering, (3) Unique per-tenant
              Wazuh agent groups and enrollment tokens, (4) Per-tenant indexer
              and Vault secret references, and (5) Signed tenant context in
              Shuffle SOAR workflow executions.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              3. Controlled SOAR Automation &amp; No Arbitrary Remote Shell
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              logClerk prohibits arbitrary customer-controlled remote shell
              execution. Automated response actions are governed by a 3-tier
              policy engine where high-impact actions (such as host isolation or
              account disablement) require explicit authorization and approval.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              4. Encryption, Secrets Management &amp; Immutable Audit Trails
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              All network traffic is encrypted via TLS. Plaintext secrets are
              never stored in MongoDB or source control; infrastructure
              credentials are referenced via dedicated Vault paths. Every
              security-sensitive activity—login attempts, MFA changes, role
              updates, endpoint enrollments, policy modifications, and SOAR
              executions—is recorded in an append-only AuditLog.
            </p>
          </SurfaceCard>
        </div>
      </Container>
    </section>
  );
}
