'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Cpu,
  EyeOff,
  FileCheck,
  FileText,
  GraduationCap,
  KeyRound,
  Landmark,
  Layers,
  Lock,
  Plus,
  Server,
  ShieldAlert,
  ShieldCheck,
  Users,
  Workflow,
} from 'lucide-react';
import { EditorialCursor } from '@/components/landing/EditorialCursor';
import { HeroThreatMeshCanvas } from '@/components/landing/HeroThreatMeshCanvas';
import {
  SocVisualStage,
  type SocStageKey,
} from '@/components/landing/SocVisualStage';
import { TelemetryReachCanvas } from '@/components/landing/TelemetryReachCanvas';
import { PRICING_PLANS } from '@/lib/pricing-data';
import {
  COMPETITOR_COMPARISON_MATRIX,
  LANDING_FAQ_ITEMS,
} from '@/lib/seo-config';

const MARQUEE_ITEMS = [
  'WINDOWS & LINUX SIEM',
  'EVIDENCE-FIRST AI ANALYST',
  'TENANT-SCOPED AI COPILOT',
  '3-TIER APPROVAL SOAR',
  'ACTIVE DIRECTORY & SYSLOG',
  '5-LAYER TENANT ISOLATION',
  'NDPA AUDIT GOVERNANCE',
  'NAIRA BILLING VIA PAYSTACK',
] as const;

const PLATFORM_MODULES: {
  id: SocStageKey;
  num: string;
  title: string;
  summary: string;
  tag: string;
}[] = [
  {
    id: 'siem',
    num: '01',
    title: 'Continuous Endpoint & Server SIEM',
    summary:
      'Agent-based monitoring for Windows Server, Windows 10/11, Ubuntu, Debian, RHEL & Proxmox covering logins, FIM, processes, and CVEs.',
    tag: 'AVAILABLE NOW',
  },
  {
    id: 'ai-analyst',
    num: '02',
    title: 'Evidence-First AI Security Analyst',
    summary:
      'Correlates 48 raw log spikes into 1 plain-English incident with source-linked evidence, hypotheses, and MITRE ATT&CK context.',
    tag: '48 → 1 NOISE RATIO',
  },
  {
    id: 'copilot',
    num: '03',
    title: 'Tenant-Scoped AI Security Copilot',
    summary:
      'Ask plain-English questions across endpoints and incidents via 9 read-only allowlisted tools—never raw DB or shell access.',
    tag: '9 ALLOWLISTED TOOLS',
  },
  {
    id: 'threat-hunting',
    num: '04',
    title: 'Bounded AI Threat Hunting',
    summary:
      'Converts natural-language hunt goals into field-validated searches with hard time/result bounds and JSON/CSV/Markdown export.',
    tag: 'SCHEMA VALIDATED',
  },
  {
    id: 'soar-gates',
    num: '05',
    title: '3-Tier Approval-Gated SOAR',
    summary:
      'Automates safe enrichment and reversible IP blocks while requiring explicit human approval before host isolation.',
    tag: 'HUMAN-APPROVED',
  },
  {
    id: 'isolation',
    num: '06',
    title: '5-Layer Isolation & MSP Console',
    summary:
      'Adversarially verified multi-tenant isolation, tamper-evident audit trails, and monthly executive PDF reports for SMEs & MSPs.',
    tag: '100% ISOLATED',
  },
];

const BUSINESS_RISKS = [
  {
    num: '01',
    title: 'Ransomware & Extortion Attacks',
    description:
      'Attackers encrypt business databases and file shares after slipping through unmonitored servers or exposed remote desktop ports.',
    icon: ShieldAlert,
  },
  {
    num: '02',
    title: 'Compromised Staff & Admin Accounts',
    description:
      'Stolen passwords and repeated brute-force attempts let intruders impersonate legitimate staff across servers and apps.',
    icon: KeyRound,
  },
  {
    num: '03',
    title: 'Exposed & Unpatched Servers',
    description:
      'Internet-facing Linux and Windows hosts run outdated packages with known CVEs that automated bots exploit within hours.',
    icon: Server,
  },
  {
    num: '04',
    title: 'Unauthorized File & Config Tampering',
    description:
      'Subtle edits to system permissions, sudoers rules, or payment configs go unseen until funds or customer records are compromised.',
    icon: FileCheck,
  },
  {
    num: '05',
    title: 'Alert Noise & Slow Response',
    description:
      'Raw server logs generate thousands of cryptic lines. Without automated correlation, lean IT teams miss real active breaches.',
    icon: Clock,
  },
  {
    num: '06',
    title: 'No Visibility for Leadership or Clients',
    description:
      'Founders, financial partners, and regulators increasingly demand verifiable proof of continuous monitoring and incident tracking.',
    icon: EyeOff,
  },
] as const;

const FIVE_PILLARS = [
  {
    num: '01',
    title: 'Built for African SMEs',
    body: 'Predictable Naira (₦) pricing via Paystack and practical onboarding for lean IT teams.',
  },
  {
    num: '02',
    title: 'Beyond Endpoints',
    body: 'Windows, Linux, Active Directory, and Proxmox/Syslog today—firewalls and cloud next.',
  },
  {
    num: '03',
    title: 'Zero Log Noise',
    body: 'Plain-English incident briefs with severity, supporting evidence, and clear next actions.',
  },
  {
    num: '04',
    title: 'Approval-Gated SOAR',
    body: 'Reversible blocks run by policy; high-impact server isolation always waits for human sign-off.',
  },
  {
    num: '05',
    title: 'Partner-Ready MSPs',
    body: 'Multi-organization switching, strict tenant boundaries, and monthly co-branded client PDFs.',
  },
] as const;

