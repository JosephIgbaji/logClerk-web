import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title:
    'Security Architecture, 5-Layer Tenant Isolation & NDPA 2023 Data Protection',
  description:
    'Review logClerk’s end-to-end Wazuh SIEM and Shuffle SOAR architecture, 5-layer multi-tenant isolation model, tamper-evident audit logging, Nigeria Data Protection Act (NDPA 2023) technical safeguards, and vulnerability disclosure policy.',
  canonicalPath: '/security',
  keywords: [
    'NDPA 2023 cybersecurity compliance Nigeria',
    'multi-tenant SIEM security architecture',
    'tamper-evident security audit trail',
    'Wazuh and Shuffle SOAR security governance',
    'Approval-gated host containment',
  ],
});

export default function SecurityPage(): React.JSX.Element {
  return (
    <section className="py-14 sm:py-20">
      <Container className="max-w-4xl space-y-8">
        <div className="space-y-3 border-b border-[var(--border)] pb-6">
          <StatusBadge variant="info">Trust, Architecture &amp; Governance</StatusBadge>
          <h1 className="text-3xl font-semibold tracking-tight">
            logClerk Security Architecture &amp; Customer Trust Commitments
          </h1>
          <p className="text-sm text-[var(--muted-foreground)]">
            For a cybersecurity service, trust is part of the product. This page
            documents how logClerk isolates customer environments, protects
            telemetry in transit and at rest, governs automated containment, and
            supports your data protection obligations.
          </p>
        </div>

        {/* Simplified Architecture Diagram */}
        <SurfaceCard className="space-y-3 bg-[var(--surface-muted)] p-6">
          <h2 className="text-base font-semibold">
            1. Simplified End-to-End Security Architecture
          </h2>
          <pre className="overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-[11px] leading-relaxed text-[var(--foreground)]">
            {`[Customer Windows / Linux Endpoints & Syslog Sources]
        │  (TLS Encrypted Telemetry + Short-Lived Single-Use Enrollment Token)
        ▼
[Wazuh SIEM Manager & OpenSearch Indexer (Tenant Agent Group / Dedicated Pod)]
        │  (HMAC-SHA256 Signed Forwarder + 5-Minute Anti-Replay Nonce Window)
        ▼
[logClerk Control Plane API (api.logclerk.dev/v1)]
   ├── Resolves tenant strictly from trusted server-side infrastructure registry
   ├── Correlates raw alerts into tenant-scoped Incidents (TenantScopedRepository)
   ├── Evaluates 3-Tier Customer Response Policy (Low / Moderate / High Impact)
   └── Dispatches allowlisted Shuffle SOAR workflow (or holds for Human Approval)
        │
        ▼
[Customer SOC Portal (soc.logclerk.dev)] ──► TOTP MFA + Granular RBAC + PDF/CSV Reports`}
          </pre>
        </SurfaceCard>

        <div className="space-y-6">
          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              2. How Our 5-Layer Multi-Tenant Isolation Works
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              Every customer request and incoming security event passes through
              five verifiable isolation layers:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-xs text-[var(--muted-foreground)]">
              <li>
                <strong className="text-[var(--foreground)]">
                  Authenticated Membership Gate (`TenantGuard`):
                </strong>{' '}
                Verifies the user’s signed JWT and active organization
                membership before any controller executes.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">
                  Repository-Level Query Scoping (`TenantScopedRepository`):
                </strong>{' '}
                Every database read, write, update, and delete requires a
                verified `TenantContext` and overwrites any caller-supplied
                `tenantId`.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">
                  Trusted Infrastructure Agent &amp; Group Binding:
                </strong>{' '}
                During alert ingestion, logClerk resolves the tenant from
                server-side Wazuh agent/group bindings and ignores any external
                webhook payload `tenantId`.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">
                  Encrypted Vault Secret Namespaces:
                </strong>{' '}
                Integration and infrastructure credentials are stored as
                AES-256-GCM versioned secrets referenced via `vault://` URIs
                with cross-tenant access checks.
              </li>
              <li>
                <strong className="text-[var(--foreground)]">
                  Tenant-Bound Shuffle SOAR Execution Context:
                </strong>{' '}
                Workflow executions and signed webhook callbacks validate tenant
                ownership and idempotency keys before updating incident state.
              </li>
            </ol>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              3. Controlled Host Containment &amp; No Arbitrary Remote Shell
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              logClerk never permits customers or external webhooks to execute
              arbitrary shell commands on enrolled hosts. Only allowlisted
              Wazuh active-response commands (such as `firewall-drop`,
              `route-null`, `win_route-null`, and artifact quarantine on
              supported Windows and Linux agents) and allowlisted Shuffle
              workflows can run. High-impact containment actions always require
              explicit customer or SOC approval before dispatch.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              4. Tamper-Evident Audit Trail &amp; Encryption
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              All external connections enforce TLS 1.2/1.3 with HSTS preload.
              Security-sensitive events—authentication, MFA setup, role changes,
              endpoint enrollments, policy changes, high-impact approvals, and
              cross-tenant denial alerts—are written to an append-only
              tamper-evident audit ledger (`Object.freeze` records with zero
              update or delete endpoints) and backed up with SHA-256 integrity
              checksums.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              5. Nigeria Data Protection Act (NDPA 2023) &amp; Data Residency
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              logClerk implements technical safeguards aligned with the Nigeria
              Data Protection Act (NDPA 2023): data minimization (storing
              normalized triage metadata rather than raw personal files),
              explicit Data Processing Agreement (DPA) consent logging, user PII
              anonymization on erasure request, and zero-loss forensic evidence
              export on subscription expiry.{' '}
              <em>
                Note: Using logClerk supports your technical security and audit
                controls, but formal statutory compliance depends on your
                organization’s broader legal governance and licensed DPCO
                verification.
              </em>
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-2">
            <h2 className="text-base font-semibold">
              6. Incident Escalation &amp; Vulnerability Disclosure Policy
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              We welcome responsible security research. If you discover a
              vulnerability in any logClerk surface (`logclerk.dev`,
              `soc.logclerk.dev`, or `api.logclerk.dev`), please report it to{' '}
              <code className="font-mono font-semibold text-[var(--foreground)]">
                security@logclerk.dev
              </code>{' '}
              or submit a Technical Architecture &amp; Disclosure report via our{' '}
              <Link href="/contact" className="text-[var(--accent)] underline">
                contact form
              </Link>
              . We acknowledge receipt within 24 hours and publish remediation
              summaries for verified findings.
            </p>
          </SurfaceCard>

          <SurfaceCard className="space-y-3">
            <h2 className="text-base font-semibold">
              7. AI Governance, Prompt-Injection Defense &amp; Human Approval Gates
            </h2>
            <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
              AI-assisted triage, investigations, Copilot Q&amp;A, threat
              hunting, and response recommendations run through a fail-closed
              control plane—never giving language models direct database,
              Indexer API, host shell, Docker, or Vault credential access:
            </p>
            <ul className="space-y-1.5 text-sm text-[var(--muted-foreground)]">
              <li>
                •{' '}
                <strong className="text-[var(--foreground)]">
                  Allowlisted, Sealed Tool Execution:
                </strong>{' '}
                AI workflows may invoke only 9 strictly scoped read/advisory
                tools bound to a server-verified tenant context. Cross-tenant
                IDs and client-forged permission flags are rejected.
              </li>
              <li>
                •{' '}
                <strong className="text-[var(--foreground)]">
                  Telemetry Isolation &amp; Egress Redaction:
                </strong>{' '}
                Endpoint logs are wrapped inside{' '}
                <code className="font-mono text-xs text-[var(--foreground)]">
                  &lt;untrusted_telemetry&gt;
                </code>{' '}
                delimiters to neutralize prompt-injection strings, while API
                keys, Bearer tokens, private keys, and sensitive PII are
                scrubbed before model inference.
              </li>
              <li>
                •{' '}
                <strong className="text-[var(--foreground)]">
                  Human-Gated Containment &amp; Non-Mutating Evaluation:
                </strong>{' '}
                High-impact containment actions (such as endpoint isolation or
                account disablement) require explicit human approval and valid
                source evidence before Shuffle execution. Customer security logs
                are never used for shared model training without explicit
                written authorization, and Enterprise tenants may enforce
                private-hosted model routing.
              </li>
            </ul>
          </SurfaceCard>
        </div>
      </Container>
    </section>
  );
}
