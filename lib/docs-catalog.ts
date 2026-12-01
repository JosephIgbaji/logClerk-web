export interface DocSectionItem {
  heading: string;
  body: string;
  codeBlock?: {
    language: string;
    code: string;
  };
}

export interface DocArticle {
  slug: string;
  title: string;
  category:
    | 'Onboarding'
    | 'Endpoint Management'
    | 'Security Operations'
    | 'Administration & Billing'
    | 'Developers & Reference';
  summary: string;
  sections: DocSectionItem[];
}

export const DOCS_ARTICLES: DocArticle[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started',
    category: 'Onboarding',
    summary:
      'Architectural overview and 15-minute quickstart guide to onboarding your organization onto logClerk.',
    sections: [
      {
        heading: '1. Platform Overview',
        body: 'logClerk is a multi-tenant Cybersecurity-as-a-Service (CaaS) platform combining continuous SIEM monitoring, AI-assisted investigation, and policy-governed automated incident response (SOAR). All interactions happen through the centralized SOC control plane (soc.logclerk.dev) and REST API (api.logclerk.dev/v1).',
      },
      {
        heading: '2. Quickstart Checklist',
        body: 'To begin monitoring your infrastructure: (1) Register an account and enable TOTP Multi-Factor Authentication, (2) Create your organization tenant and select a subscription plan, (3) Wait for automatic environment allocation (Shared Pool or Dedicated Pod), and (4) Generate a short-lived enrollment token to connect your Windows and Linux endpoints.',
      },
      {
        heading: '3. Shared vs. Dedicated Deployment Models',
        body: 'Starter, Business, and Professional plans operate on regional Shared Managed Infrastructure with strict 5-layer tenant isolation (membership verification, repository-level query scoping, per-tenant agent groups, isolated telemetry indexes, and KMS-isolated credentials). Enterprise customers receive dedicated single-tenant SIEM, isolated telemetry index, and SOAR pods.',
      },
    ],
  },
  {
    slug: 'account-registration',
    title: 'Account Registration',
    category: 'Onboarding',
    summary:
      'How to register your user account, verify your email address, configure TOTP MFA, and create or join an organization.',
    sections: [
      {
        heading: '1. Creating Your User Account',
        body: 'Navigate to soc.logclerk.dev/register and provide your work email address, full name, and a strong password. logClerk hashes credentials using Argon2id and sends a time-limited verification link to your inbox.',
      },
      {
        heading: '2. Configuring Multi-Factor Authentication (MFA)',
        body: 'After verifying your email, enroll an RFC 6238 TOTP authenticator app (such as Authy, Google Authenticator, or 1Password). Store your single-use recovery codes in a secure password manager. MFA is mandatory for all platform operators and strongly recommended for all customer roles.',
      },
      {
        heading: '3. Creating or Selecting an Organization (Tenant)',
        body: 'A user may belong to multiple organizations. When creating a new organization, you are assigned the TENANT_OWNER role. If you are invited to multiple organizations, use the Organization Switcher in the top navigation bar to select your active tenant context.',
      },
    ],
  },
  {
    slug: 'endpoint-installation',
    title: 'Endpoint Installation Overview',
    category: 'Endpoint Management',
    summary:
      'How short-lived, customer-specific enrollment tokens work and how endpoint agents authenticate with your assigned logClerk ingestion gateway.',
    sections: [
      {
        heading: '1. Short-Lived Enrollment Credentials',
        body: 'logClerk never embeds static master keys in agent installation scripts. Instead, IT Administrators and Security Managers generate short-lived (15 to 60 minutes), quota-bound enrollment tokens via the SOC console or POST /v1/endpoints/enrollment-tokens.',
      },
      {
        heading: '2. Supported Operating Systems',
        body: 'logClerk supports 64-bit Windows Server (2019, 2022, 2025), Windows 10/11 Enterprise, and major Linux distributions (Ubuntu 20.04/22.04/24.04 LTS, Debian 11/12, RHEL / Rocky / AlmaLinux 8/9).',
      },
      {
        heading: '3. Network Egress Requirements',
        body: 'Enrolled endpoints require outbound TCP connectivity to your assigned regional logClerk ingestion gateway on port 1514 (encrypted agent event stream) and port 1515 (enrollment handshake). No inbound ports need to be opened on your firewall.',
      },
    ],
  },
  {
    slug: 'windows-installation',
    title: 'Windows Installation',
    category: 'Endpoint Management',
    summary:
      'Step-by-step instructions to deploy and verify the logClerk endpoint agent on Windows Server and Windows 10/11.',
    sections: [
      {
        heading: '1. Generate a Windows Enrollment Command',
        body: 'In soc.logclerk.dev → Endpoints → Enroll Endpoint, select Windows (64-bit) and your target Endpoint Group (e.g., Production-AD or Workstations). Copy the generated PowerShell command containing your single-use enrollment token.',
      },
      {
        heading: '2. Run the PowerShell Installer as Administrator',
        body: 'Open an elevated PowerShell prompt (Run as Administrator) and execute the enrollment command:',
        codeBlock: {
          language: 'powershell',
          code: 'Invoke-WebRequest -Uri "https://packages.wazuh.com/4.x/windows/wazuh-agent-4.14.0-1.msi" -OutFile "$env:TEMP\\wazuh-agent.msi"\nmsiexec.exe /i "$env:TEMP\\wazuh-agent.msi" /q WAZUH_MANAGER="ingest.logclerk.dev" WAZUH_REGISTRATION_PASSWORD="<SHORT_LIVED_ENROLLMENT_TOKEN>" WAZUH_AGENT_GROUP="grp_<TENANT_ID>"\nNET START WazuhSvc',
        },
      },
      {
        heading: '3. Verify Service Status',
        body: 'Confirm that the service is running using Get-Service WazuhSvc. Within 60 seconds, the host will appear as ONLINE in your logClerk Endpoints inventory.',
      },
    ],
  },
  {
    slug: 'linux-installation',
    title: 'Linux Installation',
    category: 'Endpoint Management',
    summary:
      'Deploying and verifying the logClerk security agent on Ubuntu, Debian, RHEL, RockyLinux, and AlmaLinux.',
    sections: [
      {
        heading: '1. Generate a Linux Enrollment Token',
        body: 'In soc.logclerk.dev → Endpoints → Enroll Endpoint, select Linux (DEB or RPM) and your target Endpoint Group to generate a short-lived enrollment token.',
      },
      {
        heading: '2. Install & Enroll on Ubuntu / Debian',
        body: 'Run the following commands with root or sudo privileges:',
        codeBlock: {
          language: 'bash',
          code: 'curl -s https://packages.wazuh.com/key/GPG-KEY-WAZUH | gpg --no-default-keyring --keyring gnupg-ring:/usr/share/keyrings/wazuh.gpg --import && chmod 644 /usr/share/keyrings/wazuh.gpg\necho "deb [signed-by=/usr/share/keyrings/wazuh.gpg] https://packages.wazuh.com/4.x/apt/ stable main" | tee /etc/apt/sources.list.d/wazuh.list\napt-get update && WAZUH_MANAGER="ingest.logclerk.dev" WAZUH_REGISTRATION_PASSWORD="<SHORT_LIVED_ENROLLMENT_TOKEN>" WAZUH_AGENT_GROUP="grp_<TENANT_ID>" apt-get install -y wazuh-agent\nsystemctl daemon-reload && systemctl enable --now wazuh-agent',
        },
      },
      {
        heading: '3. Verify systemd Unit Health',
        body: 'Run systemctl status wazuh-agent and inspect /var/ossec/logs/ossec.log to confirm the encrypted connection to your assigned manager.',
      },
    ],
  },
  {
    slug: 'endpoint-troubleshooting',
    title: 'Endpoint Troubleshooting',
    category: 'Endpoint Management',
    summary:
      'Diagnosing expired enrollment tokens, firewall blocks, disconnected agents, and key mismatches.',
    sections: [
      {
        heading: '1. Enrollment Fails with Invalid or Expired Token',
        body: 'Enrollment tokens expire automatically after their configured TTL (default 30 minutes) or once their endpoint quota is reached. Generate a fresh token in soc.logclerk.dev → Endpoints and re-run the registration command.',
      },
      {
        heading: '2. Endpoint Shows OFFLINE or DISCONNECTED',
        body: 'Verify that outbound TCP port 1514 to your assigned ingestion endpoint is permitted by host firewalls (ufw, firewalld, Windows Defender Firewall) and cloud security groups. Check agent logs at /var/ossec/logs/ossec.log (Linux) or C:\\Program Files (x86)\\ossec-agent\\ossec.log (Windows).',
      },
      {
        heading: '3. Deactivating a Decommissioned Host',
        body: 'When retiring a server or VM, use Endpoints → Deactivate in the SOC console. This revokes the endpoint agent key and frees your subscription endpoint allowance while preserving historical alert and incident records.',
      },
    ],
  },
  {
    slug: 'security-alerts',
    title: 'Security Alerts',
    category: 'Security Operations',
    summary:
      'How logClerk authenticates, normalizes, deduplicates, and categorizes incoming SIEM alerts.',
    sections: [
      {
        heading: '1. Authenticated Ingestion & Normalization',
        body: 'When a detection rule matches, the telemetry collector forwards the event to logClerk over an authenticated, replay-protected channel. logClerk normalizes the event into a structured SecurityAlert containing Alert ID, Rule ID, Description, Severity (LOW, MEDIUM, HIGH, CRITICAL), Endpoint ID, Hostname, Source/Destination IP, Category, Timestamp, and a controlled reference to the isolated telemetry record.',
      },
      {
        heading: '2. Filtering & Triage',
        body: 'In the Security Alerts view, filter alerts by severity, time window, rule category, source IP, or endpoint group. Analysts and Security Managers can update alert status or link related alerts directly to an active Incident.',
      },
    ],
  },
  {
    slug: 'incident-management',
    title: 'Incident Management',
    category: 'Security Operations',
    summary:
      'Correlating alerts into structured incidents, managing the 5-stage incident lifecycle, and recording investigation notes.',
    sections: [
      {
        heading: '1. Multi-Signal Incident Correlation',
        body: 'logClerk automatically groups related alerts belonging to the same tenant based on affected endpoint, attacker source address, detection category, and time window. Incidents are strictly tenant-scoped—alerts from different organizations are never merged.',
      },
      {
        heading: '2. Incident Lifecycle States',
        body: 'Every incident progresses through five audited states: OPEN (newly correlated), INVESTIGATING (assigned to a Security Manager or SOC Analyst), CONTAINED (threat isolated via SOAR or manual remediation), RESOLVED (root cause addressed), and CLOSED (post-incident review complete).',
      },
      {
        heading: '3. Timeline, Notes & Evidence',
        body: 'Each incident maintains an immutable chronological timeline of correlated alerts, analyst investigation notes, SOAR workflow executions, and encrypted evidence attachments.',
      },
    ],
  },
  {
    slug: 'automated-response',
    title: 'Automated Response (SOAR)',
    category: 'Security Operations',
    summary:
      'Configuring the 3-tier response policy engine, SOAR playbooks, and mandatory human approvals.',
    sections: [
      {
        heading: '1. The 3-Tier Response Policy Engine',
        body: 'logClerk enforces a strict policy layer between threat detections and automated SOAR executions: (1) LOW IMPACT actions (create incident, enrich source IP, notify administrator) execute automatically; (2) MODERATE IMPACT actions (temporary IP block, session revocation) follow your configured policy; (3) HIGH IMPACT actions (production server isolation, privileged account disabling) require explicit human approval.',
      },
      {
        heading: '2. Core Validated Playbooks',
        body: 'logClerk ships with three production-tested workflows: (A) Brute-Force Detection (correlates repeated auth failures, enriches source IP, notifies admin, and optionally initiates a policy-controlled temporary block), (B) Malware-Related Detection (collects endpoint context, notifies admin, and initiates containment), and (C) Unauthorized File Modification (records FIM metadata, creates an incident, and generates an investigation record).',
      },
      {
        heading: '3. Prohibition of Arbitrary Remote Shell Execution',
        body: 'To protect customer infrastructure against privilege abuse, logClerk never allows arbitrary shell commands to be typed or executed through the SaaS interface. Only pre-approved, parameterized workflow actions in the catalog can be dispatched.',
      },
    ],
  },
  {
    slug: 'user-management',
    title: 'User & Role Management (RBAC)',
    category: 'Administration & Billing',
    summary:
      'Inviting team members, assigning granular customer roles, and reviewing the immutable audit trail.',
    sections: [
      {
        heading: '1. Customer Organization Roles',
        body: 'logClerk provides six built-in customer roles backed by granular permissions: TENANT_OWNER (full control including billing and approvals), TENANT_ADMIN (team, endpoint, policy, and approval management), SECURITY_MANAGER (alert triage, incidents, policies, and approvals), IT_ADMINISTRATOR (endpoint enrollment and health), AUDITOR (read-only access to reports and audit logs), and VIEWER (read-only dashboard access).',
      },
      {
        heading: '2. Inviting & Removing Members',
        body: 'Owners and Admins can invite colleagues via email with a designated role. Removing a member immediately invalidates their active sessions and refresh tokens.',
      },
    ],
  },
  {
    slug: 'subscription-management',
    title: 'Subscription & Billing Management',
    category: 'Administration & Billing',
    summary:
      'Managing Starter, Business, Professional, and Enterprise plans, Paystack billing, usage metering, and data retention.',
    sections: [
      {
        heading: '1. Plans & Paystack Checkout',
        body: 'Subscriptions are billed through official Paystack APIs. Subscriptions activate only after cryptographic HMAC-SHA512 webhook signature verification—never simply from browser redirects.',
      },
      {
        heading: '2. Usage Metering & Quota Enforcement',
        body: 'The Usage Ledger tracks active endpoints, daily/monthly ingestion volume, storage consumption, and SOAR workflow executions. When approaching 80% and 100% of your endpoint allowance, administrators receive proactive notifications.',
      },
      {
        heading: '3. Grace Periods & Evidence Preservation',
        body: 'If a renewal payment fails, the subscription enters a controlled grace period. logClerk never immediately deletes customer security evidence upon expiry, providing a documented window to export reports and incident records.',
      },
    ],
  },
  {
    slug: 'api-documentation',
    title: 'REST API Documentation (/v1)',
    category: 'Developers & Reference',
    summary:
      'OpenAPI 3.1 specification, authentication headers, correlation IDs, pagination envelopes, and error codes.',
    sections: [
      {
        heading: '1. Base URL & OpenAPI 3.1 Contract',
        body: 'All REST endpoints are served under https://api.logclerk.dev/v1. The machine-readable OpenAPI 3.1 specification is published at GET /v1/openapi.json.',
      },
      {
        heading: '2. Required Headers & Correlation IDs',
        body: 'Every request supports X-Correlation-Id (UUIDv4 echoed in responses and logs), X-Tenant-Id (verified against authenticated membership by TenantGuard), and Idempotency-Key for critical state mutations.',
        codeBlock: {
          language: 'http',
          code: 'GET /v1/incidents?page=1&limit=25&severity=CRITICAL&status=OPEN HTTP/1.1\nHost: api.logclerk.dev\nAccept: application/json\nX-Tenant-Id: ten_01J8Z9K4M2N3P4Q5R6\nX-Correlation-Id: f47ac10b-58cc-4372-a567-0e02b2c3d479',
        },
      },
      {
        heading: '3. Standard Response Envelope',
        body: 'All responses return { "success": true, "data": ..., "pagination": ..., "meta": { "correlationId": "...", "timestamp": "...", "apiVersion": "v1" } }.',
      },
    ],
  },
  {
    slug: 'integration-guides',
    title: 'Integration Guides',
    category: 'Developers & Reference',
    summary:
      'Connecting email notification channels, webhook receivers, and third-party ticketing systems.',
    sections: [
      {
        heading: '1. Email Notification Routing',
        body: 'Configure per-severity email recipients for critical alerts, high-severity incidents, SOAR approval requests, workflow failures, and endpoint disconnections.',
      },
      {
        heading: '2. Outbound Webhook Integrations',
        body: 'Forward normalized incident updates to your internal ticketing or messaging webhooks. All integration secrets are encrypted in an isolated KMS-backed secrets store and never exposed in plaintext after creation.',
      },
    ],
  },
  {
    slug: 'ai-security-analyst-and-copilot',
    title: 'AI Security Analyst, Alert Triage & Security Copilot',
    category: 'Security Operations',
    summary:
      'How logClerk combines deterministic SIEM rules with evidence-first AI investigations, advisory incident correlation, and a tenant-scoped conversational Security Copilot.',
    sections: [
      {
        heading: 'Evidence-first investigations without replacing SIEM rules',
        body: 'Deterministic SIEM correlation rules remain the foundation of threat detection. The AI Alert Triage and AI Security Analyst pipelines enrich prioritized alerts and incidents with validated evidence references, observed findings, explicit hypotheses, known limitations, and MITRE ATT&CK technique context—never suppressing raw security alerts.',
      },
      {
        heading: 'AI-assisted incident correlation (advisory only)',
        body: 'The correlation engine evaluates alert sequences, asset identity, account identity, event categories, verified criticality, and indicator similarity to recommend merging alerts, linking related incidents, or requesting human review. High-impact or uncertain relationships never trigger silent destructive merges.',
      },
      {
        heading: 'Tenant-scoped Security Copilot',
        body: 'Authorized team members can ask questions in plain English—such as "Which endpoints require attention?" or "Explain this incident." Copilot operates strictly through 9 allowlisted, read-only internal tools sealed per tenant, separates observed facts from hypotheses and recommendations, and links directly to source evidence.',
      },
    ],
  },
  {
    slug: 'ai-threat-hunting-and-posture',
    title: 'AI Threat Hunting, Deterministic Posture & 7 Security Reports',
    category: 'Security Operations',
    summary:
      'Run natural-language threat hunts safely through validated query bounds, track an 8-dimension deterministic security posture score, and export executive reports.',
    sections: [
      {
        heading: 'Bounded 11-step AI Threat Hunting',
        body: 'When an analyst describes a hunt goal—such as unusual administrator logins or unexpected execution on a server—logClerk translates the request into a structured, tenant-scoped query with strict time-window and result-count limits. Arbitrary database queries, wildcards across tenants, and raw Indexer API access are blocked before execution. Findings export to JSON, CSV, and Markdown.',
      },
      {
        heading: 'Deterministic Security Posture Advisor',
        body: 'logClerk calculates your posture score deterministically from real telemetry inputs—monitoring coverage, vulnerability findings, active incidents, asset criticality, verified backup evidence, identity telemetry, and remediation status. AI explains score changes and prioritizes remediation steps, and is strictly blocked from inventing scores or claiming uncertified regulatory compliance.',
      },
      {
        heading: 'Seven configurable AI security reports',
        body: 'Generate Daily Security Briefings, Weekly Operations Summaries, Monthly Executive Reports, Incident Reports, Executive Summaries, Vulnerability Summaries, and AI Investigation Briefs—each backed by verifiable tenant records.',
      },
    ],
  },
  {
    slug: 'ai-response-governance-and-evaluation',
    title: 'AI Response Approval Engine & Quality Evaluation',
    category: 'Security Operations',
    summary:
      'How AI-recommended containment actions pass through policy validation, human approval, SOAR execution verification, and non-mutating quality evaluation.',
    sections: [
      {
        heading: 'Controlled AI response recommendations (no blind auto-remediation)',
        body: 'AI investigations may suggest one of 7 allowlisted response types (endpoint isolation, account review, account protection, IP blocking, malware remediation, configuration review, or vulnerability remediation). Every suggestion passes through tenant response policies, invalid-evidence checks, and expiry controls—and High-Impact actions strictly require explicit human approval before containment executes.',
      },
      {
        heading: 'Prompt-injection defense & zero unconsented training',
        body: 'Untrusted endpoint telemetry is isolated inside structured delimiters and scrubbed of secrets, API keys, and sensitive PII before model inference. Enterprise plans support dedicated private model routing (RESTRICTED_PRIVATE_ONLY). Customer security logs are never used for shared model training without explicit written authorization.',
      },
      {
        heading: 'Quality evaluation without automatic production drift',
        body: 'Authorized analysts can rate AI investigations, copilot replies, and reports. Versioned evaluation datasets, 12 quality metrics, and pre-deployment release gates prevent regressions—and analyst feedback never silently alters live production model behavior without review.',
      },
    ],
  },
  {
    slug: 'faq',
    title: 'Frequently Asked Questions',
    category: 'Developers & Reference',
    summary:
      'Answers to common questions about endpoint compatibility, multi-tenancy, AI governance, SOAR approvals, and billing.',
    sections: [
      {
        heading: 'Does logClerk replace antivirus or full kernel EDR?',
        body: 'logClerk provides managed SIEM log monitoring, File Integrity Monitoring (FIM), vulnerability detection, AI-assisted investigation/hunting, and approval-gated SOAR response orchestration. While it detects and helps contain malware-related indicators and unauthorized file changes, we recommend running host antivirus alongside logClerk for defense-in-depth.',
      },
      {
        heading: 'Can AI or an automated workflow isolate our production database without warning?',
        body: 'No. Neither the AI Security Analyst nor automated playbooks can execute unrestricted actions, run raw shell commands, or silently isolate high-impact systems. High-impact actions require explicit human approval in the SOC console with valid evidence before SOAR executes and verifies the outcome.',
      },
      {
        heading: 'Can the AI modify SIEM rules, bypass tenant boundaries, or train on our logs?',
        body: 'No. AI only invokes allowlisted read/advisory tools sealed to your authorized tenant context, preserves deterministic detection rules, scrubs sensitive tokens/PII before inference, and never uses your data for shared model training without explicit agreement.',
      },
      {
        heading: 'How is our data isolated from other customers on Shared plans?',
        body: 'Shared plans enforce 5 layers of isolation: membership gate validation, mandatory repository-level tenant query scoping, unique per-tenant endpoint agent groups, isolated telemetry index patterns, and KMS-isolated secret namespaces.',
      },
    ],
  },
];

export function getDocBySlug(slug: string): DocArticle | undefined {
  return DOCS_ARTICLES.find((doc) => doc.slug === slug);
}

export function searchDocsCatalog(query: string): DocArticle[] {
  const q = query.trim().toLowerCase();
  if (!q) return DOCS_ARTICLES;
  return DOCS_ARTICLES.filter(
    (doc) =>
      doc.title.toLowerCase().includes(q) ||
      doc.summary.toLowerCase().includes(q) ||
      doc.category.toLowerCase().includes(q) ||
      doc.sections.some(
        (s) =>
          s.heading.toLowerCase().includes(q) ||
          s.body.toLowerCase().includes(q),
      ),
  );
}
