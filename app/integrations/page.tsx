import type { Metadata } from 'next';
import * as React from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Cloud,
  Cpu,
  KeyRound,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { EditorialPageHero } from '@/components/editorial-page-hero';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { buildPageMetadata } from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title: 'SIEM & SOAR Integrations & Telemetry Sources',
  description:
    'See what logClerk monitors across Windows, Linux, Active Directory, Proxmox VE, Syslog, FortiGate firewalls, Microsoft 365, and cloud audit logs.',
  canonicalPath: '/integrations',
  keywords: [
    'FortiGate SIEM integration Nigeria',
    'Active Directory security monitoring Africa',
    'Microsoft 365 Entra ID SIEM monitoring',
    'Proxmox VE security log monitoring',
    'Windows Server and Ubuntu security agent monitoring',
    'Cisco ASA syslog threat detection',
  ],
});

export type IntegrationAvailability =
  | 'AVAILABLE_NOW'
  | 'IN_DEVELOPMENT'
  | 'PLANNED';

export interface IntegrationEntry {
  name: string;
  category:
    | 'Endpoints & Servers'
    | 'Network & Firewalls'
    | 'Identity & Productivity'
    | 'Infrastructure & Virtualization'
    | 'Cloud Audit Telemetry';
  status: IntegrationAvailability;
  mechanism: string;
  detectionsSummary: string;
}

export const INTEGRATIONS_CATALOG: IntegrationEntry[] = [
  {
    name: 'Ubuntu, Debian & RHEL Linux Servers',
    category: 'Endpoints & Servers',
    status: 'AVAILABLE_NOW',
    mechanism: 'Linux Agent (DEB/RPM) + Short-Lived Enrollment Token',
    detectionsSummary:
      'SSH brute-force detection, sudo/PAM privilege escalation, file integrity monitoring (/etc, /bin), CVE package scanning, and CIS benchmark auditing.',
  },
  {
    name: 'Microsoft Windows Server & Windows 11/10',
    category: 'Endpoints & Servers',
    status: 'AVAILABLE_NOW',
    mechanism: 'Windows Agent (MSI) + PowerShell Enrollment',
    detectionsSummary:
      'Windows Security EventChannel (4624/4625 logon failures, 4672 admin logon), registry & system file integrity, service creation, and software vulnerability inventory.',
  },
  {
    name: 'Proxmox VE & Linux KVM Hosts',
    category: 'Infrastructure & Virtualization',
    status: 'AVAILABLE_NOW',
    mechanism: 'Host Agent & Syslog Ingestion',
    detectionsSummary:
      'Hypervisor SSH/Web UI authentication events, cluster configuration integrity, and host package vulnerability monitoring.',
  },
  {
    name: 'Standard RFC 5424 Syslog Forwarder',
    category: 'Network & Firewalls',
    status: 'AVAILABLE_NOW',
    mechanism: 'Encrypted TLS Syslog Collector Bridge',
    detectionsSummary:
      'Ingests structured authentication and perimeter deny events from standards-compliant Linux and network appliances.',
  },
  {
    name: 'Fortinet FortiGate Firewalls (FortiOS)',
    category: 'Network & Firewalls',
    status: 'IN_DEVELOPMENT',
    mechanism: 'Syslog / FortiOS Log Forwarding Collector',
    detectionsSummary:
      'SSL-VPN authentication failures, IPS signature triggers, administrative configuration changes, and anomalous outbound traffic spikes.',
  },
  {
    name: 'Cisco ASA & Firepower Threat Defense',
    category: 'Network & Firewalls',
    status: 'IN_DEVELOPMENT',
    mechanism: 'Syslog Collector & Structured Firewall Ruleset',
    detectionsSummary:
      'AnyConnect VPN brute-force attempts, ACL deny floods, and privilege level changes.',
  },
  {
    name: 'Microsoft 365 & Microsoft Entra ID (Azure AD)',
    category: 'Identity & Productivity',
    status: 'IN_DEVELOPMENT',
    mechanism: 'Microsoft Graph Security & Audit Log API Connector',
    detectionsSummary:
      'Impossible-travel sign-ins, MFA fatigue attacks, mailbox forwarding rule creation, and privileged role assignments.',
  },
  {
    name: 'Active Directory Domain Controllers',
    category: 'Identity & Productivity',
    status: 'AVAILABLE_NOW',
    mechanism: 'Windows Server Domain Controller Agent',
    detectionsSummary:
      'Kerberoasting indicators, Domain Admin group modifications, account lockouts, and brute-force authentication bursts.',
  },
  {
    name: 'VMware ESXi & vCenter Server',
    category: 'Infrastructure & Virtualization',
    status: 'IN_DEVELOPMENT',
    mechanism: 'Remote Syslog Integration',
    detectionsSummary:
      'Root shell access, datastore modifications, and unauthorized VM snapshot or configuration changes.',
  },
  {
    name: 'AWS CloudTrail & GuardDuty',
    category: 'Cloud Audit Telemetry',
    status: 'PLANNED',
    mechanism: 'S3 / CloudWatch Log Pull Connector',
    detectionsSummary:
      'IAM root account usage, security group wide-open exposures, S3 bucket policy changes, and access key anomalies.',
  },
  {
    name: 'Microsoft Azure Activity & Google Cloud Audit Logs',
    category: 'Cloud Audit Telemetry',
    status: 'PLANNED',
    mechanism: 'Event Hub / PubSub Log Ingestion',
    detectionsSummary:
      'Control-plane resource modifications, service principal credential creation, and firewall rule changes.',
  },
];

