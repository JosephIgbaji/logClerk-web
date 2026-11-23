export interface PricingPlan {
  id: 'starter' | 'business' | 'professional' | 'enterprise';
  name: string;
  tagline: string;
  monthlyPriceNgn: string;
  annualBillingNote: string;
  endpointAllowance: string;
  retentionPolicy: string;
  deploymentModel: 'Shared Managed Infrastructure' | 'Dedicated Security Infrastructure';
  monitoringModel: 'Automated SIEM + Policy SOAR' | 'Automated SIEM/SOAR + Managed SOC Analyst Queue';
  supportLevel: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHrefType: 'soc_register' | 'contact_sales';
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Essential endpoint visibility and automated threat detection for small teams.',
    monthlyPriceNgn: '₦85,000 / mo',
    annualBillingNote: 'Billed monthly or annually via Paystack',
    endpointAllowance: 'Up to 15 Windows or Linux endpoints',
    retentionPolicy: '30-day hot alert & incident metadata retention',
    deploymentModel: 'Shared Managed Infrastructure',
    monitoringModel: 'Automated SIEM + Policy SOAR',
    supportLevel: 'Standard email support (Business hours WAT)',
    ctaLabel: 'Start with Starter',
    ctaHrefType: 'soc_register',
    features: [
      'Up to 15 enrolled Windows & Linux endpoints',
      'Continuous Wazuh SIEM log & file integrity monitoring',
      'Normalized security alert triage dashboard',
      'Low-impact automated incident creation & email alerts',
      'Monthly PDF & CSV security posture summary reports',
      'Tenant-isolated access control & mandatory audit logging',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Full SIEM correlation and policy-controlled SOAR response for growing organizations.',
    monthlyPriceNgn: '₦240,000 / mo',
    annualBillingNote: 'Billed monthly or annually via Paystack',
    endpointAllowance: 'Up to 50 Windows or Linux endpoints',
    retentionPolicy: '90-day alert, incident & report retention',
    deploymentModel: 'Shared Managed Infrastructure',
    monitoringModel: 'Automated SIEM + Policy SOAR',
    supportLevel: 'Priority email & ticket support',
    highlighted: true,
    ctaLabel: 'Start with Business',
    ctaHrefType: 'soc_register',
    features: [
      'Up to 50 enrolled Windows & Linux endpoints',
      'Multi-signal incident correlation & vulnerability visibility',
      'Shuffle SOAR automated playbooks (Brute-force, Malware, FIM)',
      '3-tier response policy engine with human approval queue',
      'Granular team RBAC (Owner, Admin, Security Manager, Auditor)',
      '90-day searchable retention & downloadable compliance exports',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tagline: 'Advanced automated response plus human SOC analyst review for critical operations.',
    monthlyPriceNgn: '₦580,000 / mo',
    annualBillingNote: 'Billed monthly or annually via Paystack',
    endpointAllowance: 'Up to 150 Windows or Linux endpoints',
    retentionPolicy: '180-day alert, incident & evidence retention',
    deploymentModel: 'Shared Managed Infrastructure',
    monitoringModel: 'Automated SIEM/SOAR + Managed SOC Analyst Queue',
    supportLevel: '24/7 critical incident escalation & SOC analyst review',
    ctaLabel: 'Start with Professional',
    ctaHrefType: 'soc_register',
    features: [
      'Up to 150 enrolled Windows & Linux endpoints',
      'Human-assisted SOC analyst triage & escalation workspace',
      'Custom response policy thresholds & approval workflows',
      'Endpoint group segmentation & vulnerability tracking',
      '180-day retention with encrypted evidence storage',
      'Dedicated onboarding session & quarterly posture review',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tagline: 'Single-tenant dedicated Wazuh & Shuffle infrastructure for regulated institutions.',
    monthlyPriceNgn: 'Custom Pricing',
    annualBillingNote: 'Annual contract with custom capacity allocation',
    endpointAllowance: '250+ endpoints with custom resource quotas',
    retentionPolicy: '365-day+ custom retention & dedicated snapshots',
    deploymentModel: 'Dedicated Security Infrastructure',
    monitoringModel: 'Automated SIEM/SOAR + Managed SOC Analyst Queue',
    supportLevel: 'Dedicated security engineering channel & custom SLA',
    ctaLabel: 'Contact Enterprise Sales',
    ctaHrefType: 'contact_sales',
    features: [
      'Dedicated Wazuh Manager, Wazuh Indexer & Shuffle SOAR instances',
      'Isolated per-customer Vault secret namespace & backup policy',
      'Custom endpoint capacity, ingestion quotas & retention',
      'Managed SOC analyst coverage with audited support access',
      'Custom SOAR workflow integration & private network peering',
      'Executive & regulatory reporting exports',
    ],
  },
];
