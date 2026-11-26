export interface PricingPlan {
  id: 'starter' | 'business' | 'professional' | 'enterprise';
  name: string;
  commercialAlias: 'Essential' | 'Growth' | 'Managed' | 'Enterprise';
  tagline: string;
  monthlyPriceNgn: string;
  effectivePerEndpointNgn: string;
  annualBillingNote: string;
  endpointAllowance: string;
  fairUseIngestionAllowance: string;
  searchableRetention: string;
  archiveRetention: string;
  retentionPolicy: string;
  deploymentModel:
  | 'Shared Managed Infrastructure'
  | 'Dedicated Security Infrastructure';
  monitoringModel:
  | 'Automated SIEM + Policy SOAR'
  | 'Automated SIEM/SOAR + Managed SOC Analyst Queue';
  analystCoverageHours: string;
  onboardingTerms: string;
  supportLevel: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHrefType: 'soc_register' | 'contact_sales';
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Essential (Starter)',
    commercialAlias: 'Essential',
    tagline:
      'For small businesses that need clear security visibility, early warning, and monthly executive reports.',
    monthlyPriceNgn: '₦85,000 / mo',
    effectivePerEndpointNgn: '₦5,667 / endpoint at full 15-unit capacity',
    annualBillingNote: 'Billed monthly or annually in Naira via Paystack',
    endpointAllowance: 'Up to 15 Windows or Linux endpoints',
    fairUseIngestionAllowance: 'Up to 25 GB / month fair-use log ingestion',
    searchableRetention: '30-day searchable incident & alert retention',
    archiveRetention: '90-day encrypted cold evidence archive',
    retentionPolicy: '30-day searchable + 90-day archive retention',
    deploymentModel: 'Shared Managed Infrastructure',
    monitoringModel: 'Automated SIEM + Policy SOAR',
    analystCoverageHours:
      'Self-service automated detection (No live human SOC analyst triage included)',
    onboardingTerms: 'Self-service guided token onboarding included',
    supportLevel: 'Standard email support (Mon–Fri, 08:00–17:00 WAT)',
    ctaLabel: 'Start with Essential',
    ctaHrefType: 'soc_register',
    features: [
      'Up to 15 enrolled Windows & Linux servers or workstations',
      'Continuous automated security event & file integrity monitoring',
      'Critical security email notifications & clear incident dashboard',
      'Low-impact automated incident creation & IP enrichment',
      'Monthly PDF & CSV executive security posture report',
      'AI alert triage summaries & 500k monthly AI tokens',
      'Deterministic security posture baseline (8 telemetry dimensions)',
      '30-day searchable incident retention (90-day cold archive)',
    ],
  },
  {
    id: 'business',
    name: 'Growth (Business)',
    commercialAlias: 'Growth',
    tagline:
      'Recommended focus plan for growing businesses needing multi-signal correlation and approval-based containment.',
    monthlyPriceNgn: '₦240,000 / mo',
    effectivePerEndpointNgn: '₦4,800 / endpoint at full 50-unit capacity',
    annualBillingNote: 'Billed monthly or annually in Naira via Paystack',
    endpointAllowance: 'Up to 50 Windows or Linux endpoints',
    fairUseIngestionAllowance: 'Up to 100 GB / month fair-use log ingestion',
    searchableRetention: '90-day searchable incident & alert retention',
    archiveRetention: '180-day encrypted cold evidence archive',
    retentionPolicy: '90-day searchable + 180-day archive retention',
    deploymentModel: 'Shared Managed Infrastructure',
    monitoringModel: 'Automated SIEM + Policy SOAR',
    analystCoverageHours:
      'Automated 24/7 rule detection + Business-hours engineering escalation support',
    onboardingTerms:
      'Standard onboarding included (Paid custom integration tuning optional)',
    supportLevel: 'Priority email & ticket support (Mon–Fri, 08:00–18:00 WAT)',
    highlighted: true,
    ctaLabel: 'Start with Growth',
    ctaHrefType: 'soc_register',
    features: [
      'Up to 50 enrolled Windows & Linux endpoints',
      'Everything in Essential plus multi-signal incident correlation',
      'CVE vulnerability & endpoint configuration health reporting',
      'Tested SOAR playbooks (Brute-force block, Malware triage, FIM)',
      'Approval-based containment gate for high-impact actions',
      'AI Security Analyst investigations, advisory correlation & AI Copilot',
      'Bounded natural-language Threat Hunting & 7 AI security reports (2.5M AI tokens/mo)',
      '90-day searchable incident retention & team RBAC roles',
    ],
  },
  {
    id: 'professional',
    name: 'Managed (Professional)',
    commercialAlias: 'Managed',
    tagline:
      'For organizations needing scheduled analyst-assisted incident reviews, escalation guidance, and custom policies.',
    monthlyPriceNgn: '₦580,000 / mo',
    effectivePerEndpointNgn: '₦3,867 / endpoint at full 150-unit capacity',
    annualBillingNote: 'Billed monthly or annually in Naira via Paystack',
    endpointAllowance: 'Up to 150 Windows or Linux endpoints',
    fairUseIngestionAllowance: 'Up to 250 GB / month fair-use log ingestion',
    searchableRetention: '180-day searchable incident & alert retention',
    archiveRetention: '365-day encrypted cold evidence archive',
    retentionPolicy: '180-day searchable + 365-day archive retention',
    deploymentModel: 'Shared Managed Infrastructure',
    monitoringModel: 'Automated SIEM/SOAR + Managed SOC Analyst Queue',
    analystCoverageHours:
      'Analyst-assisted triage (Mon–Sat, 08:00–20:00 WAT) + On-call Critical incident escalation',
    onboardingTerms:
      'Assisted onboarding workshop & policy tuning included',
    supportLevel: 'Priority SOC escalation channel & quarterly posture review',
    ctaLabel: 'Start with Managed',
    ctaHrefType: 'soc_register',
    features: [
      'Up to 150 enrolled Windows & Linux endpoints',
      'Everything in Growth plus scheduled analyst-assisted incident reviews',
      'Direct incident escalation & remediation guidance from SOC engineers',
      'Custom response policy thresholds & endpoint group segmentation',
      'Quarterly executive security posture review session',
      'Full AI Response Recommendation & human-approval engine (10M AI tokens/mo)',
      'Custom-threshold deterministic posture advisor & MITRE-mapped AI briefs',
      '180-day searchable retention + 365-day encrypted evidence archive',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Dedicated',
    commercialAlias: 'Enterprise',
    tagline:
      'Dedicated single-tenant SIEM/SOAR environment, custom integrations, and agreed SLA for regulated institutions.',
    monthlyPriceNgn: 'Custom Quotation',
    effectivePerEndpointNgn: 'Custom volume tiering (250+ endpoints & log sources)',
    annualBillingNote: 'Annual contract with custom capacity & SLA schedule',
    endpointAllowance: '250+ endpoints, servers & custom network log sources',
    fairUseIngestionAllowance: '1 TB+ / month custom dedicated indexer capacity',
    searchableRetention: '365-day+ custom searchable retention',
    archiveRetention: 'Multi-year customer-controlled S3 archive snapshots',
    retentionPolicy: '365-day+ custom searchable & multi-year archive',
    deploymentModel: 'Dedicated Security Infrastructure',
    monitoringModel: 'Automated SIEM/SOAR + Managed SOC Analyst Queue',
    analystCoverageHours:
      'Agreed contractual SLA coverage & dedicated security engineering team',
    onboardingTerms:
      'Scoped enterprise deployment, custom parser & playbook onboarding project',
    supportLevel: 'Dedicated Technical Account Manager & custom SLA',
    ctaLabel: 'Request Enterprise Quotation',
    ctaHrefType: 'contact_sales',
    features: [
      'Dedicated single-tenant Wazuh Manager, Indexer & Shuffle SOAR stack',
      'Isolated per-customer Vault secret namespace & backup policy',
      'Custom retention windows & network/firewall/cloud integrations',
      'Custom security policies & agreed incident response SLA',
      'Dedicated service, onboarding & support arrangements',
      'Private-hosted AI model routing (RESTRICTED_PRIVATE_ONLY, 50M+ AI tokens/mo)',
      'AI evaluation feedback governance & zero unconsented shared model training',
      'Executive, board & regulatory audit evidence exports',
    ],
  },
];
