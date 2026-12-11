'use client';

import * as React from 'react';
import {
  Bot,
  CheckCircle2,
  Crosshair,
  Lock,
  Server,
  ShieldAlert,
  Sparkles,
  Workflow,
} from 'lucide-react';

export type SocStageKey =
  | 'siem'
  | 'ai-analyst'
  | 'copilot'
  | 'threat-hunting'
  | 'soar-gates'
  | 'isolation';

const AGENT_RACK_NODES = [
  {
    host: 'payment-core-01',
    os: 'Ubuntu 24.04',
    state: 'ARMED',
    eps: '42/s',
    alert: true,
  },
  {
    host: 'ad-dc01.corp',
    os: 'Win Server 2022',
    state: 'ONLINE',
    eps: '68/s',
    alert: false,
  },
  {
    host: 'erp-win-srv02',
    os: 'Win Server 2019',
    state: 'TRIAGED',
    eps: '31/s',
    alert: true,
  },
  {
    host: 'proxmox-ve-01',
    os: 'Debian 12 KVM',
    state: 'ONLINE',
    eps: '19/s',
    alert: false,
  },
  {
    host: 'api-edge-lagos',
    os: 'RHEL 9.4',
    state: 'ONLINE',
    eps: '54/s',
    alert: false,
  },
  {
    host: 'syslog-gw-01',
    os: 'RFC 5424 Relay',
    state: 'ONLINE',
    eps: '91/s',
    alert: false,
  },
] as const;

const ISOLATION_LAYERS = [
  {
    num: 'L1',
    title: 'Authenticated JWT + Org Membership Gate',
    tag: 'VERIFIED',
  },
  {
    num: 'L2',
    title: 'Repository-Level Tenant Query Scoping',
    tag: 'ENFORCED',
  },
  {
    num: 'L3',
    title: 'Unique Per-Tenant Agent Enrollment Groups',
    tag: 'ISOLATED',
  },
  {
    num: 'L4',
    title: 'KMS-Isolated Secret Namespaces & Backups',
    tag: 'ENCRYPTED',
  },
  { num: 'L5', title: 'HMAC-Signed SOAR Execution Context', tag: 'ATTESTED' },
] as const;

