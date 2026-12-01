'use client';

import * as React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { SurfaceCard } from '@/components/ui/primitives';
import {
  ContactEnquiryInput,
  ContactEnquirySchema,
} from '@/lib/contact-schema';
import { CONTACT_EMAIL } from '@/lib/seo-config';

export function ContactForm(): React.JSX.Element {
  const [form, setForm] = React.useState<ContactEnquiryInput>({
    fullName: '',
    workEmail: '',
    organizationName: '',
    enquiryType: 'SECURITY_ASSESSMENT',
    estimatedEndpoints: '16_50',
    message: '',
    websiteHoneypot: '',
  });
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string>>(
    {},
  );
  const [submitting, setSubmitting] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [referenceId, setReferenceId] = React.useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setSubmitError(null);

    const parsed = ContactEnquirySchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        setSubmitError(
          payload?.error?.message ||
            'Unable to submit your enquiry at this time.',
        );
        return;
      }
      setReferenceId(payload.data.referenceId);
    } catch {
      setSubmitError('Network error while submitting form. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceId) {
    return (
      <SurfaceCard className="space-y-4 p-8">
        <div className="flex items-center gap-2.5 text-[var(--success)]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <h2 className="text-lg font-semibold">Enquiry Received</h2>
        </div>
        <p className="text-sm text-[var(--muted-foreground)]">
          Thank you for contacting logClerk. Your request has been validated and
          routed to{' '}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-mono font-semibold text-[var(--accent)] hover:underline"
          >
            {CONTACT_EMAIL}
          </a>{' '}
          under reference{' '}
          <code className="font-mono font-semibold text-[var(--foreground)]">
            {referenceId}
          </code>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setReferenceId(null);
            setForm({
              ...form,
              message: '',
            });
          }}
          className="inline-flex h-9 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface-muted)] px-4 text-xs font-semibold text-[var(--foreground)]"
        >
          Submit another inquiry
        </button>
      </SurfaceCard>
    );
  }

  return (
    <SurfaceCard className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {submitError && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-md border border-[var(--destructive-border)] bg-[var(--destructive-surface)] p-3 text-xs text-[var(--destructive)]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{submitError}</span>
          </div>
        )}

        {/* Honeypot anti-bot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="websiteHoneypot">Website</label>
          <input
            id="websiteHoneypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.websiteHoneypot}
            onChange={(e) =>
              setForm({ ...form, websiteHoneypot: e.target.value })
            }
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold text-[var(--foreground)]"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={
                fieldErrors.fullName ? 'fullName-error' : undefined
              }
              className="h-9 w-full rounded-md border border-[var(--input)] bg-[var(--surface)] px-3 text-xs text-[var(--foreground)]"
              placeholder="Adaeze Okafor"
            />
            {fieldErrors.fullName && (
              <p
                id="fullName-error"
                className="text-[11px] text-[var(--destructive)]"
              >
                {fieldErrors.fullName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="workEmail"
              className="block text-xs font-semibold text-[var(--foreground)]"
            >
              Work Email *
            </label>
            <input
              id="workEmail"
              type="email"
              required
              value={form.workEmail}
              onChange={(e) => setForm({ ...form, workEmail: e.target.value })}
              aria-invalid={Boolean(fieldErrors.workEmail)}
              aria-describedby={
                fieldErrors.workEmail ? 'workEmail-error' : undefined
              }
              className="h-9 w-full rounded-md border border-[var(--input)] bg-[var(--surface)] px-3 text-xs text-[var(--foreground)]"
              placeholder="adaeze@company.com"
            />
            {fieldErrors.workEmail && (
              <p
                id="workEmail-error"
                className="text-[11px] text-[var(--destructive)]"
              >
                {fieldErrors.workEmail}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label
              htmlFor="organizationName"
              className="block text-xs font-semibold text-[var(--foreground)]"
            >
              Organization Name *
            </label>
            <input
              id="organizationName"
              type="text"
              required
              value={form.organizationName}
              onChange={(e) =>
                setForm({ ...form, organizationName: e.target.value })
              }
              aria-invalid={Boolean(fieldErrors.organizationName)}
              aria-describedby={
                fieldErrors.organizationName
                  ? 'organizationName-error'
                  : undefined
              }
              className="h-9 w-full rounded-md border border-[var(--input)] bg-[var(--surface)] px-3 text-xs text-[var(--foreground)]"
              placeholder="Acme Financial Ltd"
            />
            {fieldErrors.organizationName && (
              <p
                id="organizationName-error"
                className="text-[11px] text-[var(--destructive)]"
              >
                {fieldErrors.organizationName}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="enquiryType"
              className="block text-xs font-semibold text-[var(--foreground)]"
            >
              Enquiry Type
            </label>
            <select
              id="enquiryType"
              value={form.enquiryType}
              onChange={(e) =>
                setForm({
                  ...form,
                  enquiryType: e.target
                    .value as ContactEnquiryInput['enquiryType'],
                })
              }
              className="h-9 w-full rounded-md border border-[var(--input)] bg-[var(--surface)] px-3 text-xs text-[var(--foreground)]"
            >
              <option value="SECURITY_ASSESSMENT">
                Book a Free Security Assessment
              </option>
              <option value="GENERAL_SALES">
                General Sales &amp; Subscription Plans
              </option>
              <option value="MSP_PARTNER">
                MSP / IT Service Provider Partnership
              </option>
              <option value="DEDICATED_ENTERPRISE">
                Dedicated Enterprise Environment
              </option>
              <option value="MANAGED_SOC">
                Managed SOC Analyst Services
              </option>
              <option value="TECHNICAL_SUPPORT">
                Technical Architecture or Disclosure
              </option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="estimatedEndpoints"
              className="block text-xs font-semibold text-[var(--foreground)]"
            >
              Endpoint Fleet Size
            </label>
            <select
              id="estimatedEndpoints"
              value={form.estimatedEndpoints}
              onChange={(e) =>
                setForm({
                  ...form,
                  estimatedEndpoints: e.target
                    .value as ContactEnquiryInput['estimatedEndpoints'],
                })
              }
              className="h-9 w-full rounded-md border border-[var(--input)] bg-[var(--surface)] px-3 text-xs text-[var(--foreground)]"
            >
              <option value="1_15">1 – 15 Endpoints</option>
              <option value="16_50">16 – 50 Endpoints</option>
              <option value="51_150">51 – 150 Endpoints</option>
              <option value="150_PLUS">150+ Endpoints (Enterprise)</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="message"
            className="block text-xs font-semibold text-[var(--foreground)]"
          >
            How can our security team help? *
          </label>
          <textarea
            id="message"
            rows={4}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? 'message-error' : undefined}
            className="w-full rounded-md border border-[var(--input)] bg-[var(--surface)] p-3 text-xs text-[var(--foreground)]"
            placeholder="Describe your Windows/Linux environment, deployment preference (Shared vs. Dedicated), or onboarding timeline..."
          />
          {fieldErrors.message && (
            <p
              id="message-error"
              className="text-[11px] text-[var(--destructive)]"
            >
              {fieldErrors.message}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-[11px] text-[var(--muted-foreground)]">
            Validated server-side. We never share your organization details with
            third-party marketers.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-10 items-center justify-center rounded-md bg-[var(--primary)] px-5 text-xs font-semibold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? 'Submitting…' : 'Send Enquiry'}
          </button>
        </div>
      </form>
    </SurfaceCard>
  );
}
