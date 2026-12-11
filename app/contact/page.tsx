import type { Metadata } from 'next';
import * as React from 'react';
import { Mail, ShieldCheck, Building2 } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { EditorialPageHero } from '@/components/editorial-page-hero';
import { Container, SurfaceCard } from '@/components/ui/primitives';
import {
  buildPageMetadata,
  CONTACT_EMAIL,
  SECURITY_EMAIL,
} from '@/lib/seo-config';

export const metadata: Metadata = buildPageMetadata({
  title: 'Free Security Assessment & SOC Consultation',
  description:
    'Book a 30-minute assessment with logClerk engineers for Windows/Linux servers, Active Directory, MSP partnerships, or dedicated enterprise SIEM/SOAR.',
  canonicalPath: '/contact',
  keywords: [
    'free cybersecurity assessment Nigeria',
    'book SOC consultation Lagos',
    'enterprise SIEM quotation Nigeria',
    'MSP security partnership enquiry',
  ],
});

export default function ContactPage(): React.JSX.Element {
  return (
    <div>
      <EditorialPageHero
        eyebrow="CONTACT & SECURITY ASSESSMENTS"
        title="Speak with logClerk"
        highlight="security engineering."
        description="Evaluating logClerk for a 20-endpoint SME, joining our MSP partner programme, or scoping a dedicated single-tenant SIEM & SOAR cluster? Book a 30-minute walkthrough."
        metaItems={[
          { label: 'Direct Enquiries', value: CONTACT_EMAIL },
          { label: 'Security Disclosure', value: SECURITY_EMAIL },
          { label: 'Assessment Call', value: '30-Min Architecture Review' },
          { label: 'Operating Hours', value: 'Mon–Sat · WAT Timezone' },
        ]}
      />

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                ENGAGEMENT TRACKS
              </p>
              <h2 className="text-xl font-semibold tracking-tight">
                How our security team can help
              </h2>
            </div>

            <div className="space-y-4">
              <SurfaceCard className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Building2 className="h-4 w-4 text-[var(--accent)]" />
                  <span>Enterprise &amp; Dedicated Pods</span>
                </div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  Custom endpoint allowances, dedicated single-tenant SIEM &amp;
                  telemetry index clusters, and custom retention policies.
                </p>
              </SurfaceCard>

              <SurfaceCard className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
                  <span>Security &amp; Vulnerability Disclosure</span>
                </div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  To report a security issue affecting logClerk infrastructure,
                  select Technical Architecture Question or email{' '}
                  <a
                    href={`mailto:${SECURITY_EMAIL}`}
                    className="font-mono text-[var(--accent)] hover:underline"
                  >
                    {SECURITY_EMAIL}
                  </a>
                  .
                </p>
              </SurfaceCard>

              <SurfaceCard className="space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Mail className="h-4 w-4 text-[var(--accent)]" />
                  <span>Contact Us Directly</span>
                </div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  General, Sales &amp; Assessments:{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="font-mono font-semibold text-[var(--accent)] hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </SurfaceCard>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </Container>
      </section>
    </div>
  );
}