export function SocVisualStage({
  activeKey,
}: {
  activeKey: SocStageKey;
}): React.JSX.Element {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#0a081c]/15 bg-[#0a081c] p-6 text-[#fffbfa] shadow-2xl sm:p-8">
      {/* Subtle Cobalt/Cyan grid glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(0, 51, 153, 0.55), transparent 55%), radial-gradient(circle at 18% 85%, rgba(151, 226, 232, 0.16), transparent 50%)',
        }}
      />

      {/* Stage Chrome Bar */}
      <div className="relative flex items-center justify-between border-b border-white/12 pb-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e5582c]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#97e2e8]/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
          <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]">
            soc.logclerk.dev // live module preview
          </span>
        </div>
        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
          ● DEMO TELEMETRY
        </span>
      </div>

      {/* Stage Body */}
      <div className="relative mt-6 min-h-[340px]">
        {activeKey === 'siem' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]">
                  01 / CONTINUOUS ENDPOINT &amp; SERVER RACK
                </p>
                <h3 className="mt-1 text-lg font-semibold">
                  32 Protected Endpoints · 31 Online · 1 Action Required
                </h3>
              </div>
              <Server className="h-5 w-5 text-[#97e2e8]" aria-hidden="true" />
            </div>

            {/* Iconic 3x2 Glowing Agent Rack */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {AGENT_RACK_NODES.map((node) => (
                <div
                  key={node.host}
                  className={`rounded-xl border p-3.5 transition-colors ${
                    node.alert
                      ? 'border-[#e5582c]/55 bg-[#e5582c]/10'
                      : 'border-white/12 bg-white/[0.03]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        node.alert ? 'bg-[#e5582c]' : 'bg-emerald-400'
                      }`}
                    />
                    <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/60">
                      {node.eps}
                    </span>
                  </div>
                  <p className="mt-3 truncate font-mono text-xs font-semibold text-[#fffbfa]">
                    {node.host}
                  </p>
                  <p className="mt-0.5 text-[10px] text-white/55">{node.os}</p>
                  <div
                    className="mt-3 flex items-center gap-1"
                    aria-hidden="true"
                  >
                    {[1, 2, 3, 4, 5, 6].map((bar) => (
                      <span
                        key={bar}
                        className={`h-1.5 flex-1 rounded-xs ${
                          node.alert && bar > 4
                            ? 'bg-[#e5582c]'
                            : bar <= 5
                              ? 'bg-[#97e2e8]/75'
                              : 'bg-white/15'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 font-mono text-[11px]">
              <span className="text-white/75">
                POSTURE SCORE:{' '}
                <strong className="text-[#97e2e8]">92 / 100</strong>
              </span>
              <span className="text-[#e5582c]">
                CVE-2024-6387 DETECTED ON 3 HOSTS
              </span>
            </div>
          </div>
        )}

        {activeKey === 'ai-analyst' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]">
                  02 / EVIDENCE-FIRST AI SECURITY ANALYST
                </p>
                <h3 className="mt-1 text-lg font-semibold">
                  48 Raw Auth Alerts → 1 Plain-English Incident
                </h3>
              </div>
              <Sparkles className="h-5 w-5 text-[#97e2e8]" aria-hidden="true" />
            </div>

            <div className="rounded-xl border border-[#e5582c]/40 bg-[#e5582c]/10 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="font-semibold text-[#fffbfa]">
                  INC-2026-0419 · HIGH SEVERITY (P2)
                </span>
                <span className="rounded-full bg-[#e5582c] px-2.5 py-0.5 text-[10px] font-semibold text-[#fffbfa]">
                  MITRE T1110.001
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/80">
                Sustained SSH credential brute-force against{' '}
                <code className="text-[#97e2e8]">payment-core-01</code> from{' '}
                <code className="text-[#97e2e8]">198.51.100.44</code> (48 failed
                root attempts in 120s, AbuseIPDB score 94%).
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/12 bg-white/[0.03] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#97e2e8]">
                  OBSERVED EVIDENCE
                </p>
                <ul className="mt-2 space-y-1.5 font-mono text-[11px] text-white/75">
                  <li>• /var/log/auth.log · Rule 5712</li>
                  <li>• 0 successful logins confirmed</li>
                  <li>• Host 10.10.2.15 (Ubuntu 24.04)</li>
                </ul>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/[0.03] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                  RECOMMENDED ACTION
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-white/80">
                  <li>1. Retain 60-min reversible firewall block</li>
                  <li>2. Enforce SSH key-only authentication</li>
                  <li>3. Escalate only if lateral login appears</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeKey === 'copilot' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]">
                  03 / TENANT-SCOPED AI SECURITY COPILOT
                </p>
                <h3 className="mt-1 text-lg font-semibold">
                  Plain-English Q&amp;A via 9 Read-Only Allowlisted Tools
                </h3>
              </div>
              <Bot className="h-5 w-5 text-[#97e2e8]" aria-hidden="true" />
            </div>

            <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                OPERATOR PROMPT
              </p>
              <p className="mt-1.5 text-sm text-[#fffbfa]">
                “Did IP 198.51.100.44 successfully authenticate to any server in
                our Lagos production group over the last 24 hours?”
              </p>
            </div>

            <div className="space-y-2 rounded-xl border border-[#97e2e8]/30 bg-[#003399]/20 p-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] text-[#97e2e8]">
                <span className="rounded bg-white/10 px-2 py-0.5">
                  tool: query_tenant_incidents ✓
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5">
                  tool: get_auth_events_bounded ✓
                </span>
                <span className="rounded bg-white/10 px-2 py-0.5">
                  raw_db_access: DENIED
                </span>
              </div>
              <p className="pt-1 text-xs leading-relaxed text-white/85">
                <strong className="text-[#97e2e8]">Observed Fact:</strong> 48
                failed SSH logins on <code>payment-core-01</code>; 0 successful
                authentications across all 32 enrolled endpoints.
              </p>
              <p className="text-xs leading-relaxed text-white/70">
                <strong className="text-amber-300">Hypothesis:</strong>{' '}
                Opportunistic automated credential stuffing. Reversible block
                applied via Tier-2 policy.
              </p>
            </div>
          </div>
        )}

        {activeKey === 'threat-hunting' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]">
                  04 / BOUNDED AI THREAT HUNTING
                </p>
                <h3 className="mt-1 text-lg font-semibold">
                  Validated Structured Queries with Hard Execution Bounds
                </h3>
              </div>
              <Crosshair
                className="h-5 w-5 text-[#97e2e8]"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-3 rounded-xl border border-white/12 bg-black/35 p-4 font-mono text-xs">
              <div className="flex items-center justify-between text-[10px] text-white/50">
                <span>COMPILED HUNT SPEC (SCHEMA-VALIDATED)</span>
                <span className="text-emerald-300">
                  MAX_WINDOW: 7D · LIMIT: 500
                </span>
              </div>
              <pre className="overflow-x-auto text-[11px] leading-relaxed text-[#97e2e8]">
                {`{
  "tenant_scope": "org_fintech_ng_prod",
  "signal_type": "fim_and_privilege_escalation",
  "paths": ["/etc/sudoers", "/etc/ssh/sshd_config"],
  "time_bound": "last_24h",
  "arbitrary_indexer_dsl": "BLOCKED"
}`}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>2 matching findings · zero cross-tenant leakage</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
                EXPORT: JSON · CSV · MARKDOWN
              </span>
            </div>
          </div>
        )}

        {activeKey === 'soar-gates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]">
                  05 / 3-TIER APPROVAL-GATED SOAR
                </p>
                <h3 className="mt-1 text-lg font-semibold">
                  Safe Automation Below · Mandatory Human Approval Above
                </h3>
              </div>
              <Workflow className="h-5 w-5 text-[#97e2e8]" aria-hidden="true" />
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-emerald-300">
                    TIER 1 · LOW IMPACT · AUTO-EXECUTED
                  </p>
                  <p className="mt-0.5 text-xs font-medium">
                    Threat-intel enrichment, GeoIP lookup &amp; incident
                    creation
                  </p>
                </div>
                <span className="font-mono text-[11px] text-emerald-300">
                  DONE (1.2s)
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#97e2e8]/35 bg-[#97e2e8]/10 px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#97e2e8]">
                    TIER 2 · MODERATE · POLICY-AUTHORIZED
                  </p>
                  <p className="mt-0.5 text-xs font-medium">
                    Reversible 60-minute firewall IP block (198.51.100.44)
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#97e2e8]">
                  APPLIED ✓
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#e5582c]/55 bg-[#e5582c]/12 px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#e5582c]">
                    TIER 3 · HIGH IMPACT · HUMAN APPROVAL REQUIRED
                  </p>
                  <p className="mt-0.5 text-xs font-medium">
                    Full network isolation of payment-core-01 or account disable
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#e5582c] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#fffbfa]">
                  <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                  GATED
                </span>
              </div>
            </div>
          </div>
        )}

        {activeKey === 'isolation' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#97e2e8]">
                  06 / 5-LAYER TENANT ISOLATION &amp; MSP CONSOLE
                </p>
                <h3 className="mt-1 text-lg font-semibold">
                  Adversarially Tested Multi-Tenant Architecture
                </h3>
              </div>
              <Lock className="h-5 w-5 text-[#97e2e8]" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              {ISOLATION_LAYERS.map((layer) => (
                <div
                  key={layer.num}
                  className="flex items-center justify-between rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] font-bold text-[#e5582c]">
                      {layer.num}
                    </span>
                    <span className="text-xs font-medium text-[#fffbfa]">
                      {layer.title}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[#97e2e8]">
                    {layer.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