const COVERAGE_CLUSTERS = [
  {
    id: 'endpoints',
    title: 'Windows & Linux Endpoints & Servers',
    status: 'Available Now',
    tone: 'available' as const,
    detail:
      'Continuous agent monitoring for Windows Server, Windows 10/11, Ubuntu, Debian, and RHEL—covering logins, FIM, processes, and CVEs.',
  },
  {
    id: 'identity',
    title: 'Active Directory & Identity Infrastructure',
    status: 'Available Now',
    tone: 'available' as const,
    detail:
      'Monitor Domain Controller auth bursts, privileged group changes, and lockouts; Microsoft 365 & Entra ID connectors in active development.',
  },
  {
    id: 'virtualization',
    title: 'Virtualization & On-Premise Syslog',
    status: 'Available Now',
    tone: 'available' as const,
    detail:
      'Protect Proxmox VE, Linux KVM hypervisors, and standard RFC 5424 syslog appliances with config integrity and SSH access monitoring.',
  },
  {
    id: 'firewalls',
    title: 'Network Firewalls & VPN Gateways',
    status: 'In Development',
    tone: 'dev' as const,
    detail:
      'Standard syslog supported today, with dedicated Fortinet FortiGate and Cisco ASA/Firepower detection packs in active development.',
  },
  {
    id: 'cloud',
    title: 'Cloud Infrastructure Audit Logs',
    status: 'Planned',
    tone: 'planned' as const,
    detail:
      'Planned control-plane connectors for AWS CloudTrail, Microsoft Azure Activity Logs, and Google Cloud Audit Logs.',
  },
  {
    id: 'msp',
    title: 'MSP & Multi-Client Environments',
    status: 'Available Now',
    tone: 'available' as const,
    detail:
      'Protect dozens of client organizations from one partner account with 5-layer isolation and monthly executive PDF reports.',
  },
] as const;

const INCIDENT_STEPS = [
  {
    step: '01',
    stage: 'DETECTED · 02:14 WAT',
    title: '48 rapid failed SSH logins hit payment-core-01',
    detail:
      'External IP 198.51.100.44 launches 48 failed root and admin authentication attempts against Ubuntu 24.04 production server payment-core-01.',
    badge: 'Rule 5712 · High Severity',
    command:
      'sshd[8412]: Failed password for root from 198.51.100.44 (x48 in 120s)',
  },
  {
    step: '02',
    stage: 'CORRELATED · T+0.8s',
    title: 'logClerk merges raw log spikes into 1 incident',
    detail:
      'Instead of flooding your inbox with 48 separate emails, logClerk correlates events by tenant, server hostname, source IP, and time window.',
    badge: '48 Raw Alerts → 1 Incident',
    command:
      'correlator: merged=48 tenant=org_fintech_ng key=payment-core-01:198.51.100.44',
  },
  {
    step: '03',
    stage: 'AI BRIEF · T+2.1s',
    title: 'Plain-English severity rating & MITRE action plan',
    detail:
      'Your dashboard and email alert show which server is targeted, attacker reputation (Abuse Score 94%), and the exact recommended next step.',
    badge: 'INC-2026-0419 · MITRE T1110.001',
    command:
      'ai-analyst: summary_ready confidence=0.96 evidence=/var/log/auth.log',
  },
  {
    step: '04',
    stage: 'POLICY GATE · T+3.4s',
    title: 'Safe containment runs; high-impact waits for you',
    detail:
      'Threat-intel enrichment and a temporary reversible 60-min IP block run via Tier-2 policy, while full server isolation awaits your one-click approval.',
    badge: '3-Tier Policy Gate Enforced',
    command:
      'soar-policy: tier2_ip_block=APPLIED(60m) | tier3_isolate=AWAITING_APPROVAL',
  },
  {
    step: '05',
    stage: 'AUDITED · SEALED',
    title: 'Tamper-evident timeline & executive PDF updated',
    detail:
      'The append-only audit ledger logs the SOAR outcome, approver identity, and rolls the resolved incident into your monthly leadership PDF report.',
    badge: 'Append-Only Ledger Verified',
    command:
      'audit-ledger: sha256_sealed actor=policy_tier2 report=monthly_posture.pdf',
  },
] as const;

const EIGHT_QUESTIONS = [
  {
    q: '1. What happened?',
    a: 'Sustained SSH credential brute-force attack against root & admin accounts.',
  },
  { q: '2. Which asset?', a: 'payment-core-01 (Ubuntu 24.04 · 10.10.2.15)' },
  {
    q: '3. How severe?',
    a: 'HIGH Severity (Priority P2 — Active External Threat)',
  },
  {
    q: '4. Why detected?',
    a: 'Rule 5712 triggered after 48 failed auth events within 120 seconds.',
  },
  {
    q: '5. What evidence?',
    a: '/var/log/auth.log · Source IP 198.51.100.44 (Abuse Score 94%)',
  },
  {
    q: '6. Recommended action?',
    a: 'Keep reversible firewall block active; enforce SSH key-only auth.',
  },
  {
    q: '7. Response run?',
    a: 'Yes — Reversible 60-min IP block applied via Tier-2 policy automation.',
  },
  {
    q: '8. Who approved it?',
    a: 'Tier-2 Pre-Authorized Policy (Tier-3 isolation awaits human sign-off).',
  },
] as const;

