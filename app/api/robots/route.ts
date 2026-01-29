import { NextResponse } from 'next/server';

export async function GET() {
  const body = `User-agent: *\nAllow: /\nDisallow: /_next/\nDisallow: /api/\n\nSitemap: ${process.env.NEXT_PUBLIC_URL || ''}/sitemap.xml`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
