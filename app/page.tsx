import * as React from 'react';
import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Cpu,
  EyeOff,
  FileCheck,
  FileText,
  GraduationCap,
  Info,
  Landmark,
  Layers,
  Lock,
  Network,
  Radar,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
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

const SECURITY_CHALLENGES = [
  {
    title: 'Escalating Cyberattacks',
    description:
      'Credential stuffing, ransomware, unauthorized file tampering, and automated brute-force attacks target organizations of every size around the clock.',
    icon: ShieldAlert,
  },
  {
    title: 'Insufficient Security Personnel',
    description:
      'Recruiting and retaining full-time SIEM engineers, threat hunters, and 24/7 SOC analysts is beyond the budget of most growing organizations.',
    icon: Users,
  },
  {
    title: 'Expensive Security Infrastructure',
    description:
      'Self-hosting and tuning enterprise SIEM clusters, log indexers, and SOAR orchestration servers requires dedicated hardware and ongoing maintenance.',
    icon: Server,
  },
  {
    title: 'Fragmented Security Monitoring',
    description:
      'Disconnected Windows event logs, Linux syslogs, and cloud alerts leave critical blind spots when an intrusion spans multiple hosts.',
    icon: Network,
  },
  {
    title: 'Slow Incident Response',
    description:
      'Manual log review delays containment. Without policy-driven automation, attackers can pivot across internal systems before an alert is triaged.',
    icon: Clock,
  },
  {
    title: 'Lack of Security Visibility',
    description:
      'Leadership and auditors lack clear, verifiable reports showing which endpoints are online, vulnerable, or actively generating security alerts.',
    icon: EyeOff,
  },
] as const;

const PRODUCT_CAPABILITIES = [
  {
    title: 'Security Monitoring',
    description:
      'Continuous collection and analysis of system logs, authentication telemetry, and process events across enrolled Windows and Linux endpoints.',
    icon: Activity,
  },
  {
    title: 'Threat Detection',
    description:
      'Rule-based and behavioral correlation powered by Wazuh SIEM to detect brute-force attempts, privilege escalation, and suspicious binary execution.',
    icon: Radar,
  },
  {
    title: 'Endpoint Visibility',
    description:
      'Centralized inventory of every enrolled host with live connectivity status, OS metadata, agent version tracking, and logical group segmentation.',
    icon: Cpu,
  },
  {
    title: 'Vulnerability Monitoring',
    description:
      'Automated correlation of installed endpoint packages against known CVE advisories so IT teams can prioritize patching by severity.',
    icon: AlertTriangle,
  },
  {
    title: 'Incident Management',
    description:
      'Deduplicated, multi-signal incidents with structured investigation timelines, analyst assignment, immutable notes, and linked evidence references.',
    icon: Shield,
  },
  {
    title: 'Automated Response (SOAR)',
    description:
      'Shuffle SOAR orchestration governed by a 3-tier response policy engine—automating low-risk enrichment while requiring explicit approval for high-impact containment.',
    icon: Workflow,
  },
  {
    title: 'Security Reporting',
    description:
      'On-demand and monthly PDF/CSV executive summaries, endpoint health audits, incident histories, and vulnerability posture exports.',
    icon: FileText,
  },
  {
    title: 'Managed SOC Services',
    description:
      'Optional human-assisted SOC analyst review and escalation workflows for organizations requiring expert support alongside automated monitoring.',
    icon: ShieldCheck,
  },
] as const;

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Create an Account',
    description:
      'Register your organization on soc.logclerk.dev, configure Multi-Factor Authentication (MFA), and select a subscription plan.',
  },
  {
    step: '02',
    title: 'Connect Endpoints',
    description:
      'Generate short-lived, tenant-scoped enrollment tokens and deploy the lightweight agent on your Windows and Linux servers or workstations.',
  },
  {
    step: '03',
    title: 'Monitor Security Events',
    description:
      'Endpoints stream encrypted telemetry to your assigned Wazuh SIEM environment for continuous log analysis and file integrity monitoring.',
  },
  {
    step: '04',
    title: 'Detect Threats',
    description:
      'logClerk authenticates, normalizes, and correlates qualifying security alerts into structured, tenant-isolated incident timelines.',
  },
  {
    step: '05',
    title: 'Automate Response',
    description:
      'Your configured response policies trigger Shuffle SOAR workflows—or route high-impact containment actions to your approval queue.',
  },
  {
    step: '06',
    title: 'Review Security Reports',
    description:
      'Track resolution metrics in real time and export PDF or CSV reports for leadership, clients, and internal audits.',
  },
] as const;

