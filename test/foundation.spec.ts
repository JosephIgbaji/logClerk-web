import { describe, expect, it } from 'vitest';
import { deliverContactEnquiry } from '../lib/contact-mailer';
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
  CONTACT_EMAIL,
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

    const soarMatches = searchDocsCatalog('SOAR');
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
        'We need a dedicated single-tenant SIEM and SOAR environment for 200 Linux servers.',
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

  it('routes website enquiries to enquiry@logclerk.dev via SMTP or Resend with XSS-safe HTML escaping', async () => {
    expect(CONTACT_EMAIL).toBe('enquiry@logclerk.dev');
    const jsonLd = buildGlobalJsonLdGraph();
    const org = jsonLd['@graph'][0] as { email?: string };
    expect(org.email).toBe('enquiry@logclerk.dev');

    let sentMail: Record<string, unknown> | undefined;
    const smtpRes = await deliverContactEnquiry(
      {
        fullName: 'Adaeze <Okafor>',
        workEmail: 'adaeze@fintech.ng',
        organizationName: 'Fintech NG & Co',
        enquiryType: 'SECURITY_ASSESSMENT',
        estimatedEndpoints: '16_50',
        message: 'We need endpoint monitoring and AI investigations for 40 servers.',
      },
      { referenceId: 'enq_1234', correlationId: 'corr_1234' },
      {
        env: {
          SMTP_HOST: 'smtp.logclerk.dev',
          SMTP_PORT: '465',
          SMTP_USER: 'enquiry@logclerk.dev',
          SMTP_PASS: 'app-password',
        },
        createSmtpTransport: () => ({
          sendMail: async (mail) => {
            sentMail = mail;
            return { accepted: ['enquiry@logclerk.dev'] };
          },
        }),
      },
    );

    expect(smtpRes.delivered).toBe(true);
    expect(smtpRes.channel).toBe('SMTP');
    expect(smtpRes.recipient).toBe('enquiry@logclerk.dev');
    expect(sentMail?.to).toBe('enquiry@logclerk.dev');
    expect(sentMail?.replyTo).toBe('adaeze@fintech.ng');
    expect(String(sentMail?.html)).toContain('Adaeze &lt;Okafor&gt;');

    let resendBody: Record<string, unknown> | undefined;
    const resendRes = await deliverContactEnquiry(
      {
        fullName: 'Chidi Nwosu',
        workEmail: 'chidi@fintech.ng',
        organizationName: 'Fintech NG',
        enquiryType: 'GENERAL_SALES',
        estimatedEndpoints: '51_150',
        message: 'Interested in Growth tier pricing and Copilot rollout timeline.',
      },
      { referenceId: 'enq_5678', correlationId: 'corr_5678' },
      {
        env: { RESEND_API_KEY: 're_test_123' },
        fetchImpl: (async (_url, init) => {
          resendBody = JSON.parse(String(init?.body)) as Record<string, unknown>;
          return new Response(JSON.stringify({ id: 'email_1' }), { status: 200 });
        }) as typeof fetch,
      },
    );

    expect(resendRes.delivered).toBe(true);
    expect(resendRes.channel).toBe('RESEND');
    expect(resendBody?.to).toEqual(['enquiry@logclerk.dev']);
    expect(resendBody?.reply_to).toBe('chidi@fintech.ng');

    const unconfiguredRes = await deliverContactEnquiry(
      {
        fullName: 'Test User',
        workEmail: 'test@company.ng',
        organizationName: 'Test Org',
        enquiryType: 'MANAGED_SOC',
        estimatedEndpoints: '1_15',
        message: 'Testing unconfigured transport fallback in development mode.',
      },
      { referenceId: 'enq_0000', correlationId: 'corr_0000' },
      { env: {} },
    );
    expect(unconfiguredRes.delivered).toBe(false);
    expect(unconfiguredRes.channel).toBe('DEV_SIMULATED');
    expect(unconfiguredRes.recipient).toBe('enquiry@logclerk.dev');
  });
});
