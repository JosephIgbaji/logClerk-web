import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { deliverContactEnquiry } from '@/lib/contact-mailer';
import { ContactEnquirySchema } from '@/lib/contact-schema';
import { CONTACT_EMAIL } from '@/lib/seo-config';

export async function POST(request: NextRequest): Promise<NextResponse> {
  const correlationId =
    request.headers.get('x-correlation-id') || randomUUID();

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'INVALID_JSON_PAYLOAD',
          message: 'Request body must be valid JSON.',
          statusCode: 400,
        },
        meta: { correlationId, timestamp: new Date().toISOString() },
      },
      { status: 400 },
    );
  }

  const parsed = ContactEnquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Please correct the highlighted fields and try again.',
          statusCode: 422,
          details: parsed.error.issues.map((issue) => ({
            field: issue.path.join('.'),
            issue: issue.message,
          })),
        },
        meta: { correlationId, timestamp: new Date().toISOString() },
      },
      { status: 422 },
    );
  }

  const referenceId = `enq_${correlationId.slice(0, 8)}`;

  let delivery;
  try {
    delivery = await deliverContactEnquiry(parsed.data, {
      referenceId,
      correlationId,
    });
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'EMAIL_DELIVERY_FAILED',
          message: `We could not deliver your message automatically right now. Please email us directly at ${CONTACT_EMAIL}.`,
          statusCode: 502,
        },
        meta: { correlationId, timestamp: new Date().toISOString() },
      },
      { status: 502 },
    );
  }

  if (!delivery.delivered && process.env.NODE_ENV === 'production') {
    return NextResponse.json(
      {
        success: false,
        error: {
          code: 'EMAIL_TRANSPORT_UNCONFIGURED',
          message: `Automated email transport is temporarily unavailable. Please email your enquiry directly to ${CONTACT_EMAIL}.`,
          statusCode: 503,
        },
        meta: { correlationId, timestamp: new Date().toISOString() },
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      success: true,
      data: {
        referenceId,
        status: 'RECEIVED',
        recipient: delivery.recipient,
        deliveryChannel: delivery.channel,
        upstreamForwarded: delivery.upstreamForwarded,
        message: `Your inquiry has been validated and routed to ${delivery.recipient}. Our security engineering team will respond via your work email.`,
      },
      meta: {
        correlationId,
        timestamp: new Date().toISOString(),
      },
    },
    { status: 201 },
  );
}
