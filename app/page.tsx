import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Cloud,
  Code2,
  Cpu,
  Crosshair,
  EyeOff,
  FileCheck,
  FileText,
  GraduationCap,
  Info,
  KeyRound,
  Landmark,
  Layers,
  Lock,
  Network,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from 'lucide-react';
import {
  Container,
  StatusBadge,
  SurfaceCard,
} from '@/components/ui/primitives';
import { getWebEnv } from '@/lib/env';
import { PRICING_PLANS } from '@/lib/pricing-data';
import {
  COMPETITOR_COMPARISON_MATRIX,
  LANDING_FAQ_ITEMS,
} from '@/lib/seo-config';

const BUSINESS_PROBLEMS = [
  {
    title: 'Ransomware & Extortion Attacks',
    description:
      'Attackers encrypt critical business databases and file shares after slipping in through unmonitored servers or remote desktop connections.',
    icon: ShieldAlert,
  },
  {
    title: 'Compromised Staff & Admin Accounts',
    description:
      'Stolen passwords and repeated brute-force login attempts let intruders impersonate legitimate staff across your servers and business applications.',
    icon: KeyRound,
  },
  {
    title: 'Exposed & Unpatched Servers',
    description:
      'Internet-facing Linux and Windows servers often run outdated packages with known vulnerabilities that automated bots scan and exploit within hours.',
    icon: Server,
  },
  {
    title: 'Unauthorized File & Config Tampering',
    description:
      'Subtle changes to system permissions, sudoers rules, or payment application files go unnoticed until funds or customer records are compromised.',
    icon: FileCheck,
  },
  {
    title: 'Alert Noise & Slow Response',
    description:
      'Raw server logs generate thousands of cryptic lines. Without automated correlation, your IT team cannot tell a routine warning from an active breach.',
    icon: Clock,
  },
  {
    title: 'No Visibility for Leadership or Clients',
    description:
      'Business owners, financial partners, and enterprise customers increasingly ask for proof that your systems are monitored and incidents are tracked.',
    icon: EyeOff,
  },
] as const;

const WHAT_LOGCLERK_PROTECTS = [
  {
    title: 'Windows & Linux Endpoints & Servers',
    status: 'Available Now',
    statusVariant: 'success' as const,
    description:
      'Continuous agent-based monitoring for Windows Server, Windows 10/11, Ubuntu, Debian, and RHEL hosts—covering logins, files, processes, and CVEs.',
    icon: Cpu,
  },
  {
    title: 'Active Directory & Identity Infrastructure',
    status: 'Available Now',
    statusVariant: 'success' as const,
    description:
      'Monitor Domain Controller authentication bursts, privileged group changes, and account lockouts; Microsoft 365 & Entra ID connectors in active development.',
    icon: KeyRound,
  },
  {
    title: 'Virtualization & On-Premise Infrastructure',
    status: 'Available Now',
    statusVariant: 'success' as const,
    description:
      'Protect Proxmox VE, Linux KVM hypervisors, and standard RFC 5424 syslog infrastructure hosts with configuration integrity and SSH access monitoring.',
    icon: Layers,
  },
  {
    title: 'Network Firewalls & VPN Gateways',
    status: 'In Development',
    statusVariant: 'info' as const,
    description:
      'Standard syslog collection supported today, with dedicated Fortinet FortiGate and Cisco ASA/Firepower VPN and perimeter detection packs in development.',
    icon: Network,
  },
  {
    title: 'Cloud Infrastructure Audit Logs',
    status: 'Planned',
    statusVariant: 'neutral' as const,
    description:
      'Planned control-plane connectors for AWS CloudTrail, Microsoft Azure Activity Logs, and Google Cloud Audit Logs to unify hybrid cloud visibility.',
    icon: Cloud,
  },
  {
    title: 'MSP & Multi-Client Environments',
    status: 'Available Now',
    statusVariant: 'success' as const,
    description:
      'IT service providers can protect multiple SME client organizations from a single account with strict tenant isolation and monthly client reports.',
    icon: Users,
  },
] as const;

const INCIDENT_WALKTHROUGH_STEPS = [
  {
    step: '01',
    stage: 'Threat Detected',
    title: 'Repeated failed SSH logins hit your Linux production server',
    detail:
      'At 02:14 WAT, an external IP (198.51.100.44) launches 48 rapid failed root and admin login attempts against payment-core-01.',
    badge: 'Rule 5712 • High Severity',
  },
  {
    step: '02',
    stage: 'Events Correlated',
    title: 'logClerk groups raw log spikes into one clear incident',
    detail:
      'Instead of flooding your inbox with 48 separate emails, logClerk correlates the events by tenant, server hostname, attacker IP, and time window.',
    badge: '48 Raw Alerts → 1 Correlated Incident',
  },
  {
    step: '03',
    stage: 'Incident Created',
    title: 'You receive a plain-English severity rating & action plan',
    detail:
      'Your dashboard and email notification show exactly which server is targeted, the attacker’s reputation score, and what action is recommended next.',
    badge: 'INC-2026-0419 • Assigned & Notified',
  },
  {
    step: '04',
    stage: 'Response Authorized',
    title: 'Low-risk actions run automatically; high-impact waits for you',
    detail:
      'Threat-intel enrichment and a temporary reversible IP block run via policy, while full production server isolation waits for your one-click approval.',
    badge: '3-Tier Policy Gate Enforced',
  },
  {
    step: '05',
    stage: 'Outcome Recorded',
    title: 'Tamper-evident timeline & monthly report updated',
    detail:
      'The incident record logs the SOAR execution result, who approved it, and includes the resolved incident in your monthly executive PDF report.',
    badge: 'Audited & Ready for Review',
  },
] as const;

