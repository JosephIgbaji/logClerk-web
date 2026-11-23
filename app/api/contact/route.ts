import { randomUUID } from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { ContactEnquirySchema } from '@/lib/contact-schema';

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

  // Forward validated enquiry server-to-server to logClerk-api if reachable;
  // never expose internal email or SMTP credentials to the browser.
  const internalApiBase =
    process.env.LOGCLERK_API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    'http://localhost:4000/v1';

  let upstreamForwarded = false;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${internalApiBase.replace(/\/$/, '')}/public/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Correlation-Id': correlationId,
      },
      body: JSON.stringify(parsed.data),
      signal: controller.signal,
    });
    clearTimeout(timer);
    upstreamForwarded = res.ok;
  } catch {
    upstreamForwarded = false;
  }

  return NextResponse.json(
    {
      success: true,
      data: {
        referenceId: `enq_${correlationId.slice(0, 8)}`,
        status: 'RECEIVED',
        upstreamForwarded,
        message:
          'Your inquiry has been validated and recorded. Our security engineering team will respond via your work email.',
      },
      meta: {
        correlationId,
        timestamp: new Date().toISOString(),
      },
    },
    { status: 201 },
  );
}
