import type { Metadata } from 'next';

// ============================================================================
// CENTRAL SEO, COMPETITIVE KEYWORD & STRUCTURED DATA (JSON-LD) CONFIGURATION
// Designed to rank for:
// 1. Core services offered (Managed SOC Nigeria/Africa, Managed SIEM & SOAR,
//    Cybersecurity-as-a-Service, Endpoint & Server Monitoring, Incident Response)
// 2. High-intent competitor comparison & alternative queries (Huntress, Blumira,
//    Arctic Wolf, Wazuh Cloud, Troan Digital, Splunk/Sentinel SME alternatives)
// ============================================================================

export const SITE_URL = 'https://logclerk.dev';
export const SITE_NAME = 'logClerk';
export const CONTACT_EMAIL = 'enquiry@logclerk.dev';
export const SECURITY_EMAIL = 'security@logclerk.dev';

export const CORE_SERVICE_SEO_KEYWORDS: string[] = [
  'managed security operations center Nigeria',
  'SOC as a Service Africa',
  'managed SIEM and SOAR Nigeria',
  'Cybersecurity as a Service for SMEs',
  'managed Wazuh SIEM service',
  'managed Shuffle SOAR automation',
  'Windows and Linux server security monitoring',
  '24/7 automated threat detection Nigeria',
  'SSH brute force and ransomware detection',
  'file integrity monitoring FIM service',
  'Active Directory and FortiGate log monitoring',
  'MSP multi-tenant cybersecurity platform Africa',
  'NDPA 2023 security monitoring and audit logging',
  'fintech cybersecurity compliance Nigeria',
  'affordable SOC for small business in Naira',
  'AI security analyst and threat hunting Nigeria',
  'AI security copilot for SMEs and MSPs',
  'human-approved AI incident response SOAR',
];

export const COMPETITOR_ALTERNATIVE_SEO_KEYWORDS: string[] = [
  'Wazuh Cloud alternative with managed SOAR and incident response',
  'Huntress alternative for Nigeria and Africa in Naira',
  'Blumira SIEM alternative for African SMEs',
  'Arctic Wolf MDR alternative for growing businesses',
  'Troan Digital SOC alternative Nigeria',
  'Microsoft Sentinel and CrowdStrike SME alternative Africa',
  'Splunk and QRadar affordable alternative for Nigerian businesses',
  'managed Wazuh vs Wazuh Cloud comparison',
  'best managed SOC provider in Lagos Nigeria',
];

export const ALL_GLOBAL_SEO_KEYWORDS: string[] = [
  ...CORE_SERVICE_SEO_KEYWORDS,
  ...COMPETITOR_ALTERNATIVE_SEO_KEYWORDS,
];

export interface PageSeoInput {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
}

/**
 * Trims a dynamic page title so that with the root template (` | logClerk`,
 * 11 characters) the rendered <title> never exceeds Bing's 65-character limit.
 */
