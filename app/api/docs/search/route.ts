import { NextRequest, NextResponse } from 'next/server';
import { searchDocsCatalog } from '@/lib/docs-catalog';

export async function GET(request: NextRequest): Promise<NextResponse> {
  const q = request.nextUrl.searchParams.get('q') || '';
  const matches = searchDocsCatalog(q).map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    category: doc.category,
    summary: doc.summary,
    url: `/docs/${doc.slug}`,
  }));

  return NextResponse.json({
    query: q,
    total: matches.length,
    results: matches,
  });
}