const TERMINAL_LINES = [
  {
    status: 'OK',
    text: 'AGENT_ENROLLED   host=payment-core-01 os=ubuntu-24.04 tls=verified',
  },
  {
    status: 'OK',
    text: 'TELEMETRY_SYNC   endpoints=32/32 online=31 posture_score=92/100',
  },
  {
    status: 'WARN',
    text: 'RULE_5712_MATCH  src=198.51.100.44 failed_ssh=48 window=120s',
  },
  {
    status: 'OK',
    text: 'CORRELATE_48_TO_1 incident=INC-2026-0419 mitre=T1110.001',
  },
  {
    status: 'OK',
    text: 'AI_ANALYST_BRIEF  facts=verified hypotheses=labeled raw_db=DENIED',
  },
  {
    status: 'OK',
    text: 'SOAR_TIER2_BLOCK  action=iptables_temp_block ttl=3600s reversible=true',
  },
  {
    status: 'GATE',
    text: 'SOAR_TIER3_HOLD   action=host_network_isolation awaiting=HUMAN_APPROVAL',
  },
] as const;

const AUDIENCE_SEGMENTS = [
  {
    title: 'Small & Medium Businesses',
    desc: 'Continuous monitoring, clear incident briefs & predictable Naira pricing without hiring an in-house SOC.',
    icon: Building2,
    href: '/solutions#small-businesses',
  },
  {
    title: 'MSPs & IT Providers',
    desc: 'Protect dozens of clients from one partner console with 5-layer isolation & monthly client PDF reports.',
    icon: Users,
    href: '/partners',
  },
  {
    title: 'FinTech & SaaS Teams',
    desc: 'Secure Linux production fleets, payment databases & developer hosts with FIM, CVE tracking & gated SOAR.',
    icon: Cpu,
    href: '/solutions#technology-companies',
  },
  {
    title: 'Financial Services',
    desc: 'Enforce TOTP MFA, granular RBAC, tamper-evident audit trails, and mandatory high-impact approvals.',
    icon: Landmark,
    href: '/solutions#financial-services',
  },
  {
    title: 'Schools & Campuses',
    desc: 'Segment campus servers, registries, and computer labs into endpoint groups with unified threat visibility.',
    icon: GraduationCap,
    href: '/solutions#education',
  },
  {
    title: 'Regulated Enterprise',
    desc: 'Dedicated single-tenant SIEM & SOAR stack, private-hosted AI routing, custom retention & agreed SLA.',
    icon: Layers,
    href: '/solutions#enterprise',
  },
] as const;