function statusBadgeFor(status: IntegrationAvailability) {
  if (status === 'AVAILABLE_NOW') {
    return <StatusBadge variant="success">Available Now</StatusBadge>;
  }
  if (status === 'IN_DEVELOPMENT') {
    return <StatusBadge variant="info">In Development</StatusBadge>;
  }
  return <StatusBadge variant="neutral">Planned</StatusBadge>;
}

export default function IntegrationsPage(): React.JSX.Element {
  return (
    <div className="divide-y divide-[var(--border)]">
      <EditorialPageHero
        eyebrow="VISIBILITY BEYOND ENDPOINTS"
        title="Integrations across servers,"
        highlight="identity & perimeter."
        description="Attackers do not stop at workstations. logClerk monitors Windows, Linux, Active Directory, and Proxmox/Syslog today while expanding verified connectors across firewalls, Microsoft 365 / Entra ID, and cloud audit streams."
        metaItems={[
          { label: 'Available Now', value: 'Win · Linux · AD · Proxmox' },
          { label: 'In Development', value: 'FortiGate · Cisco · M365' },
          { label: 'Planned', value: 'AWS · Azure · GCP Audit' },
          { label: 'Status Policy', value: '100% Verified Before GA' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <Container className="space-y-8">
          {/* Transparency Notice */}
          <SurfaceCard className="border-l-4 border-l-[var(--accent)] bg-[var(--surface-muted)] p-4 text-xs text-[var(--muted-foreground)]">
            <strong className="text-[var(--foreground)]">
              Transparent Integration Status Policy:{' '}
            </strong>
            We never list an integration as <em>Available Now</em> until
            end-to-end log ingestion, normalization, detection rules, and
            incident correlation have been verified in our production pipeline.
          </SurfaceCard>

          {/* 4 Pillar Highlights */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <SurfaceCard className="space-y-2">
              <Cpu className="h-5 w-5 text-[var(--accent)]" />
              <h2 className="text-sm font-semibold">Endpoints &amp; Servers</h2>
              <p className="text-xs text-[var(--muted-foreground)]">
                Windows Server, Windows 10/11, Ubuntu, Debian, and RHEL with
                short-lived token enrollment.
              </p>
            </SurfaceCard>
            <SurfaceCard className="space-y-2">
              <Network className="h-5 w-5 text-[var(--accent)]" />
              <h2 className="text-sm font-semibold">Network &amp; Firewalls</h2>
              <p className="text-xs text-[var(--muted-foreground)]">
                Syslog ingestion today; FortiGate and Cisco ASA/Firepower VPN
                and perimeter rule packs in active development.
              </p>
            </SurfaceCard>
            <SurfaceCard className="space-y-2">
              <KeyRound className="h-5 w-5 text-[var(--accent)]" />
              <h2 className="text-sm font-semibold">
                Identity &amp; Productivity
              </h2>
              <p className="text-xs text-[var(--muted-foreground)]">
                Active Directory Domain Controllers available now; Microsoft 365
                and Entra ID connectors in development.
              </p>
            </SurfaceCard>
            <SurfaceCard className="space-y-2">
              <Cloud className="h-5 w-5 text-[var(--accent)]" />
              <h2 className="text-sm font-semibold">
                Virtualization &amp; Cloud
              </h2>
              <p className="text-xs text-[var(--muted-foreground)]">
                Proxmox VE and Linux KVM available now; VMware ESXi, AWS
                CloudTrail, Azure, and GCP on our roadmap.
              </p>
            </SurfaceCard>
          </div>

          {/* Full Directory Grid */}
          <div className="grid gap-5 md:grid-cols-2">
            {INTEGRATIONS_CATALOG.map((item) => (
              <SurfaceCard
                key={item.name}
                className="flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
                        {item.category}
                      </p>
                      <h3 className="mt-0.5 text-base font-semibold text-[var(--foreground)]">
                        {item.name}
                      </h3>
                    </div>
                    {statusBadgeFor(item.status)}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {item.detectionsSummary}
                  </p>
                </div>
                <div className="border-t border-[var(--border)] pt-2.5 flex items-center justify-between text-[11px] text-[var(--muted-foreground)]">
                  <span className="font-mono">{item.mechanism}</span>
                  {item.status === 'AVAILABLE_NOW' && (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--success)]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified
                    </span>
                  )}
                </div>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <SurfaceCard className="flex flex-col items-start justify-between gap-6 bg-[var(--surface-muted)] p-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
                <Server className="h-4 w-4" />
                <span>Custom Environment Assessment</span>
              </div>
              <h2 className="text-xl font-semibold">
                Need a specific firewall, identity, or on-premise application
                integrated?
              </h2>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Book a security assessment with our engineering team to review
                your existing servers, firewalls, and log sources before you
                deploy a single agent.
              </p>
            </div>
            <Link
              href="/contact?type=SECURITY_ASSESSMENT"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 text-xs font-semibold text-[var(--primary-foreground)]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>Get a Security Assessment</span>
            </Link>
          </SurfaceCard>
        </Container>
      </section>
    </div>
  );
}