const INTEGRATIONS_PREVIEW = [
  {
    name: 'Ubuntu, Debian & RHEL Linux',
    category: 'Servers & Endpoints',
    status: 'Available Now',
    variant: 'success' as const,
  },
  {
    name: 'Windows Server & Windows 10/11',
    category: 'Servers & Endpoints',
    status: 'Available Now',
    variant: 'success' as const,
  },
  {
    name: 'Active Directory Domain Controllers',
    category: 'Identity & Access',
    status: 'Available Now',
    variant: 'success' as const,
  },
  {
    name: 'Proxmox VE & Standard Syslog',
    category: 'Infrastructure',
    status: 'Available Now',
    variant: 'success' as const,
  },
  {
    name: 'Fortinet FortiGate & Cisco ASA',
    category: 'Network Firewalls',
    status: 'In Development',
    variant: 'info' as const,
  },
  {
    name: 'Microsoft 365 & Microsoft Entra ID',
    category: 'Cloud Identity',
    status: 'In Development',
    variant: 'info' as const,
  },
  {
    name: 'VMware ESXi & vCenter',
    category: 'Virtualization',
    status: 'In Development',
    variant: 'info' as const,
  },
  {
    name: 'AWS CloudTrail, Azure & GCP Audit',
    category: 'Cloud Infrastructure',
    status: 'Planned',
    variant: 'neutral' as const,
  },
] as const;

const AUDIENCE_SEGMENTS = [
  {
    title: 'Small & Medium Businesses (SMEs)',
    description:
      'Get continuous security monitoring, clear incident guidance, and predictable Naira pricing without hiring an internal security team.',
    icon: Building2,
    href: '/solutions#small-businesses',
  },
  {
    title: 'MSPs & IT Service Providers',
    description:
      'Protect dozens of client businesses from one partner console with isolated tenant workspaces, partner pricing, and monthly client reports.',
    icon: Users,
    href: '/partners',
  },
  {
    title: 'Technology, FinTech & SaaS Teams',
    description:
      'Secure Linux production fleets, payment databases, and developer hosts with file integrity monitoring, CVE tracking, and approval-gated containment.',
    icon: Cpu,
    href: '/solutions#technology-companies',
  },
  {
    title: 'Financial & Professional Services',
    description:
      'Enforce granular role-based access control, tamper-evident audit trails, mandatory high-impact response approvals, and executive audit exports.',
    icon: Landmark,
    href: '/solutions#financial-services',
  },
  {
    title: 'Schools & Educational Institutions',
    description:
      'Segment campus servers, administrative systems, and computer labs into logical endpoint groups with centralized threat visibility.',
    icon: GraduationCap,
    href: '/solutions#education',
  },
  {
    title: 'Regulated Enterprise Organizations',
    description:
      'Upgrade to a dedicated single-tenant SIEM and SOAR stack with custom retention, private networking, and agreed response SLAs.',
    icon: Layers,
    href: '/solutions#enterprise',
  },
] as const;

const FIVE_COMPETITIVE_PILLARS = [
  {
    number: '01',
    title: 'Built for African SMEs',
    description:
      'Transparent, predictable Naira (₦) pricing via Paystack, local business-hours and escalation support, and practical onboarding that respects lean IT teams.',
  },
  {
    number: '02',
    title: 'Visibility Beyond Endpoints',
    description:
      'Start with Windows and Linux servers today and expand into Active Directory, syslog appliances, firewalls, and cloud identity from one console.',
  },
  {
    number: '03',
    title: 'Actionable Intelligence, Not Log Noise',
    description:
      'We translate raw security rule triggers into plain-English incident records with severity, supporting evidence, and clear recommended actions.',
  },
  {
    number: '04',
    title: 'Controlled, Approval-Gated Automation',
    description:
      'Automate safe enrichment and reversible IP blocks while requiring your explicit human approval before isolating a production server or disabling an account.',
  },
  {
    number: '05',
    title: 'Partner-Ready for Local IT Providers',
    description:
      'Built-in multi-organization switching lets Nigerian IT consultants and MSPs deliver managed security monitoring to their existing client base.',
  },
] as const;