export function EditorialLanding({
  socConsoleUrl,
}: {
  socConsoleUrl: string;
}): React.JSX.Element {
  const baseSoc = socConsoleUrl.replace(/\/$/, '');

  const [activeModule, setActiveModule] = React.useState<SocStageKey>('siem');
  const [activeCluster, setActiveCluster] = React.useState<string>('endpoints');
  const [activeStepIdx, setActiveStepIdx] = React.useState<number>(0);
  const [showBrief, setShowBrief] = React.useState<boolean>(false);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(0);
  const [visibleLines, setVisibleLines] = React.useState<number>(
    TERMINAL_LINES.length,
  );

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    let count = 3;
    setVisibleLines(count);
    const id = window.setInterval(() => {
      count = count >= TERMINAL_LINES.length ? 3 : count + 1;
      setVisibleLines(count);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  const activeModuleIndex =
    PLATFORM_MODULES.findIndex((m) => m.id === activeModule) + 1;
  const currentStep = INCIDENT_STEPS[activeStepIdx];

  return (
    <div className="bg-[#fffbfa] text-[#0a081c]">
      <EditorialCursor />

      {/* =================================================================== */}
      {/* 01 · DARK MIDNIGHT HERO                                             */}
      {/* =================================================================== */}
      <section
        data-dark-hero="true"
        className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden bg-[#0a081c] pt-28 text-[#fffbfa]"
      >
        <HeroThreatMeshCanvas />

        <div className="lc-container relative z-10 flex flex-1 flex-col justify-center py-12 sm:py-16">
          {/* Live SOC Telemetry Eyebrow */}
          <div className="inline-flex w-fit flex-wrap items-center gap-2.5 rounded-full border border-white/14 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#97e2e8]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="lc-pulse-ring absolute inline-flex h-full w-full rounded-full bg-[#e5582c]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e5582c]" />
            </span>
            <span>BLUE &amp; RED TEAM SECURITY OPERATIONS</span>
            <span className="text-white/30">/</span>
            <span className="text-[#fffbfa]/80">
              BUILT FOR AFRICAN SMEs &amp; MSPs
            </span>
          </div>

          {/* 3-Treatment Monumental Boldonse H1 */}
          <h1 className="lc-hero-h1 mt-8 max-w-6xl uppercase">
            <span className="block text-[#fffbfa]">Know when you’re</span>
            <span className="block text-[#97e2e8]">under attack.</span>
            <span className="lc-stroke-light block">Act with proof.</span>
          </h1>

          {/* Subtitle + Pill CTA Bar */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <p className="max-w-xl text-base leading-relaxed text-[#fffbfa]/74 sm:text-lg lg:col-span-6">
              Continuous Windows &amp; Linux security monitoring, plain-English
              AI investigations, and approval-gated SOAR response — without the
              cost of building an in-house SOC.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 lg:col-span-6 lg:justify-end">
              <Link
                href="/contact?type=SECURITY_ASSESSMENT"
                className="inline-flex h-13 items-center gap-2 rounded-full bg-[#e5582c] px-7 text-sm font-semibold text-[#fffbfa] shadow-lg transition-colors hover:bg-[#cf4920]"
              >
                <span>Get a Security Assessment</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-logclerk-responds"
                className="inline-flex h-13 items-center gap-2 rounded-full border border-white/22 bg-white/[0.04] px-7 text-sm font-semibold text-[#fffbfa] transition-colors hover:bg-white/10"
              >
                <span>See How It Works</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3-Column Operational KPI Strip */}
          <div className="mt-14 grid gap-6 border-t border-white/14 pt-8 sm:grid-cols-3">
            <div>
              <p className="font-mono text-2xl font-semibold text-[#97e2e8] sm:text-3xl">
                48 → 1
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#fffbfa]">
                Alert Noise Reduction Ratio
              </p>
              <p className="mt-1 text-xs text-[#fffbfa]/58">
                Raw brute-force bursts correlated into 1 clear incident brief.
              </p>
            </div>
            <div className="sm:border-l sm:border-white/14 sm:pl-6">
              <p className="font-mono text-2xl font-semibold text-[#fffbfa] sm:text-3xl">
                &lt; 10 min
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#fffbfa]">
                First Endpoint Onboarding
              </p>
              <p className="mt-1 text-xs text-[#fffbfa]/58">
                Short-lived enrollment tokens for Linux Bash &amp; Windows
                PowerShell.
              </p>
            </div>
            <div className="sm:border-l sm:border-white/14 sm:pl-6">
              <p className="font-mono text-2xl font-semibold text-[#e5582c] sm:text-3xl">
                100% Isolated
              </p>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.12em] text-[#fffbfa]">
                5-Layer Multi-Tenant Security
              </p>
              <p className="mt-1 text-xs text-[#fffbfa]/58">
                Adversarially verified per release with append-only audit logs.
              </p>
            </div>
          </div>
        </div>

        {/* Full-Bleed Protocol & Capability Marquee */}
        <div className="relative z-10 overflow-hidden border-t border-white/12 bg-[#12102c] py-3.5">
          <div className="lc-marquee-track font-mono text-[11px] uppercase tracking-[0.18em] text-[#fffbfa]/78">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex shrink-0 items-center gap-8 pr-8">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="inline-flex items-center gap-8 whitespace-nowrap"
                  >
                    <span>{item}</span>
                    <span className="text-[#97e2e8]" aria-hidden="true">
                      ◇
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 02 · INTERACTIVE 6-MODULE SOC PLATFORM ENGINE (CLOUD WHITE)         */}
      {/* =================================================================== */}
      <section
        id="platform"
        aria-labelledby="platform-engine-heading"
        className="border-b border-[#0a081c]/12 bg-[#fffbfa] py-20 sm:py-28"
      >
        <div className="lc-container space-y-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#0a081c]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003399]">
                02 / MANAGED SOC PLATFORM ENGINE
              </p>
              <h2
                id="platform-engine-heading"
                className="lc-section-title text-[#0a081c]"
              >
                One security console. Six operational engines.
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <span className="font-mono text-2xl font-semibold tabular-nums text-[#0a081c]">
                0{activeModuleIndex}
                <span className="text-[#525166]/55"> / 06</span>
              </span>
              <Link
                href="/docs/ai-security-analyst-and-copilot"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#003399] hover:underline"
              >
                <span>AI Architecture Docs</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Interactive 6-Row Swiss Hairline Selector */}
            <div className="divide-y divide-[#0a081c]/12 border-y border-[#0a081c]/12 lg:col-span-5">
              {PLATFORM_MODULES.map((mod) => {
                const isActive = mod.id === activeModule;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModule(mod.id)}
                    onMouseEnter={() => setActiveModule(mod.id)}
                    className={`group flex w-full flex-col gap-2 px-4 py-5 text-left transition-colors ${
                      isActive ? 'bg-[#ecf1e5]' : 'hover:bg-[#ecf1e5]/55'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs font-bold ${
                            isActive ? 'text-[#e5582c]' : 'text-[#003399]'
                          }`}
                        >
                          {mod.num}
                        </span>
                        <span className="text-base font-semibold text-[#0a081c]">
                          {mod.title}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full border border-[#0a081c]/14 bg-[#fffbfa] px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-[#525166]">
                        {mod.tag}
                      </span>
                    </div>
                    <p className="pl-7 text-xs leading-relaxed text-[#525166]">
                      {mod.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Sticky Live Telemetry Stage */}
            <div className="lg:sticky lg:top-24 lg:col-span-7">
              <SocVisualStage activeKey={activeModule} />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 03 · BUSINESS RISK 3x2 SWISS HAIRLINE GRID + 5 PILLARS (SAGE MIST)  */}
      {/* =================================================================== */}
      <section
        aria-labelledby="challenges-heading"
        className="border-b border-[#0a081c]/12 bg-[#ecf1e5] py-20 sm:py-28"
      >
        <div className="lc-container space-y-14">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-8">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e5582c]">
                03 / THE BUSINESS RISK
              </p>
              <h2
                id="challenges-heading"
                className="lc-section-title text-[#0a081c]"
              >
                Most breaches hide in everyday server logs until systems go
                dark.
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#525166] lg:col-span-4">
              Running an in-house 24/7 SOC and self-hosted SIEM costs tens of
              millions of Naira a year. logClerk delivers clear, continuous
              protection at predictable SME pricing.
            </p>
          </div>

          {/* 3x2 Swiss Hairline Grid */}
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#0a081c]/14 bg-[#0a081c]/14 sm:grid-cols-2 lg:grid-cols-3">
            {BUSINESS_RISKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="flex flex-col justify-between bg-[#fffbfa] p-7 transition-colors hover:bg-[#fcfaf7]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#003399]">
                        RISK // {item.num}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0a081c]/12 bg-[#ecf1e5] text-[#0a081c]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-[#0a081c]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#525166]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Five Competitive Pillars Strip */}
          <div className="space-y-5 pt-2">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003399]">
              WHY GROWING ORGANIZATIONS CHOOSE LOGCLERK
            </p>
            <div className="grid gap-px overflow-hidden rounded-xl border border-[#0a081c]/14 bg-[#0a081c]/14 sm:grid-cols-2 lg:grid-cols-5">
              {FIVE_PILLARS.map((pillar) => (
                <div key={pillar.num} className="bg-[#ecf1e5] p-5">
                  <span className="font-mono text-[11px] font-bold text-[#e5582c]">
                    {pillar.num}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-[#0a081c]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#525166]">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 04 · TELEMETRY COVERAGE + POLAR AZIMUTHAL RADAR (CLOUD WHITE)       */}
      {/* =================================================================== */}
      <section
        aria-labelledby="coverage-heading"
        className="border-b border-[#0a081c]/12 bg-[#fffbfa] py-20 sm:py-28"
      >
        <div className="lc-container space-y-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#0a081c]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003399]">
                04 / WHAT LOGCLERK PROTECTS
              </p>
              <h2
                id="coverage-heading"
                className="lc-section-title text-[#0a081c]"
              >
                Transparent visibility across endpoints, identity &amp;
                perimeter.
              </h2>
            </div>
            <Link
              href="/integrations"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0a081c]/18 px-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0a081c] transition-colors hover:bg-[#ecf1e5]"
            >
              <span>Explore All 11 Integrations</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left: Interactive Status-Labelled Telemetry List */}
            <div className="divide-y divide-[#0a081c]/12 border-y border-[#0a081c]/12 lg:col-span-7">
              {COVERAGE_CLUSTERS.map((item) => {
                const isSelected = activeCluster === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveCluster(item.id)}
                    onClick={() => setActiveCluster(item.id)}
                    className={`flex w-full flex-col gap-2 px-4 py-5 text-left transition-colors ${
                      isSelected ? 'bg-[#ecf1e5]' : 'hover:bg-[#ecf1e5]/50'
                    }`}
                  >
                    <div className="flex w-full flex-wrap items-center justify-between gap-2">
                      <span className="text-base font-semibold text-[#0a081c]">
                        {item.title}
                      </span>
                      <span
                        className={`rounded-full px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                          item.tone === 'available'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.tone === 'dev'
                              ? 'bg-[#edf2ff] text-[#003399]'
                              : 'bg-[#0a081c]/8 text-[#525166]'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#525166]">
                      {item.detail}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right: Polar Azimuthal Telemetry Disc */}
            <div className="flex justify-center lg:col-span-5">
              <TelemetryReachCanvas activeClusterId={activeCluster} />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 05 · INTERACTIVE 5-STEP REAL INCIDENT WALKTHROUGH (SAGE MIST)       */}
      {/* =================================================================== */}
      <section
        id="how-logclerk-responds"
        aria-labelledby="walkthrough-heading"
        className="border-b border-[#0a081c]/12 bg-[#ecf1e5] py-20 sm:py-28"
      >
        <div className="lc-container space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e5582c]">
              05 / REAL INCIDENT WALKTHROUGH
            </p>
            <h2
              id="walkthrough-heading"
              className="lc-section-title text-[#0a081c]"
            >
              From suspicious SSH spike to verified containment in 5 steps.
            </h2>
            <p className="text-sm leading-relaxed text-[#525166] sm:text-base">
              Click any step below to trace how logClerk handles an active
              brute-force attack on{' '}
              <code className="rounded bg-[#0a081c]/8 px-1.5 py-0.5 font-mono text-xs text-[#0a081c]">
                payment-core-01
              </code>{' '}
              without waking your team with 48 cryptic emails.
            </p>
          </div>

          {/* 5-Step Interactive Horizontal Timeline */}
          <div className="grid gap-px overflow-hidden rounded-2xl border border-[#0a081c]/14 bg-[#0a081c]/14 lg:grid-cols-5">
            {INCIDENT_STEPS.map((item, idx) => {
              const active = idx === activeStepIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`flex flex-col justify-between p-5 text-left transition-colors ${
                    active
                      ? 'bg-[#0a081c] text-[#fffbfa]'
                      : 'bg-[#fffbfa] text-[#0a081c] hover:bg-[#fffbfa]/80'
                  }`}
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span
                        className={active ? 'text-[#e5582c]' : 'text-[#003399]'}
                      >
                        STEP {item.step}
                      </span>
                      <span
                        className={active ? 'text-[#97e2e8]' : 'text-[#525166]'}
                      >
                        {item.stage.split(' · ')[0]}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <p
                    className={`mt-4 border-t pt-3 font-mono text-[10px] ${
                      active
                        ? 'border-white/15 text-[#97e2e8]'
                        : 'border-[#0a081c]/10 text-[#525166]'
                    }`}
                  >
                    {item.badge}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail + Plain-English 8-Question Incident Brief Toggle */}
          <div className="rounded-2xl border border-[#0a081c]/14 bg-[#fffbfa] p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#003399]">
                  STEP {currentStep.step} // {currentStep.stage}
                </p>
                <h3 className="text-xl font-semibold text-[#0a081c]">
                  {currentStep.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#525166]">
                  {currentStep.detail}
                </p>
              </div>
              <div className="space-y-3 lg:col-span-5">
                <div className="rounded-xl border border-[#0a081c]/14 bg-[#0a081c] p-4 font-mono text-xs text-[#97e2e8]">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-white/50">
                    TELEMETRY TRACE
                  </p>
                  <p className="mt-2 break-words leading-relaxed">
                    $ {currentStep.command}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBrief((p) => !p)}
                  className="inline-flex w-full items-center justify-between rounded-xl border border-[#0a081c]/14 bg-[#ecf1e5] px-4 py-3 font-mono text-xs font-semibold text-[#0a081c] transition-colors hover:bg-[#e1ead6]"
                >
                  <span>
                    {showBrief ? 'Hide' : 'Inspect'} Full 8-Question Incident
                    Brief (INC-2026-0419)
                  </span>
                  <Plus
                    className={`h-4 w-4 transition-transform ${
                      showBrief ? 'rotate-45 text-[#e5582c]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>

            {showBrief && (
              <dl className="mt-6 grid gap-3 border-t border-[#0a081c]/12 pt-6 sm:grid-cols-2 lg:grid-cols-4">
                {EIGHT_QUESTIONS.map((item) => (
                  <div
                    key={item.q}
                    className="rounded-xl border border-[#0a081c]/10 bg-[#ecf1e5]/60 p-3.5 text-xs"
                  >
                    <dt className="font-semibold text-[#0a081c]">{item.q}</dt>
                    <dd className="mt-1 leading-relaxed text-[#525166]">
                      {item.a}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 06 · LIGHT-MODE OPERATIONAL TERMINAL + TRUST + INDUSTRIES           */}
      {/* =================================================================== */}
      <section
        id="ai-operations"
        aria-labelledby="trust-terminal-heading"
        className="border-b border-[#0a081c]/12 bg-[#fffbfa] py-20 sm:py-28"
      >
        <div className="lc-container space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left: Editorial Copy + 4 Trust Guarantees */}
            <div className="space-y-6 lg:col-span-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003399]">
                06 / GOVERNED AI &amp; VERIFIABLE TRUST
              </p>
              <h2
                id="trust-terminal-heading"
                className="lc-section-title text-[#0a081c]"
              >
                AI speed. Deterministic rules. Human command.
              </h2>
              <p className="text-sm leading-relaxed text-[#525166] sm:text-base">
                logClerk augments deterministic SIEM correlation with an
                evidence-first AI layer. Models never access raw databases, host
                shells, or cross-tenant data, and never isolate production
                systems autonomously.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#0a081c]/12 bg-[#ecf1e5]/55 p-4">
                  <Lock className="h-4 w-4 text-[#003399]" aria-hidden="true" />
                  <h3 className="mt-2 text-sm font-semibold">
                    5-Layer Tenant Isolation
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525166]">
                    JWT membership gates, repo tenant scoping, isolated agent
                    groups, KMS secrets &amp; signed SOAR context.
                  </p>
                </div>
                <div className="rounded-xl border border-[#0a081c]/12 bg-[#ecf1e5]/55 p-4">
                  <ShieldCheck
                    className="h-4 w-4 text-[#003399]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-2 text-sm font-semibold">
                    Tamper-Evident Audit Trail
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525166]">
                    Append-only ledger recording logins, MFA, role updates, and
                    SOAR approvals with zero delete endpoints.
                  </p>
                </div>
                <div className="rounded-xl border border-[#0a081c]/12 bg-[#ecf1e5]/55 p-4">
                  <Workflow
                    className="h-4 w-4 text-[#003399]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-2 text-sm font-semibold">
                    Allowlisted SOAR Only
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525166]">
                    Arbitrary remote shell commands are prohibited. Every active
                    action is schema-checked and audited.
                  </p>
                </div>
                <div className="rounded-xl border border-[#0a081c]/12 bg-[#ecf1e5]/55 p-4">
                  <FileText
                    className="h-4 w-4 text-[#003399]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-2 text-sm font-semibold">
                    NDPA Governance Ready
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#525166]">
                    Data minimization, encrypted KMS storage, DPA consent logs,
                    and preserved regulatory evidence exports.
                  </p>
                </div>
              </div>

              <Link
                href="/security"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#003399] hover:underline"
              >
                <span>Read Full Security &amp; NDPA Specification</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Right: TDNT Signature Light-Mode Framed Operational Terminal */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#0a081c]/16 bg-[#fffbfa] shadow-xl">
                <div className="flex items-center justify-between border-b border-[#0a081c]/12 bg-[#ecf1e5] px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#e5582c]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#003399]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0a081c]/25" />
                    <span className="ml-2 font-mono text-[11px] font-semibold text-[#0a081c]">
                      logclerk-soc-pipeline — live audit stream
                    </span>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-700">
                    ● DEMO STREAM
                  </span>
                </div>

                <div className="min-h-[300px] space-y-2.5 p-5 font-mono text-xs">
                  {TERMINAL_LINES.slice(0, visibleLines).map((line) => (
                    <div
                      key={line.text}
                      className="flex items-start gap-3 leading-relaxed"
                    >
                      <span
                        className={`mt-0.5 shrink-0 rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          line.status === 'OK'
                            ? 'bg-emerald-100 text-emerald-800'
                            : line.status === 'WARN'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-[#fff2ed] text-[#e5582c]'
                        }`}
                      >
                        {line.status}
                      </span>
                      <span className="break-all text-[#0a081c]">
                        {line.text}
                      </span>
                    </div>
                  ))}
                  <div className="pt-2 text-[#003399]">
                    <span>$ awaiting operator decision on INC-2026-0419 </span>
                    <span className="lc-blink inline-block text-[#e5582c]">
                      ▋
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#0a081c]/12 bg-[#ecf1e5]/65 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#525166]">
                  <span>8-DIMENSION POSTURE ADVISOR</span>
                  <span>7 EXPORTABLE AI SECURITY REPORTS</span>
                </div>
              </div>
            </div>
          </div>

          {/* Who We Protect — 6-Tile Hairline Segment Strip */}
          <div className="space-y-6 border-t border-[#0a081c]/12 pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003399]">
                  WHO WE PROTECT
                </p>
                <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#0a081c]">
                  Built for Nigerian &amp; African SMEs, tech teams &amp; MSPs
                </h3>
              </div>
              <Link
                href="/solutions"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#003399] hover:underline"
              >
                <span>View Industry Solutions</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-px overflow-hidden rounded-2xl border border-[#0a081c]/14 bg-[#0a081c]/14 sm:grid-cols-2 lg:grid-cols-3">
              {AUDIENCE_SEGMENTS.map((seg) => {
                const Icon = seg.icon;
                return (
                  <Link
                    key={seg.title}
                    href={seg.href}
                    className="group flex flex-col justify-between bg-[#fffbfa] p-6 transition-colors hover:bg-[#ecf1e5]"
                  >
                    <div className="space-y-3">
                      <Icon
                        className="h-4 w-4 text-[#003399]"
                        aria-hidden="true"
                      />
                      <h4 className="text-base font-semibold text-[#0a081c]">
                        {seg.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-[#525166]">
                        {seg.desc}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#003399] group-hover:text-[#e5582c]">
                      <span>Explore Solution</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 07 · PREDICTABLE NAIRA PRICING + COMPETITOR MATRIX (SAGE MIST)      */}
      {/* =================================================================== */}
      <section
        aria-labelledby="pricing-preview-heading"
        className="border-b border-[#0a081c]/12 bg-[#ecf1e5] py-20 sm:py-28"
      >
        <div className="lc-container space-y-14">
          <div className="flex flex-col justify-between gap-6 border-b border-[#0a081c]/12 pb-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#e5582c]">
                07 / PREDICTABLE NAIRA PRICING
              </p>
              <h2
                id="pricing-preview-heading"
                className="lc-section-title text-[#0a081c]"
              >
                Transparent tiers billed in Naira via Paystack.
              </h2>
              <p className="text-sm text-[#525166]">
                Every plan states exact endpoint allowances, fair-use ingestion,
                hot vs. archive retention, and human analyst coverage
                boundaries.
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[#0a081c]/18 bg-[#fffbfa] px-5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#0a081c] transition-colors hover:bg-[#0a081c] hover:text-[#fffbfa]"
            >
              <span>Full Plan Matrix</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* 3-Column Editorial Pricing Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_PLANS.slice(0, 3).map((plan) => {
              const isFocus = Boolean(plan.highlighted);
              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-2xl border p-7 ${
                    isFocus
                      ? 'border-[#0a081c] bg-[#0a081c] text-[#fffbfa] shadow-2xl'
                      : 'border-[#0a081c]/14 bg-[#fffbfa] text-[#0a081c]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold">{plan.name}</h3>
                      {isFocus && (
                        <span className="rounded-full bg-[#e5582c] px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#fffbfa]">
                          Recommended
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-xs leading-relaxed ${
                        isFocus ? 'text-white/72' : 'text-[#525166]'
                      }`}
                    >
                      {plan.tagline}
                    </p>

                    <div
                      className={`border-y py-5 ${
                        isFocus ? 'border-white/14' : 'border-[#0a081c]/12'
                      }`}
                    >
                      <p className="font-mono text-3xl font-semibold tabular-nums">
                        {plan.monthlyPriceNgn}
                      </p>
                      <p
                        className={`mt-1 font-mono text-[11px] ${
                          isFocus ? 'text-[#97e2e8]' : 'text-[#003399]'
                        }`}
                      >
                        {plan.effectivePerEndpointNgn}
                      </p>
                      <p
                        className={`mt-1.5 text-xs ${
                          isFocus ? 'text-white/65' : 'text-[#525166]'
                        }`}
                      >
                        {plan.endpointAllowance} · {plan.searchableRetention}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-xs">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              isFocus ? 'text-[#97e2e8]' : 'text-emerald-700'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={
                              isFocus ? 'text-white/85' : 'text-[#0a081c]'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={`${baseSoc}/register?plan=${plan.id}`}
                    className={`mt-8 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                      isFocus
                        ? 'bg-[#e5582c] text-[#fffbfa] hover:bg-[#cf4920]'
                        : 'bg-[#003399] text-[#fffbfa] hover:bg-[#00287a]'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Enterprise Dedicated Banner */}
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#0a081c]/16 bg-[#fffbfa] p-7 sm:flex-row sm:items-center">
            <div className="space-y-1.5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#003399]">
                ENTERPRISE DEDICATED · 250+ ENDPOINTS
              </p>
              <h3 className="text-lg font-semibold text-[#0a081c]">
                Need a Dedicated Single-Tenant SIEM, SOAR &amp; Private AI
                Stack?
              </h3>
              <p className="text-xs text-[#525166]">
                Isolated single-tenant pods, private-hosted AI model routing,
                custom retention, and contractual incident response SLAs.
              </p>
            </div>
            <Link
              href="/contact?type=DEDICATED_ENTERPRISE"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#0a081c] px-6 text-xs font-semibold uppercase tracking-[0.08em] text-[#fffbfa] transition-colors hover:bg-[#003399]"
            >
              <span>Request Enterprise Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Competitor Comparison Table */}
          <div id="compare-alternatives" className="space-y-5 pt-4">
            <div className="max-w-3xl space-y-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003399]">
                HOW WE COMPARE
              </p>
              <h3 className="text-2xl font-semibold tracking-tight text-[#0a081c]">
                logClerk vs. Wazuh Cloud, Global MDR &amp; DIY In-House SIEM
              </h3>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[#0a081c]/14 bg-[#fffbfa]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#0a081c]/12 bg-[#0a081c] font-mono text-[10px] uppercase tracking-[0.12em] text-[#fffbfa]">
                    <th className="p-4">Option / Provider</th>
                    <th className="p-4">Primary Focus</th>
                    <th className="p-4">Commercial Model</th>
                    <th className="p-4">Who Monitors &amp; Responds?</th>
                    <th className="p-4">Why Choose logClerk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0a081c]/10">
                  {COMPETITOR_COMPARISON_MATRIX.map((row, idx) => (
                    <tr
                      key={row.provider}
                      className={idx === 0 ? 'bg-[#ecf1e5]/55' : 'bg-[#fffbfa]'}
                    >
                      <td className="p-4 font-semibold text-[#0a081c]">
                        {row.provider}
                      </td>
                      <td className="p-4 text-[#525166]">{row.category}</td>
                      <td className="p-4 text-[#525166]">{row.pricingModel}</td>
                      <td className="p-4 text-[#525166]">
                        {row.whoMonitorsAndResponds}
                      </td>
                      <td className="p-4 font-medium text-[#0a081c]">
                        {row.logClerkAdvantage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 08 · 2-COLUMN HAIRLINE FAQ ACCORDION (CLOUD WHITE)                  */}
      {/* =================================================================== */}
      <section
        aria-labelledby="faq-heading"
        className="bg-[#fffbfa] py-20 sm:py-28"
      >
        <div className="lc-container grid gap-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#003399]">
              08 / FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 id="faq-heading" className="lc-section-title text-[#0a081c]">
              Clear answers before you deploy.
            </h2>
            <p className="text-sm leading-relaxed text-[#525166]">
              Have a compliance, MSP partnership, or dedicated cluster question?
              Speak directly with a logClerk security engineer.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#e5582c] hover:underline"
            >
              <span>Talk to Engineering</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="divide-y divide-[#0a081c]/14 border-y border-[#0a081c]/14 lg:col-span-8">
            {LANDING_FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 font-mono text-xs font-semibold text-[#003399]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#0a081c] sm:text-base">
                        {faq.question}
                      </span>
                    </div>
                    <Plus
                      className={`mt-0.5 h-4 w-4 shrink-0 text-[#0a081c] transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-[#e5582c]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pl-9 pr-6 text-sm leading-relaxed text-[#525166]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* PRE-FOOTER ANIMATED SIGNAL-WAVE CTA PILL BAR (MIDNIGHT INK)         */}
      {/* =================================================================== */}
      <section
        aria-labelledby="cta-heading"
        className="relative overflow-hidden bg-[#0a081c] py-20 text-[#fffbfa]"
      >
        {/* Subtle Animated Signal Wave Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-25"
        >
          <svg
            viewBox="0 0 1600 180"
            fill="none"
            className="lc-wave-slide h-44 w-[200%]"
            preserveAspectRatio="none"
          >
            <path
              d="M0 90 Q 100 20, 200 90 T 400 90 T 600 90 T 800 90 T 1000 90 T 1200 90 T 1400 90 T 1600 90"
              stroke="#97e2e8"
              strokeWidth="1.5"
            />
            <path
              d="M0 110 Q 100 170, 200 110 T 400 110 T 600 110 T 800 110 T 1000 110 T 1200 110 T 1400 110 T 1600 110"
              stroke="#e5582c"
              strokeWidth="1.2"
            />
          </svg>
        </div>

        <div className="lc-container relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#97e2e8]">
              READY TO DEPLOY IN UNDER 10 MINUTES
            </p>
            <h2 id="cta-heading" className="lc-section-title text-[#fffbfa]">
              See your business security posture clearly.
            </h2>
            <p className="text-sm text-[#fffbfa]/72 sm:text-base">
              Book a free 30-minute architecture &amp; security assessment with
              our engineers—or launch self-service onboarding right now.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact?type=SECURITY_ASSESSMENT"
              className="inline-flex h-13 items-center gap-2 rounded-full bg-[#e5582c] px-7 text-sm font-semibold text-[#fffbfa] transition-colors hover:bg-[#cf4920]"
            >
              <span>Get a Security Assessment</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`${baseSoc}/register`}
              className="inline-flex h-13 items-center gap-2 rounded-full border border-white/25 bg-white/[0.05] px-7 text-sm font-semibold text-[#fffbfa] transition-colors hover:bg-white/12"
            >
              <span>Start Self-Service Onboarding</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