const AUDIENCE_SEGMENTS = [
  {
    title: 'Small & Medium Businesses',
    description:
      'Deploy enterprise-grade endpoint monitoring and automated threat alerting on shared managed infrastructure without hiring a dedicated security team.',
    icon: Building2,
    href: '/solutions#small-businesses',
  },
  {
    title: 'Technology & SaaS Companies',
    description:
      'Protect Linux production fleets, developer workstations, and CI/CD hosts with file integrity monitoring, CVE tracking, and API-driven visibility.',
    icon: Cpu,
    href: '/solutions#technology-companies',
  },
  {
    title: 'Financial & Professional Services',
    description:
      'Enforce strict role-based access control, immutable audit trails, mandatory high-impact response approvals, and structured incident reporting.',
    icon: Landmark,
    href: '/solutions#financial-services',
  },
  {
    title: 'Educational Institutions',
    description:
      'Segment campus servers, administrative endpoints, and research labs into logical endpoint groups with centralized alert triage.',
    icon: GraduationCap,
    href: '/solutions#education',
  },
  {
    title: 'Enterprise Organizations',
    description:
      'Provision dedicated single-tenant Wazuh Manager, Wazuh Indexer, and Shuffle SOAR instances managed through the centralized logClerk control plane.',
    icon: Layers,
    href: '/solutions#enterprise',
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
      {/* B. HERO SECTION (Upgraded to match uploaded reference layout) */}
      <section className="bg-dot-grid relative overflow-hidden pt-10 pb-0 sm:pt-16">
        <Container className="pb-16 sm:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Hero Column */}
            <div className="space-y-7 lg:col-span-6">
              {/* Avatar / Operator Stack + Trust Label */}
              <div className="inline-flex items-center gap-3">
                <div className="flex -space-x-2" aria-hidden="true">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--background)] bg-[#1C2024] text-[10px] font-bold text-white">
                    SI
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--background)] bg-[#0284C7] text-[10px] font-bold text-white">
                    SO
                  </span>
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--background)] bg-[#15803D] text-[10px] font-bold text-white">
                    WZ
                  </span>
                </div>
                <span className="text-xs font-medium text-[var(--muted-foreground)]">
                  Managed SIEM &amp; SOAR built for modern security teams
                </span>
              </div>

              {/* Display Headline */}
              <h1 className="text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                Cybersecurity Without the Complexity
              </h1>

              {/* Supporting Copy */}
              <p className="max-w-xl text-base leading-relaxed text-[var(--muted-foreground)]">
                Monitor, detect and respond to cyber threats with intelligent
                security monitoring and automated incident response. Protect
                your business without building your own Security Operations
                Centre.
              </p>

              {/* Side-by-Side Pill Buttons (Light Secondary Left, Dark Primary Right) */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/docs/getting-started"
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--secondary)] px-6 text-sm font-semibold text-[var(--secondary-foreground)] transition-opacity hover:opacity-85"
                >
                  Explore Platform
                </Link>
                <a
                  href={`${baseSoc}/register`}
                  className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--primary)] px-7 text-sm font-semibold text-[var(--primary-foreground)] shadow-sm transition-opacity hover:opacity-90"
                >
                  Get Started
                </a>
              </div>

              {/* 3-Column Divided Key Architecture Pillars */}
              <div className="grid max-w-lg grid-cols-3 pt-4">
                <div className="pr-5">
                  <p className="font-mono text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
                    24/7
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    Continuous SIEM
                  </p>
                </div>
                <div className="border-x border-[var(--border)] px-5">
                  <p className="font-mono text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
                    3-Tier
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    Policy-Gated SOAR
                  </p>
                </div>
                <div className="pl-5">
                  <p className="font-mono text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
                    5-Layer
                  </p>
                  <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                    Tenant Isolation
                  </p>
                </div>
              </div>
            </div>

            {/* Right Hero Column — Layered macOS Window + Floating Cards */}
            <div className="relative lg:col-span-6">
              {/* Outer Browser Frame */}
              <div className="relative mx-auto max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)]/80 p-5 shadow-xl backdrop-blur-md sm:p-6">
                {/* Traffic Lights & Address Bar */}
                <div className="flex items-center gap-3 pb-5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
                  </div>
                  <div className="h-2.5 flex-1 rounded-full bg-[var(--surface-muted)]" />
                </div>

                {/* Window Title Row */}
                <div className="flex items-center justify-between pb-5">
                  <h2 className="text-base font-semibold text-[var(--foreground)]">
                    Security Overview
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--success-surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--success)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                    Live
                  </span>
                </div>

                {/* Overlapping Split Cards: Posture Score (Left) + Threat Prevention (Tilted Right) */}
                <div className="grid gap-4 sm:grid-cols-12">
                  {/* Left Card: Protection Score */}
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm sm:col-span-6">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted-foreground)]">
                      <span>Protection Posture</span>
                      <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>

                    <div className="mt-3 flex items-baseline gap-2.5">
                      <span className="font-mono text-3xl font-semibold tabular-nums text-[var(--foreground)]">
                        92
                      </span>
                      <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--foreground)]">
                        Verified
                      </span>
                    </div>

                    {/* Mini Vertical Bar Equalizer */}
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
                      Continuous telemetry{' '}
                      <span className="font-mono font-semibold text-[var(--foreground)]">
                        | Wazuh 4.14
                      </span>
                    </p>
                  </div>

                  {/* Right Card: Threat Prevention (Slightly rotated floating card) */}
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-lg sm:col-span-6 sm:-rotate-2 sm:scale-[1.03]">
                    <h3 className="text-xs font-semibold text-[var(--foreground)]">
                      Threat Prevention
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-[11px]">
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <Shield className="h-3.5 w-3.5" />
                          </span>
                          <span>Brute-Force Blocked</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--foreground)]">
                          Tier 2
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <FileCheck className="h-3.5 w-3.5" />
                          </span>
                          <span>FIM Integrity Guard</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--foreground)]">
                          Tier 1
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <Lock className="h-3.5 w-3.5" />
                          </span>
                          <span>Host Containment</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--foreground)]">
                          Tier 3
                        </span>
                      </li>
                      <li className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-[var(--muted-foreground)]">
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--foreground)]">
                            <AlertTriangle className="h-3.5 w-3.5" />
                          </span>
                          <span>CVE Tracking</span>
                        </div>
                        <span className="font-mono font-semibold text-[var(--foreground)]">
                          Active
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Staggered Bottom Floating Strip 1: Code / Endpoint Integrity */}
                <div className="mt-4 sm:-ml-6 sm:mr-12 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-muted)] text-[var(--foreground)]">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[var(--foreground)]">
                        Endpoint &amp; File Integrity
                      </p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">
                        Windows &amp; Linux agents enrolled with short-lived tokens
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--success)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                      Active
                    </span>
                    <ChevronRight className="h-4 w-4 text-[var(--muted-foreground)]" />
                  </div>
                </div>

                {/* Staggered Bottom Floating Strip 2: Data Protection & SOAR */}
                <div className="mt-3 sm:ml-10 sm:-mr-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-md flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-muted)] text-[var(--foreground)]">
                      <Lock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[var(--foreground)]">
                        Tenant Isolation &amp; Vault Secrets
                      </p>
                      <p className="text-[11px] text-[var(--muted-foreground)]">
                        Normalized telemetry is encrypted and tenant-scoped
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--success-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--success)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                      Active
                    </span>
                    <ChevronRight className="h-4 w-4 text-[var(--muted-foreground)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>

        {/* Bottom Enterprise Architecture Standards Bar (Matching the white bottom strip in uploaded design) */}
        <div className="border-t border-[var(--border)] bg-[var(--surface)] py-6">
          <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <p className="text-xs font-medium text-[var(--muted-foreground)]">
              Built on Enterprise Open Security &amp; Orchestration Standards:
            </p>
            <div className="flex flex-wrap items-center gap-8 sm:gap-12 text-sm font-bold tracking-tight text-[var(--foreground)] opacity-80">
              <span>WAZUH SIEM</span>
              <span>Shuffle SOAR</span>
              <span>OpenSearch Indexer</span>
              <span>HashiCorp Vault</span>
            </div>
          </Container>
        </div>
      </section>

      {/* C. SECURITY PROBLEM SECTION */}
      <section className="py-16 sm:py-20" aria-labelledby="challenges-heading">
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              The Operational Gap
            </p>
            <h2
              id="challenges-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Why traditional security operations fail modern businesses
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
              Building an in-house Security Operations Centre requires
              round-the-clock analysts, complex SIEM infrastructure, and
              continuous rule tuning. Without it, critical threats go unnoticed.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SECURITY_CHALLENGES.map((item) => {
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

      {/* D. PRODUCT CAPABILITIES SECTION */}
      <section
        id="product"
        className="py-16 sm:py-20"
        aria-labelledby="capabilities-heading"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Platform Capabilities
            </p>
            <h2
              id="capabilities-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Unified detection, investigation, and response in one control plane
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
              logClerk abstracts the operational overhead of Wazuh SIEM and
              Shuffle SOAR behind a clean, tenant-isolated SaaS interface.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRODUCT_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <SurfaceCard key={cap.title} className="space-y-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[var(--surface-muted)] text-[var(--accent)]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">
                    {cap.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                    {cap.description}
                  </p>
                </SurfaceCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* E. HOW LOGCLERK WORKS SECTION */}
      <section
        className="py-16 sm:py-20"
        aria-labelledby="how-it-works-heading"
      >
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Operational Workflow
            </p>
            <h2
              id="how-it-works-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              How logClerk works from onboarding to automated containment
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <SurfaceCard key={item.step} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                    STEP {item.step}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                </div>
                <h3 className="text-base font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {item.description}
                </p>
              </SurfaceCard>
            ))}
          </div>
        </Container>
      </section>

      {/* F. AUDIENCE & SOLUTIONS SECTION */}
      <section className="py-16 sm:py-20" aria-labelledby="audience-heading">
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Solutions by Organization Type
              </p>
              <h2
                id="audience-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Tailored deployment models for SMEs, tech teams, and enterprises
              </h2>
            </div>
            <Link
              href="/solutions"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>View all industry solutions</span>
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
                    <span>Explore architecture</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </SurfaceCard>
              );
            })}
          </div>
        </Container>
      </section>

      {/* G. PRICING PREVIEW SECTION */}
      <section
        className="py-16 sm:py-20"
        aria-labelledby="pricing-preview-heading"
      >
        <Container className="space-y-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Transparent Subscriptions
              </p>
              <h2
                id="pricing-preview-heading"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                Predictable pricing scaled by endpoint allowance
              </h2>
              <p className="text-sm text-[var(--muted-foreground)]">
                Start with automated SIEM/SOAR monitoring on shared managed
                infrastructure, or upgrade to human-assisted SOC review and
                dedicated single-tenant environments.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Compare all plans &amp; retention tiers</span>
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
                      <StatusBadge variant="info">Most Popular</StatusBadge>
                    )}
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    {plan.tagline}
                  </p>
                  <div className="border-y border-[var(--border)] py-4">
                    <p className="font-mono text-2xl font-semibold tabular-nums text-[var(--foreground)]">
                      {plan.monthlyPriceNgn}
                    </p>
                    <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                      {plan.endpointAllowance} • {plan.retentionPolicy}
                    </p>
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
        </Container>
      </section>

      {/* H. TRUST AND SECURITY SECTION */}
      <section className="py-16 sm:py-20" aria-labelledby="trust-heading">
        <Container className="space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Trust &amp; Architecture Governance
            </p>
            <h2
              id="trust-heading"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              Engineered for strict tenant isolation and verifiable control
            </h2>
            <p className="text-sm text-[var(--muted-foreground)] sm:text-base">
              Security is enforced at the architectural boundary. Privileged
              SIEM and SOAR credentials never reach the browser, and every
              administrative or automated action is recorded in an immutable
              audit trail.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <SurfaceCard className="space-y-2.5">
              <Lock className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
              <h3 className="text-sm font-semibold">Strict Tenant Isolation</h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Tenant context is derived strictly from authenticated
                memberships and verified infrastructure mappings—never from
                untrusted client payloads.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <ShieldCheck
                className="h-5 w-5 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold">
                MFA &amp; Granular RBAC
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                TOTP Multi-Factor Authentication, short-lived access tokens with
                refresh rotation, and role-specific permissions for Owners,
                Security Managers, IT Admins, and Auditors.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <Workflow
                className="h-5 w-5 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold">
                No Arbitrary Remote Shell
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                logClerk prohibits arbitrary remote command execution. Only
                allowlisted, parameterized Shuffle SOAR workflows can run, with
                mandatory approval gates for high-impact actions.
              </p>
            </SurfaceCard>

            <SurfaceCard className="space-y-2.5">
              <FileText
                className="h-5 w-5 text-[var(--accent)]"
                aria-hidden="true"
              />
              <h3 className="text-sm font-semibold">
                Data Minimization &amp; Privacy
              </h3>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Aligned with Nigeria Data Protection Act (NDPA) principles:
                application databases store normalized alert metadata while
                secrets remain in dedicated Vault storage.
              </p>
            </SurfaceCard>
          </div>
        </Container>
      </section>

      {/* I. FINAL CTA SECTION */}
      <section className="py-16 sm:py-20" aria-labelledby="cta-heading">
        <Container>
          <SurfaceCard className="flex flex-col items-start justify-between gap-6 bg-[var(--surface-muted)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <h2
                id="cta-heading"
                className="text-2xl font-semibold tracking-tight text-[var(--foreground)]"
              >
                Ready to gain continuous visibility across your endpoints?
              </h2>
              <p className="text-sm text-[var(--muted-foreground)]">
                Create your organization on the logClerk SOC control plane or
                speak with our engineering team about dedicated enterprise
                deployments.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`${baseSoc}/register`}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
              >
                Get Started
              </a>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 text-sm font-semibold text-[var(--foreground)] transition-colors hover:bg-[var(--surface-muted)]"
              >
                Contact Sales
              </Link>
            </div>
          </SurfaceCard>
        </Container>
      </section>
    </div>
  );
}
