import { describe, expect, it } from 'vitest';
import { ContactEnquirySchema } from '../lib/contact-schema';
import {
  DOCS_ARTICLES,
  getDocBySlug,
  searchDocsCatalog,
} from '../lib/docs-catalog';
import { getWebEnv } from '../lib/env';
import { PRICING_PLANS } from '../lib/pricing-data';
import {
  ALL_GLOBAL_SEO_KEYWORDS,
  buildGlobalJsonLdGraph,
  buildPageMetadata,
  clampMetaDescription,
  clampMetaTitle,
  COMPETITOR_COMPARISON_MATRIX,
  LANDING_FAQ_ITEMS,
} from '../lib/seo-config';
import { cn, SEMANTIC_DESIGN_TOKENS } from '../lib/utils';

describe('logClerk-web Layer 2 Public Website & Documentation', () => {
  it('merges class names deterministically', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('defines all 14 mandatory semantic design tokens', () => {
    expect(SEMANTIC_DESIGN_TOKENS).toHaveLength(14);
    expect(SEMANTIC_DESIGN_TOKENS).toContain('--background');
    expect(SEMANTIC_DESIGN_TOKENS).toContain('--foreground');
  });

  it('validates public environment configuration defaults', () => {
    const env = getWebEnv({});
    expect(env.NEXT_PUBLIC_SITE_URL).toBe('http://localhost:3000');
    expect(env.NEXT_PUBLIC_SOC_CONSOLE_URL).toBe('http://localhost:3001');
    expect(env.NEXT_PUBLIC_API_BASE_URL).toBe('http://localhost:4000/v1');
  });

  it('provides all 4 subscription plans distinguishing automated vs human-managed SOC and commercial transparency fields', () => {
    expect(PRICING_PLANS.map((p) => p.id)).toEqual([
      'starter',
      'business',
      'professional',
      'enterprise',
    ]);
    expect(PRICING_PLANS.map((p) => p.commercialAlias)).toEqual([
      'Essential',
      'Growth',
      'Managed',
      'Enterprise',
    ]);
    const starter = PRICING_PLANS.find((p) => p.id === 'starter');
    const professional = PRICING_PLANS.find((p) => p.id === 'professional');
    expect(starter?.monitoringModel).toBe('Automated SIEM + Policy SOAR');
    expect(starter?.fairUseIngestionAllowance).toContain('25 GB');
    expect(professional?.monitoringModel).toBe(
      'Automated SIEM/SOAR + Managed SOC Analyst Queue',
    );
    expect(professional?.analystCoverageHours).toContain('WAT');
  });

  it('contains all 17 required documentation articles including AI guides and supports search', () => {
    const requiredSlugs = [
      'getting-started',
      'account-registration',
      'endpoint-installation',
      'windows-installation',
      'linux-installation',
      'endpoint-troubleshooting',
      'security-alerts',
      'incident-management',
      'automated-response',
      'user-management',
      'subscription-management',
      'api-documentation',
      'integration-guides',
      'ai-security-analyst-and-copilot',
      'ai-threat-hunting-and-posture',
      'ai-response-governance-and-evaluation',
      'faq',
    ];
    expect(DOCS_ARTICLES).toHaveLength(17);
    for (const slug of requiredSlugs) {
      expect(getDocBySlug(slug)).toBeDefined();
    }

    const soarMatches = searchDocsCatalog('Shuffle SOAR');
    expect(soarMatches.length).toBeGreaterThan(0);
    expect(soarMatches.some((d) => d.slug === 'automated-response')).toBe(true);

    const aiMatches = searchDocsCatalog('Copilot');
    expect(aiMatches.some((d) => d.slug === 'ai-security-analyst-and-copilot')).toBe(true);
  });

  it('validates contact enquiries and rejects invalid emails or bot honeypots', () => {
    const valid = ContactEnquirySchema.safeParse({
      fullName: 'Chidi Nwosu',
      workEmail: 'chidi@fintech.ng',
      organizationName: 'Fintech NG Ltd',
      enquiryType: 'DEDICATED_ENTERPRISE',
      estimatedEndpoints: '150_PLUS',
      message:
        'We need a dedicated Wazuh and Shuffle environment for 200 Linux servers.',
      websiteHoneypot: '',
    });
    expect(valid.success).toBe(true);

    const botRejected = ContactEnquirySchema.safeParse({
      fullName: 'Bot',
      workEmail: 'bot@spam.com',
      organizationName: 'Spam Corp',
      enquiryType: 'GENERAL_SALES',
      estimatedEndpoints: '1_15',
      message: 'This is a valid length message from an automated bot.',
      websiteHoneypot: 'http://spam-link.com',
    });
    expect(botRejected.success).toBe(false);
  });

  it('configures competitive SEO metadata, service & competitor keywords, and JSON-LD structured data graph', () => {
    expect(ALL_GLOBAL_SEO_KEYWORDS.length).toBeGreaterThanOrEqual(20);
    expect(
      ALL_GLOBAL_SEO_KEYWORDS.some((k) => k.toLowerCase().includes('wazuh cloud')),
    ).toBe(true);
    expect(
      ALL_GLOBAL_SEO_KEYWORDS.some((k) => k.toLowerCase().includes('huntress')),
    ).toBe(true);
    expect(
      ALL_GLOBAL_SEO_KEYWORDS.some((k) => k.toLowerCase().includes('blumira')),
    ).toBe(true);
    expect(
      ALL_GLOBAL_SEO_KEYWORDS.some((k) => k.toLowerCase().includes('arctic wolf')),
    ).toBe(true);

    const meta = buildPageMetadata({
      title: 'Managed SOC Pricing',
      description: 'Predictable Naira pricing.',
      canonicalPath: '/pricing',
      keywords: ['custom pricing keyword'],
    });
    expect(meta.alternates?.canonical).toBe('/pricing');
    expect(Array.isArray(meta.keywords)).toBe(true);

    const jsonLd = buildGlobalJsonLdGraph();
    expect(jsonLd['@graph']).toHaveLength(5);
    expect(COMPETITOR_COMPARISON_MATRIX.length).toBeGreaterThanOrEqual(4);
    expect(LANDING_FAQ_ITEMS.length).toBeGreaterThanOrEqual(5);
  });

  it('keeps dynamic doc titles and meta descriptions within Bing/Google length bounds', () => {
    for (const doc of DOCS_ARTICLES) {
      const clampedTitle = clampMetaTitle(doc.title);
      const renderedTitle = `${clampedTitle} | logClerk`;
      expect(renderedTitle.length).toBeGreaterThanOrEqual(20);
      expect(renderedTitle.length).toBeLessThanOrEqual(65);

      const clampedDesc = clampMetaDescription(doc.summary);
      expect(clampedDesc.length).toBeGreaterThanOrEqual(70);
      expect(clampedDesc.length).toBeLessThanOrEqual(155);
    }

    expect(clampMetaDescription('Short summary.')).toHaveLength(
      'Short summary. Operator documentation for logClerk Managed SIEM, SOAR & AI.'.length,
    );
  });
});
