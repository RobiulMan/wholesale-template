import { NextRequest, NextResponse } from 'next/server';

export function GET(req: NextRequest) {
  const domain =
    process.env.NEXT_PUBLIC_URL ||
    req.nextUrl.origin ||
    'https://your-default-domain.com';

  const content = `User-agent: *
Allow: /

Disallow: /_next/
Disallow: /_vercel/
Disallow: /api/
Disallow: /admin/
Disallow: /dashboard/
Disallow: /preview/
Disallow: /*.json
Disallow: /*.env

Sitemap: ${domain}/sitemap.xml
`;

  return new NextResponse(content, {
    headers: { 'Content-Type': 'text/plain' },
  });
}