export function clampMetaTitle(rawTitle: string, maxLength = 52): string {
  const clean = rawTitle.trim();
  if (clean.length <= maxLength) {
    return clean;
  }
  const sliced = clean.slice(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  const bounded = lastSpace > 18 ? sliced.slice(0, lastSpace) : sliced;
  return bounded.replace(/(?:\s+&\s*\d+|[\s,&—:-]+)$/, '');
}

/**
 * Ensures a dynamic meta description stays within Bing/Google's 70–155 char
 * target window without cutting mid-word.
 */
export function clampMetaDescription(
  rawDescription: string,
  maxLength = 155,
): string {
  const clean = rawDescription.trim();
  if (clean.length <= maxLength) {
    return clean.length >= 70
      ? clean
      : `${clean} Operator documentation for logClerk Managed SIEM, SOAR & AI.`;
  }
  const sliced = clean.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  const bounded = lastSpace > 60 ? sliced.slice(0, lastSpace) : sliced;
  return `${bounded.replace(/[\s,;:-]+$/, '')}...`;
}

/**
 * Generates consistent, search-engine-optimized Next.js Metadata for any page,
 * combining page-specific intent keywords with core service and competitor keywords.
 */
export function buildPageMetadata(input: PageSeoInput): Metadata {
  const combinedKeywords = Array.from(
    new Set([...(input.keywords || []), ...ALL_GLOBAL_SEO_KEYWORDS]),
  );
  const fullUrl =
    input.canonicalPath === '/'
      ? SITE_URL
      : `${SITE_URL}${input.canonicalPath}`;

  return {
    title: input.title,
    description: input.description,
    keywords: combinedKeywords,
    alternates: {
      canonical: input.canonicalPath,
      languages: {
        'en-NG': input.canonicalPath,
        en: input.canonicalPath,
      },
    },
    openGraph: {
      type: input.ogType || 'website',
      locale: 'en_NG',
      url: fullUrl,
      siteName: SITE_NAME,
      title: `${input.title} | ${SITE_NAME}`,
      description: input.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${input.title} | ${SITE_NAME}`,
      description: input.description,
    },
  };
}

export interface CompetitorComparisonRow {
  provider: string;
  category: string;
  pricingModel: string;
  whoMonitorsAndResponds: string;
  logClerkAdvantage: string;
}

/**
 * Fact-based, transparent comparison matrix helping buyers searching for
 * Wazuh Cloud, Huntress, Blumira, Arctic Wolf, or local Nigerian SOC providers.
 */
export const COMPETITOR_COMPARISON_MATRIX: CompetitorComparisonRow[] = [
  {
    provider: 'logClerk (Essential, Growth & Managed)',
    category: 'Managed Security Operations (SIEM + Policy SOAR)',
    pricingModel:
      'Predictable Naira (₦85,000 – ₦580,000/mo) via Paystack with clear endpoint & fair-use data tiers',
    whoMonitorsAndResponds:
      'Continuous automated detection, AI-assisted incident triage & correlation, evidence-first investigations, and 3-tier approval-gated SOAR containment (plus analyst-assisted reviews on Managed & Enterprise)',
    logClerkAdvantage:
      'Built specifically for Nigerian & African SMEs and MSPs with Naira billing, Wazuh + Shuffle orchestration, tenant-scoped AI Security Copilot & bounded threat hunting, and 5-layer isolation.',
  },
  {
    provider: 'Wazuh Cloud (Hosted SIEM)',
    category: 'Hosted Wazuh Infrastructure Only',
    pricingModel: 'USD-billed cloud infrastructure (~$571+/mo for 100 agents)',
    whoMonitorsAndResponds:
      'Customer remains responsible for rule tuning, alert triage, investigation, and building external SOAR playbooks',
    logClerkAdvantage:
      'logClerk adds correlated plain-English incident workflows, pre-built Shuffle SOAR containment playbooks, human approval gates, and Naira entry tiers starting at 15 endpoints.',
  },
  {
    provider: 'Huntress / Blumira / Arctic Wolf',
    category: 'Global Enterprise MDR & Cloud SIEM',
    pricingModel:
      'USD per-seat or per-endpoint annual contracts aimed at North American & European mid-market budgets',
    whoMonitorsAndResponds:
      'Strong 24/7 global MDR or cloud SIEM detections, often requiring USD wire/card settlement and higher minimum commitments',
    logClerkAdvantage:
      'logClerk delivers approachable, locally supported security operations with Paystack Naira billing, transparent SME packages, and dedicated single-tenant upgrade paths.',
  },
  {
    provider: 'Traditional In-House or Enterprise SOC',
    category: 'DIY Self-Hosted SIEM + Internal Analysts',
    pricingModel:
      '₦25M+ / year in server hardware, indexer storage, and full-time security engineering salaries',
    whoMonitorsAndResponds:
      'Your internal IT team must maintain servers, write parsers, and review thousands of raw logs daily',
    logClerkAdvantage:
      'Deploy in under 10 minutes with zero SIEM hardware to maintain and immediate 48-to-1 alert noise correlation.',
  },
];

export const LANDING_FAQ_ITEMS = [
  {
    question:
      'How is logClerk different from Wazuh Cloud or self-hosting Wazuh?',
    answer:
      'Wazuh Cloud and self-hosted Wazuh provide raw SIEM infrastructure, leaving your team to manage rule tuning, noisy alert streams, and manual incident response. logClerk wraps Wazuh SIEM and Shuffle SOAR inside a multi-tenant security operations service that correlates raw alerts into plain-English incidents, enriches attacker IPs automatically, enforces human approval gates before high-impact containment, and generates monthly executive PDF reports—billed predictably in Naira.',
  },
  {
    question:
      'How does logClerk compare to global MDR and SIEM providers like Huntress, Blumira, or Arctic Wolf?',
    answer:
      'Global providers like Huntress, Blumira, and Arctic Wolf set a high bar for outcome-driven security, but their USD pricing, annual minimums, and international billing structures often place them out of reach for growing Nigerian and African SMEs. logClerk brings outcome-focused incident correlation, predictable Naira tiers starting at ₦85,000/month, and local engineering support tailored to African businesses and MSPs.',
  },
  {
    question:
      'Does logClerk include a 24/7 human SOC or automated security monitoring?',
    answer:
      'We state our operational boundaries transparently: Essential (₦85,000/mo) and Growth (₦240,000/mo) provide 24/7 continuous automated SIEM detection and policy-controlled SOAR response for your internal IT team or MSP. Managed (₦580,000/mo) adds scheduled analyst-assisted incident reviews (Mon–Sat, 08:00–20:00 WAT) and critical incident escalation. Enterprise provides custom SLA coverage on dedicated single-tenant infrastructure.',
  },
  {
    question:
      'Can logClerk monitor more than Windows and Linux endpoints?',
    answer:
      'Yes. Windows Server, Windows 10/11, Ubuntu, Debian, RHEL, Active Directory Domain Controllers, Proxmox VE, and standard RFC 5424 Syslog appliances are available now. Dedicated connectors for Fortinet FortiGate, Cisco ASA/Firepower, Microsoft 365 / Entra ID, and cloud audit logs (AWS CloudTrail, Azure, GCP) are on our published integrations roadmap.',
  },
  {
    question:
      'Can Managed Service Providers (MSPs) and IT consultants manage multiple clients on logClerk?',
    answer:
      'Yes. logClerk includes native multi-organization membership switching, 5-layer tenant isolation, partner role assignments, and downloadable monthly executive PDF reports so IT providers can deliver managed security operations to dozens of SME clients without ever mixing client data.',
  },
  {
    question:
      'What do logClerk AI Security Copilot, AI Security Analyst, and AI Threat Hunting actually do?',
    answer:
      'The AI Security Analyst enriches prioritized incidents with evidence-first findings, hypotheses, limitations, and MITRE ATT&CK context; the tenant-scoped Security Copilot answers plain-English security questions using 9 read-only allowlisted tools; and AI Threat Hunting converts natural-language requests into bounded, validated security searches. Deterministic SIEM rules remain intact, and high-impact containment actions still require explicit human approval.',
  },
];

/**
 * Generates the comprehensive JSON-LD @graph for rich search engine snippets
 * (Organization, SoftwareApplication, Service, OfferCatalog, and FAQPage).
 */
export function buildGlobalJsonLdGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'logClerk Technologies',
        alternateName: 'logClerk Managed Security Operations (SIEM & SOAR)',
        url: SITE_URL,
        email: CONTACT_EMAIL,
        areaServed: [
          { '@type': 'Country', name: 'Nigeria' },
          { '@type': 'Continent', name: 'Africa' },
          'Worldwide',
        ],
        knowsAbout: [
          'Managed Security Operations Center (SOCaaS)',
          'Security Information and Event Management (SIEM)',
          'Security Orchestration, Automation and Response (SOAR)',
          'Wazuh SIEM Management',
          'Shuffle SOAR Automation',
          'Endpoint Security Monitoring',
          'Incident Response and Threat Containment',
          'Nigeria Data Protection Act (NDPA) Technical Safeguards',
        ],
        sameAs: [
          'https://github.com/JosephIgbaji/logClerk-web',
          'https://x.com/logclerk',
          'https://linkedin.com/company/logclerk',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'logClerk — Managed Security Operations, SIEM & SOAR',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en-NG',
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#software`,
        name: 'logClerk Managed SIEM & SOAR Platform',
        applicationCategory: 'SecurityApplication',
        applicationSubCategory:
          'Managed Security Operations Center (SOCaaS), SIEM, and SOAR',
        operatingSystem:
          'Windows Server, Windows 11, Ubuntu Linux, Debian, RHEL, Proxmox VE, Cloud Web',
        url: SITE_URL,
        description:
          'Managed Security Operations service for growing businesses and MSPs. Continuous threat detection, evidence-first AI security investigations, tenant-scoped Copilot Q&A, bounded threat hunting, and approval-gated automated response powered by Wazuh SIEM and Shuffle SOAR.',
        featureList: [
          'Continuous Windows and Linux endpoint & server security monitoring',
          '48-to-1 alert noise reduction, AI alert triage & evidence-first incident investigations',
          'Tenant-scoped AI Security Copilot & bounded natural-language Threat Hunting',
          'Deterministic 8-dimension security posture advisor & 7 exportable AI security reports',
          '3-tier policy-controlled Shuffle SOAR & human-approved AI response recommendations',
          '5-layer multi-tenant isolation & private-hosted Enterprise AI model routing',
        ],
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'NGN',
          lowPrice: '85000',
          highPrice: '580000',
          offerCount: '4',
          offers: [
            {
              '@type': 'Offer',
              name: 'Essential (Starter) Managed SIEM Plan',
              price: '85000',
              priceCurrency: 'NGN',
              description:
                'Up to 15 Windows/Linux endpoints, 25 GB/mo fair-use ingestion, 30-day searchable retention, and monthly executive reports.',
            },
            {
              '@type': 'Offer',
              name: 'Growth (Business) Managed SIEM & SOAR Plan',
              price: '240000',
              priceCurrency: 'NGN',
              description:
                'Up to 50 Windows/Linux endpoints, 100 GB/mo fair-use ingestion, 90-day searchable retention, and approval-gated Shuffle SOAR playbooks.',
            },
            {
              '@type': 'Offer',
              name: 'Managed (Professional) Analyst-Assisted SOC Plan',
              price: '580000',
              priceCurrency: 'NGN',
              description:
                'Up to 150 endpoints, 250 GB/mo ingestion, 180-day searchable retention, and scheduled analyst-assisted incident reviews.',
            },
          ],
        },
      },
      {
        '@type': 'Service',
        '@id': `${SITE_URL}/#service`,
        name: 'Managed Security Operations Center (SOCaaS) & Incident Response',
        serviceType: 'Managed Cybersecurity, SIEM Monitoring, and SOAR Automation',
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: ['Nigeria', 'Africa', 'Global'],
        description:
          'Affordable managed security monitoring, threat correlation, and guided incident response for SMEs, technology companies, financial institutions, and MSPs.',
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: LANDING_FAQ_ITEMS.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}