const POSTURE_BARS = [
  { height: 'h-4', active: false },
  { height: 'h-5', active: false },
  { height: 'h-4', active: false },
  { height: 'h-6', active: false },
  { height: 'h-5', active: false },
  { height: 'h-6', active: false },
  { height: 'h-5', active: false },
  { height: 'h-7', active: false },
  { height: 'h-6', active: false },
  { height: 'h-7', active: false },
  { height: 'h-8', active: true },
  { height: 'h-7', active: true },
  { height: 'h-9', active: true },
  { height: 'h-8', active: true },
] as const;

export default function LandingPage(): React.JSX.Element {
  const env = getWebEnv();
  const baseSoc = env.NEXT_PUBLIC_SOC_CONSOLE_URL.replace(/\/$/, '');

  return (
    <div className="divide-y divide-[var(--border)]">
      {/* 1. HERO SECTION — SME-Focused Outcome Proposition + Clearly Labelled Demo Preview */}
      <section className="bg-dot-grid relative overflow-hidden pt-10 pb-0 sm:pt-16">
        <Container className="pb-16 sm:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Hero Column */}
            <div className="space-y-6 lg:col-span-6">
              {/* Positioning Pill */}
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 shadow-2xs">
                <span className="inline-flex items-center gap-1" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-[var(--primary)]" />
                  <span className="h-2 w-2 rounded-full bg-[var(--secondary)]" />
                </span>
                <span className="text-xs font-semibold text-[var(--foreground)]">
                  Blue &amp; Red Team Security Operations for Growing Businesses
                </span>
              </div>

              {/* Recommended Outcome Headline */}
              <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[52px] lg:leading-[1.08]">
                Know when your business is under attack. Know what to do next.
              </h1>

              {/* Supporting Copy */}
              <p className="max-w-xl text-base leading-relaxed text-[var(--muted-foreground)]">
                Get continuous security monitoring, clear incident reports, and
                guided threat response for your business — without the cost of
                building an in-house SOC.
              </p>

              {/* Trust Context Badges */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--foreground)]">
                <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
                  Built for African SMEs
                </span>
                <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
                  Windows &amp; Linux Servers
                </span>
                <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1">
                  Managed Security Operations
                </span>
              </div>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/contact?type=SECURITY_ASSESSMENT"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--primary)] px-7 text-sm font-semibold text-[var(--primary-foreground)] shadow-sm transition-opacity hover:opacity-90"
                >
                  Get a Security Assessment
                </Link>
                <a
                  href="#how-logclerk-responds"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--secondary)] px-6 text-sm font-semibold text-[var(--secondary-foreground)] transition-opacity hover:opacity-85"
                >
                  See How It Works
                </a>
              </div>

              {/* 3-Column Precise Operational Pillars (Replacing ambiguous 24/7 claim) */}
              <div className="grid max-w-xl grid-cols-3 pt-4">
                <div className="pr-4">
                  <p className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
                    Continuous
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    Security event monitoring
                  </p>
                </div>
                <div className="border-x border-[var(--border)] px-4">
                  <p className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
                    Automated
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    Threat &amp; anomaly detection
                  </p>
                </div>
                <div className="pl-4">
                  <p className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
                    Policy-Controlled
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    Approval-gated response
                  </p>
                </div>
              </div>
            </div>

            {/* Right Hero Column — Layered macOS Window (Explicitly Labelled as Interactive Demo Telemetry) */}
            <div className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)]/85 p-5 shadow-xl backdrop-blur-md sm:p-6">
                {/* Traffic Lights & Address Bar */}
                <div className="flex items-center justify-between gap-3 pb-5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="rounded-full bg-[var(--surface-muted)] px-3 py-0.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                    soc.logclerk.dev • Illustrative Demo Workspace
                  </div>
                </div>

                {/* Window Title Row */}
                <div className="flex items-center justify-between pb-5">
                  <div>
                    <h2 className="text-base font-semibold text-[var(--foreground)]">
                      Business Security Overview
                    </h2>
                    <p className="text-[11px] text-[var(--muted-foreground)]">
                      Sample SME environment (32 protected endpoints)
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--muted-foreground)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    Demo Data
                  </span>
                </div>

                {/* Overlapping Split Cards */}
                <div className="grid gap-4 sm:grid-cols-12">
                  {/* Left Card: Posture Score */}
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:col-span-6">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]">
                      <span>Protection Posture</span>
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>

                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="font-mono text-3xl font-semibold tabular-nums text-[var(--foreground)]">
                        92 / 100
                      </span>
                      <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 text-[10px] font-medium text-[var(--muted-foreground)]">
                        Sample Score
                      </span>
                    </div>

                    <div
                      className="mt-4 flex h-10 items-end gap-1.5"
                      aria-hidden="true"
                    >
                      {POSTURE_BARS.map((bar, idx) => (
                        <span
                          key={idx}
                          className={`w-1.5 rounded-xs ${bar.height} ${
                            bar.active
                              ? 'bg-[var(--foreground)]'
                              : 'bg-[var(--surface-muted)]'
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-3 text-[11px] text-[var(--muted-foreground)]">
                      31 Online • 1 Action Required
                    </p>
                  </div>

                  {/* Right Card: Active Incident Response */}
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-lg sm:col-span-6 sm:-rotate-1">
                    <h3 className="text-xs font-semibold text-[var(--foreground)]">
                      Recent Protection Activity (Demo)
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-[11px]">
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <Shield className="h-3.5 w-3.5" />
                          </span>
                          <span>SSH Brute-Force Blocked</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--success)]">
                          Contained
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <FileCheck className="h-3.5 w-3.5" />
                          </span>
                          <span>/etc/sudoers Change</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--warning)]">
                          Triaged
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <Lock className="h-3.5 w-3.5" />
                          </span>
                          <span>Host Network Isolation</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--accent)]">
                          Approval Gate
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <FileText className="h-3.5 w-3.5" />
                          </span>
                          <span>Monthly Executive PDF</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--foreground)]">
                          Ready
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Staggered Bottom Strip 1 */}
                <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-muted)] text-[var(--foreground)]">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[var(--foreground)]">
                        Correlated Incident: Multiple Failed Logins on payment-core-01
                      </p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">
                        48 failed SSH attempts from 198.51.100.44 • Recommended: Temporary IP Block
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[var(--muted-foreground)]" />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. THE BUSINESS PROBLEM */}
      <section className="py-16 sm:py-20" aria-labelledby="challenges-heading">
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              The Business Risk
            </p>
            <h2
              id="challenges-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Most growing businesses do not know they have been breached until systems go offline
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
              Hiring a full-time 24/7 security team and running your own SIEM
              servers costs tens of millions of Naira annually. Without
              monitoring, however, critical attacks hide in everyday server logs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_PROBLEMS.map((item) => {
              const Icon = item.icon;
              return (
                <SurfaceCard key={item.title} className="space-y-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </SurfaceCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. WHAT LOGCLERK PROTECTS */}
      <section
        id="platform"
        className="py-16 sm:py-20"
        aria-labelledby="protects-heading"
      >
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                What logClerk Protects
              </p>
              <h2
                id="protects-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Visibility across your servers, endpoints, identity, and network perimeter
              </h2>
              <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
                Start immediately with Windows and Linux servers, Active
                Directory, and Proxmox/Syslog hosts—and expand as our firewall
                and cloud connectors roll out.
              </p>
            </div>
            <Link
              href="/integrations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>View full integrations roadmap</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHAT_LOGCLERK_PROTECTS.map((item) => {
              const Icon = item.icon;
              return (
                <SurfaceCard key={item.title} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <StatusBadge variant={item.statusVariant}>
                      {item.status}
                    </StatusBadge>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </SurfaceCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. HOW LOGCLERK RESPONDS — Real Incident Walkthrough */}
      <section
        id="how-logclerk-responds"
        className="py-16 sm:py-20"
        aria-labelledby="walkthrough-heading"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Real Incident Walkthrough
            </p>
            <h2
              id="walkthrough-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              What happens when suspicious login activity hits your server
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
              Instead of dumping raw technical logs on your desk, logClerk
              guides your team from initial detection to verified containment in
              five structured steps.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-5">
            {INCIDENT_WALKTHROUGH_STEPS.map((item) => (
              <SurfaceCard
                key={item.step}
                className="flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[var(--accent)]">
                      STEP {item.step}
                    </span>
                    <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 text-[10px] font-semibold text-[var(--foreground)]">
                      {item.stage}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {item.detail}
                  </p>
                </div>
                <div className="border-t border-[var(--border)] pt-2.5 font-mono text-[10px] text-[var(--accent)]">
                  {item.badge}
                </div>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. CUSTOMER DASHBOARD & INCIDENT DETAIL PREVIEW */}
      <section
        className="py-16 sm:py-20"
        aria-labelledby="dashboard-proof-heading"
      >
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                What You Actually Receive
              </p>
              <h2
                id="dashboard-proof-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                One security dashboard. A clearer picture of your business risk.
              </h2>
              <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
                Every customer receives a tenant-isolated workspace at{' '}
                <code className="font-mono">soc.logclerk.dev</code> showing
                protected endpoints, plain-English incident details, approval
                controls, and downloadable executive reports.
              </p>
            </div>
            <StatusBadge variant="neutral">
              Illustrative Product Preview (Demo Data)
            </StatusBadge>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Customer Portal Telemetry Summary */}
            <SurfaceCard className="space-y-5 p-6 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <div>
                  <h3 className="text-sm font-semibold">
                    1. Customer Security Posture View
                  </h3>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Immediate visibility across endpoints, vulnerabilities &amp;
                    open incidents
                  </p>
                </div>
                <StatusBadge variant="info">Dashboard View</StatusBadge>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 text-xs">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <p className="text-[11px] text-[var(--muted-foreground)]">
                    Protected Endpoints
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold">
                    32 / 50
                  </p>
                  <p className="text-[10px] text-[var(--success)]">
                    31 Online • 1 Offline
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <p className="text-[11px] text-[var(--muted-foreground)]">
                    Open Incidents
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold">2</p>
                  <p className="text-[10px] text-[var(--warning)]">
                    0 Critical • 1 High • 1 Med
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <p className="text-[11px] text-[var(--muted-foreground)]">
                    Vulnerable Hosts
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold">3 Hosts</p>
                  <p className="text-[10px] text-[var(--muted-foreground)]">
                    OpenSSH CVE-2024-6387
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-semibold text-[var(--foreground)]">
                  Recent Suspicious Activity &amp; Resolution History
                </p>
                <div className="rounded-lg border border-[var(--border)] divide-y divide-[var(--border)]">
                  <div className="flex items-center justify-between p-2.5">
                    <span>
                      <strong>payment-core-01</strong> — 48 Failed SSH root
                      logins (198.51.100.44)
                    </span>
                    <StatusBadge variant="success">Contained</StatusBadge>
                  </div>
                  <div className="flex items-center justify-between p-2.5">
                    <span>
                      <strong>erp-win-srv02</strong> — Unexpected Administrator
                      group modification
                    </span>
                    <StatusBadge variant="warning">Awaiting Approval</StatusBadge>
                  </div>
                  <div className="flex items-center justify-between p-2.5">
                    <span>
                      <strong>Monthly Executive Security Posture PDF</strong> —
                      Generated for leadership
                    </span>
                    <StatusBadge variant="info">Download Ready</StatusBadge>
                  </div>
                </div>
              </div>
            </SurfaceCard>

            {/* Right: 8-Question Incident Detail Screen */}
            <SurfaceCard className="space-y-5 p-6 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                <div>
                  <h3 className="text-sm font-semibold">
                    2. Plain-English Incident Detail Screen
                  </h3>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Answers the 8 questions every business owner &amp; IT lead
                    asks
                  </p>
                </div>
                <StatusBadge variant="warning">INC-2026-0419</StatusBadge>
              </div>

              <dl className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    1. What happened?
                  </dt>
                  <dd className="mt-1 text-[var(--muted-foreground)]">
                    Sustained SSH credential brute-force attack against root and
                    admin accounts.
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    2. Which asset was affected?
                  </dt>
                  <dd className="mt-1 font-mono text-[var(--muted-foreground)]">
                    payment-core-01 (Ubuntu 24.04 • 10.10.2.15)
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    3. How severe is it?
                  </dt>
                  <dd className="mt-1 text-[var(--warning)] font-semibold">
                    HIGH Severity (Priority P2 — Active External Threat)
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    4. Why was it detected?
                  </dt>
                  <dd className="mt-1 text-[var(--muted-foreground)]">
                    Rule 5712 triggered after 48 failed authentication events
                    within 120 seconds.
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    5. What evidence supports it?
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] text-[var(--muted-foreground)]">
                    /var/log/auth.log • Source IP 198.51.100.44 (Abuse Score 94%)
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    6. What should the customer do?
                  </dt>
                  <dd className="mt-1 text-[var(--muted-foreground)]">
                    Keep temporary firewall block active and disable password
                    SSH authentication in favor of SSH keys.
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    7. Has a response action run?
                  </dt>
                  <dd className="mt-1 text-[var(--success)] font-medium">
                    Yes — Reversible 60-min IP block applied via policy
                    automation.
                  </dd>
                </div>
                <div className="rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] p-3">
                  <dt className="font-semibold text-[var(--foreground)]">
                    8. Who approved it?
                  </dt>
                  <dd className="mt-1 text-[var(--muted-foreground)]">
                    Tier-2 Pre-Authorized Policy (Tier-3 host isolation awaits
                    Tunde Bakare).
                  </dd>
                </div>
              </dl>
            </SurfaceCard>
          </div>
        </Container>
      </section>

      {/* 6. INTEGRATIONS ROADMAP PREVIEW */}
      <section
        className="py-16 sm:py-20"
        aria-labelledby="integrations-preview-heading"
      >
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Integrations &amp; Telemetry Sources
              </p>
              <h2
                id="integrations-preview-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Transparent integration status: what is live today and what is next
              </h2>
              <p className="text-sm text-[var(--muted-foreground)]">
                We label every integration honestly so your IT team knows
                exactly which data sources are supported in production right
                now.
              </p>
            </div>
            <Link
              href="/integrations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Explore all 11 integrations</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INTEGRATIONS_PREVIEW.map((item) => (
              <SurfaceCard
                key={item.name}
                className="flex flex-col justify-between space-y-3"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                    {item.category}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-[var(--foreground)]">
                    {item.name}
                  </h3>
                </div>
                <div>
                  <StatusBadge variant={item.variant}>
                    {item.status}
                  </StatusBadge>
                </div>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. WHO WE PROTECT (Prioritizing SMEs & IT Service Providers) */}
      <section className="py-16 sm:py-20" aria-labelledby="audience-heading">
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Who We Protect
              </p>
              <h2
                id="audience-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Built for Nigerian &amp; African SMEs, tech teams, and the IT providers who support them
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>View industry solutions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AUDIENCE_SEGMENTS.map((seg) => {
              const Icon = seg.icon;
              return (
                <SurfaceCard
                  key={seg.title}
                  className="flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-semibold text-[var(--foreground)]">
                      {seg.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {seg.description}
                    </p>
                  </div>
                  <Link
                    href={seg.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    <span>Explore solution</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </SurfaceCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 8. PRICING PREVIEW SECTION (Essential, Growth, Managed + Enterprise Note) */}
      <section
        className="py-16 sm:py-20"
        aria-labelledby="pricing-preview-heading"
      >
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Predictable Naira Pricing
              </p>
              <h2
                id="pricing-preview-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Clear packages with defined endpoint allowances, retention, and support boundaries
              </h2>
              <p className="text-sm text-[var(--muted-foreground)]">
                Pay monthly or annually in Naira via Paystack. Every plan
                clearly states what is automated, what retention is searchable
                vs. archived, and when human analyst review is included.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>See endpoint definitions &amp; full plan matrix</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_PLANS.slice(0, 3).map((plan) => (
              <SurfaceCard
                key={plan.id}
                className={`flex flex-col justify-between space-y-6 ${
                  plan.highlighted
                    ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]'
                    : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-[var(--foreground)]">
                      {plan.name}
                    </h3>
                    {plan.highlighted && (
                      <StatusBadge variant="info">
                        Recommended Focus Plan
                      </StatusBadge>
                    )}
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {plan.tagline}
                  </p>
                  <div className="border-y border-[var(--border)] py-4 space-y-1">
                    <p className="font-mono text-2xl font-semibold tabular-nums text-[var(--foreground)]">
                      {plan.monthlyPriceNgn}
                    </p>
                    <p className="text-[11px] font-medium text-[var(--accent)]">
                      {plan.effectivePerEndpointNgn}
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      {plan.endpointAllowance} • {plan.searchableRetention}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[var(--surface-muted)] p-2.5 text-[11px] text-[var(--muted-foreground)] space-y-1">
                    <div>
                      <strong className="text-[var(--foreground)]">
                        Fair-Use Ingestion:{' '}
                      </strong>
                      {plan.fairUseIngestionAllowance}
                    </div>
                    <div>
                      <strong className="text-[var(--foreground)]">
                        Analyst Coverage:{' '}
                      </strong>
                      {plan.analystCoverageHours}
                    </div>
                  </div>
                  <ul className="space-y-2.5 text-xs text-[var(--foreground)]">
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

                <a
                  href={`${baseSoc}/register?plan=${plan.id}`}
                  className={`inline-flex h-10 w-full items-center justify-center rounded-xl px-4 text-xs font-semibold transition-opacity hover:opacity-90 ${
                    plan.highlighted
                      ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
                      : 'border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--foreground)]'
                  }`}
                >
                  {plan.ctaLabel}
                </a>
              </SurfaceCard>
            ))}
          </div>

          {/* Enterprise Upgrade Banner */}
          <SurfaceCard className="flex flex-col items-start justify-between gap-4 bg-[var(--surface-muted)] p-6 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-semibold">
                  Need 250+ endpoints or a Dedicated Single-Tenant SIEM/SOAR Environment?
                </h3>
                <StatusBadge variant="info">Enterprise Custom</StatusBadge>
              </div>
              <p className="text-xs text-[var(--muted-foreground)]">
                Our Enterprise tier provides dedicated single-tenant SIEM and
                SOAR pods, custom retention windows, and an agreed contractual
                response SLA.
              </p>
            </div>
            <Link
              href="/contact?type=DEDICATED_ENTERPRISE"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 text-xs font-semibold text-[var(--foreground)] hover:bg-[var(--background)]"
            >
              Request Enterprise Quotation
            </Link>
          </SurfaceCard>
        </Container>
      </section>

      {/* 9. WHY LOGCLERK — Five Competitive Pillars */}
      <section className="py-16 sm:py-20" aria-labelledby="why-logclerk-heading">
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Why Choose logClerk
            </p>
            <h2
              id="why-logclerk-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Five reasons growing organizations choose logClerk over generic log hosting
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {FIVE_COMPETITIVE_PILLARS.map((pillar) => (
              <SurfaceCard key={pillar.number} className="space-y-2.5">
                <span className="font-mono text-xs font-bold text-[var(--accent)]">
                  PILLAR {pillar.number}
                </span>
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                  {pillar.description}
                </p>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </section>

      {/* 9.5 AI-FIRST SECURITY OPERATIONS (Governed, Evidence-First & Human-Approved) */}
      <section
        id="ai-operations"
        className="bg-[var(--surface-muted)]/35 py-16 sm:py-20"
        aria-labelledby="ai-operations-heading"
      >
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl space-y-3">
              <StatusBadge variant="info">
                Governed AI-First SOC Capabilities
              </StatusBadge>
              <h2
                id="ai-operations-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                AI-assisted investigation, Copilot Q&amp;A, threat hunting, and
                posture reporting — without losing human control
              </h2>
              <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
                logClerk augments deterministic SIEM correlation rules and SOAR
                automation with an evidence-first AI operations layer. Models
                never access raw databases, host shells, or cross-tenant data,
                and never isolate systems autonomously.
              </p>
            </div>
            <Link
              href="/docs/ai-security-analyst-and-copilot"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
            >
              Read AI Architecture Docs{' '}
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SurfaceCard className="space-y-2.5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  Evidence-First AI Security Analyst &amp; Alert Triage
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Automatically investigates prioritized incidents and alerts
                with source-linked evidence, clear findings, explicit
                hypotheses, known limitations, and MITRE ATT&amp;CK context—never
                suppressing deterministic SIEM rules.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Bot className="h-4 w-4" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  Tenant-Scoped AI Security Copilot
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Ask plain-English questions across your endpoints and
                incidents. Copilot separates observed facts from hypotheses and
                operates strictly through 9 read-only allowlisted internal
                tools bound to your tenant.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Crosshair className="h-4 w-4" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  Bounded AI Threat Hunting
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Converts natural-language hunt goals into structured,
                field-validated searches with enforced time-range and result
                bounds—blocking arbitrary Indexer API queries—with JSON, CSV, and
                Markdown exports.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Workflow className="h-4 w-4" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  AI-Assisted Incident Correlation
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Evaluates alert sequences, asset criticality, IPs, accounts, and
                evidence similarity to recommend merging related alerts or
                linking incidents—always queued for human review on uncertain
                cases.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  Deterministic Posture Advisor &amp; 7 AI Reports
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Computes an 8-dimension security posture score from real
                telemetry (coverage, CVEs, incidents, verified backups,
                remediation), paired with 7 configurable executive and incident
                reports. AI explains gaps without fabricating metrics or false
                compliance claims.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-[var(--foreground)]">
                  Approval-Gated Response &amp; Quality Evaluation
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Policy-checked recommendations across 7 response types require
                explicit human approval before automated containment on
                high-impact actions. Versioned datasets, release gates, and
                strict PII/secret redaction prevent unreviewed model drift.
              </p>
            </SurfaceCard>
          </div>
        </Container>
      </section>

      {/* 10. SECURITY, ARCHITECTURE & TRUST (With 5-Layer Isolation & NDPA Honesty) */}
      <section className="py-16 sm:py-20" aria-labelledby="trust-heading">
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Security, Architecture &amp; Trust
              </p>
              <h2
                id="trust-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Verifiable security architecture engineered for 5-layer isolation,
                tamper-evident auditing, and approval-gated response
              </h2>
              <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
                For technical evaluators and security auditors: we publish our
                exact five-layer tenant isolation model, tamper-evident audit
                controls, and Nigeria Data Protection Act (NDPA) data-handling
                responsibilities.
              </p>
            </div>
            <Link
              href="/security"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Read full security &amp; architecture specification</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <SurfaceCard className="space-y-2.5">
              <Lock className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="text-sm font-semibold">
                5-Layer Tenant Isolation
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Enforced across (1) JWT + membership verification, (2)
                repository-level tenant query scoping, (3) unique per-tenant
                agent groups, (4) KMS-isolated secret namespaces, and (5)
                signed SOAR execution context.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <ShieldCheck
                className="h-5 w-5 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold">
                Tamper-Evident Audit Trail
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Every login, MFA challenge, role update, endpoint enrollment,
                and SOAR approval is recorded in an append-only audit ledger
                with zero update or delete API endpoints.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <Workflow
                className="h-5 w-5 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold">
                Allowlisted SOAR &amp; Host Containment
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Arbitrary remote shell commands are prohibited. Supported Windows
                and Linux active responses (such as temporary IP blocks or host
                route isolation) require policy authorization or explicit human
                approval.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <FileText
                className="h-5 w-5 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold">
                NDPA Data Protection Controls
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                We implement data minimization, encrypted KMS-backed secret
                storage, DPA consent logging, and preserved evidence export to
                support your Nigeria Data Protection Act (NDPA) governance
                obligations.
              </p>
            </SurfaceCard>
          </div>
        </Container>
      </section>

      {/* 11. PILOT EVIDENCE & CASE STUDY BENCHMARK */}
      <section className="py-16 sm:py-20" aria-labelledby="evidence-heading">
        <Container className="space-y-8">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Measured Pilot Outcomes
            </p>
            <h2
              id="evidence-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Validated in our multi-tenant SIEM &amp; SOAR pilot environment
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <SurfaceCard className="space-y-2">
              <span className="font-mono text-2xl font-semibold text-[var(--accent)]">
                48 → 1
              </span>
              <h3 className="text-sm font-semibold">
                Alert Noise Reduction Ratio
              </h3>
              <p className="text-xs text-[var(--muted-foreground)]">
                In tested SSH brute-force simulations, 48 rapid failed login
                alerts from a single offending IP are correlated into 1
                actionable incident with automated threat-intel enrichment.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2">
              <span className="font-mono text-2xl font-semibold text-[var(--accent)]">
                &lt; 10 Minutes
              </span>
              <h3 className="text-sm font-semibold">
                First Endpoint Onboarding Time
              </h3>
              <p className="text-xs text-[var(--muted-foreground)]">
                From organization registration and MFA verification to copying
                your single-use Linux Bash or Windows PowerShell enrollment
                command and receiving live telemetry.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2">
              <span className="font-mono text-2xl font-semibold text-[var(--accent)]">
                100% Isolated
              </span>
              <h3 className="text-sm font-semibold">
                Adversarial Cross-Tenant Verification
              </h3>
              <p className="text-xs text-[var(--muted-foreground)]">
                Every release passes automated adversarial tests verifying that
                one customer tenant can never read, modify, or trigger workflows
                in another customer’s environment.
              </p>
            </SurfaceCard>
          </div>
        </Container>
      </section>

      {/* 11.5 COMPETITOR & ALTERNATIVE COMPARISON + SEARCH FAQ SECTION */}
      <section
        id="compare-alternatives"
        className="py-16 sm:py-20"
        aria-labelledby="compare-heading"
      >
        <Container className="space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              How We Compare
            </p>
            <h2
              id="compare-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Comparing logClerk against Wazuh Cloud, global MDR platforms, and DIY SIEM
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
              Evaluating Wazuh Cloud, Huntress, Blumira, Arctic Wolf, or local
              managed SOC providers? Here is how logClerk fits organizations
              that need actionable incident response and predictable Naira
              pricing.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)]">
                  <th className="p-3.5 font-semibold">Option / Provider</th>
                  <th className="p-3.5 font-semibold">Primary Focus</th>
                  <th className="p-3.5 font-semibold">Commercial Model</th>
                  <th className="p-3.5 font-semibold">
                    Who Monitors &amp; Responds?
                  </th>
                  <th className="p-3.5 font-semibold">Why Choose logClerk</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {COMPETITOR_COMPARISON_MATRIX.map((row) => (
                  <tr key={row.provider}>
                    <td className="p-3.5 font-semibold text-[var(--foreground)]">
                      {row.provider}
                    </td>
                    <td className="p-3.5 text-[var(--muted-foreground)]">
                      {row.category}
                    </td>
                    <td className="p-3.5 text-[var(--muted-foreground)]">
                      {row.pricingModel}
                    </td>
                    <td className="p-3.5 text-[var(--muted-foreground)]">
                      {row.whoMonitorsAndResponds}
                    </td>
                    <td className="p-3.5 text-[var(--foreground)]">
                      {row.logClerkAdvantage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Search-Optimized FAQ Block (Matches JSON-LD FAQPage Schema) */}
          <div className="space-y-6 pt-4">
            <h3 className="text-xl font-semibold tracking-tight">
              Frequently Asked Questions: Managed SIEM, SOAR &amp; SOC Alternatives
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {LANDING_FAQ_ITEMS.map((faq) => (
                <SurfaceCard key={faq.question} className="space-y-2">
                  <h4 className="text-sm font-semibold text-[var(--foreground)]">
                    {faq.question}
                  </h4>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {faq.answer}
                  </p>
                </SurfaceCard>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* 12. FINAL CTA SECTION */}
      <section className="py-16 sm:py-20" aria-labelledby="cta-heading">
        <Container>
          <SurfaceCard className="flex flex-col items-start justify-between gap-6 bg-[var(--surface-muted)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <h2
                id="cta-heading"
                className="text-2xl font-semibold tracking-tight text-[var(--foreground)]"
              >
                Ready to see your business security posture clearly?
              </h2>
              <p className="text-sm text-[var(--muted-foreground)]">
                Book a free 30-minute security assessment with our engineers to
                review your servers, endpoints, and log sources—or create a
                self-service account right away.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact?type=SECURITY_ASSESSMENT"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
              >
                Get a Security Assessment
              </Link>
              <a
                href={`${baseSoc}/register`}
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)]"
              >
                Start Self-Service Onboarding
              </a>
            </div>
          </SurfaceCard>
        </Container>
      </section>
    </div>
  );
}
