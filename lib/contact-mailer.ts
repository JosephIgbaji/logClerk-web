import nodemailer from 'nodemailer';
import { ContactEnquiryInput } from './contact-schema';
import { CONTACT_EMAIL } from './seo-config';

export interface ContactDeliveryResult {
  delivered: boolean;
  channel: 'SMTP' | 'RESEND' | 'UPSTREAM_API' | 'DEV_SIMULATED';
  upstreamForwarded: boolean;
  recipient: string;
}

export interface ContactMailerDependencies {
  env?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
  createSmtpTransport?: (options: {
    host: string;
    port: number;
    secure: boolean;
    auth: { user: string; pass: string };
  }) => {
    sendMail: (mail: {
      from: string;
      to: string;
      replyTo: string;
      subject: string;
      text: string;
      html: string;
    }) => Promise<unknown>;
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatEnquiryMessage(
  enquiry: ContactEnquiryInput,
  referenceId: string,
  correlationId: string,
): { subject: string; text: string; html: string } {
  const subject = `[logClerk Enquiry] ${enquiry.enquiryType} — ${enquiry.organizationName} (${referenceId})`;

  const text = [
    `New website enquiry submitted via logclerk.dev`,
    ``,
    `Reference ID:        ${referenceId}`,
    `Correlation ID:      ${correlationId}`,
    `Full Name:           ${enquiry.fullName}`,
    `Work Email:          ${enquiry.workEmail}`,
    `Organization:        ${enquiry.organizationName}`,
    `Enquiry Type:        ${enquiry.enquiryType}`,
    `Estimated Endpoints: ${enquiry.estimatedEndpoints}`,
    ``,
    `Message:`,
    enquiry.message,
  ].join('\n');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #0f172a; line-height: 1.5; max-width: 640px;">
      <h2 style="margin: 0 0 12px; font-size: 18px;">New Website Enquiry (${escapeHtml(referenceId)})</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 13px; margin-bottom: 16px;">
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Full Name</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(enquiry.fullName)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Work Email</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;"><a href="mailto:${escapeHtml(enquiry.workEmail)}">${escapeHtml(enquiry.workEmail)}</a></td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Organization</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(enquiry.organizationName)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Enquiry Type</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(enquiry.enquiryType)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Endpoint Fleet Size</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0;">${escapeHtml(enquiry.estimatedEndpoints)}</td></tr>
        <tr><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-weight: 600;">Correlation ID</td><td style="padding: 6px 8px; border-bottom: 1px solid #e2e8f0; font-family: monospace;">${escapeHtml(correlationId)}</td></tr>
      </table>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; font-size: 13px; white-space: pre-wrap;">${escapeHtml(enquiry.message)}</div>
    </div>
  `.trim();

  return { subject, text, html };
}

/**
 * Delivers validated website enquiries to `enquiry@logclerk.dev` via:
 * 1) SMTP (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`) using nodemailer, or
 * 2) Resend HTTPS API (`RESEND_API_KEY`),
 * plus optional server-to-server forwarding to `LOGCLERK_API_INTERNAL_URL`.
 */
export async function deliverContactEnquiry(
  enquiry: ContactEnquiryInput,
  options: { referenceId: string; correlationId: string },
  deps: ContactMailerDependencies = {},
): Promise<ContactDeliveryResult> {
  const env = deps.env ?? process.env;
  const fetchImpl = deps.fetchImpl ?? fetch;
  const recipient = (env.CONTACT_RECIPIENT_EMAIL || CONTACT_EMAIL).trim();
  const fromAddress = (
    env.CONTACT_FROM_EMAIL ||
    (env.SMTP_USER
      ? `logClerk Enquiries <${env.SMTP_USER}>`
      : `logClerk Enquiries <${CONTACT_EMAIL}>`)
  ).trim();

  const { subject, text, html } = formatEnquiryMessage(
    enquiry,
    options.referenceId,
    options.correlationId,
  );

  let emailDelivered = false;
  let channel: ContactDeliveryResult['channel'] = 'DEV_SIMULATED';

  const smtpHost = env.SMTP_HOST?.trim();
  const smtpUser = env.SMTP_USER?.trim();
  const smtpPass = env.SMTP_PASS;

  if (smtpHost && smtpUser && smtpPass) {
    const port = Number(env.SMTP_PORT || '465');
    const secure =
      env.SMTP_SECURE !== undefined
        ? env.SMTP_SECURE === 'true'
        : port === 465;

    const createTransport =
      deps.createSmtpTransport ??
      ((cfg) =>
        nodemailer.createTransport({
          host: cfg.host,
          port: cfg.port,
          secure: cfg.secure,
          auth: cfg.auth,
        }));

    const transporter = createTransport({
      host: smtpHost,
      port,
      secure,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: fromAddress,
      to: recipient,
      replyTo: enquiry.workEmail,
      subject,
      text,
      html,
    });
    emailDelivered = true;
    channel = 'SMTP';
  } else if (env.RESEND_API_KEY?.trim()) {
    const res = await fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [recipient],
        reply_to: enquiry.workEmail,
        subject,
        text,
        html,
      }),
    });

    if (!res.ok) {
      const errorText = await res.text().catch(() => res.statusText);
      throw new Error(`RESEND_DELIVERY_FAILED_${res.status}: ${errorText}`);
    }
    emailDelivered = true;
    channel = 'RESEND';
  }

  // Forward validated enquiry server-to-server to logClerk-api if configured
  let upstreamForwarded = false;
  const internalApiBase =
    env.LOGCLERK_API_INTERNAL_URL?.trim() || env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (internalApiBase) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3000);
      const res = await fetchImpl(
        `${internalApiBase.replace(/\/$/, '')}/public/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Correlation-Id': options.correlationId,
          },
          body: JSON.stringify({ ...enquiry, recipient }),
          signal: controller.signal,
        },
      );
      clearTimeout(timer);
      upstreamForwarded = res.ok;
      if (!emailDelivered && upstreamForwarded) {
        emailDelivered = true;
        channel = 'UPSTREAM_API';
      }
    } catch {
      upstreamForwarded = false;
    }
  }

  return {
    delivered: emailDelivered,
    channel,
    upstreamForwarded,
    recipient,
  };
}
