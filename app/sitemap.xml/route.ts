import { NextRequest, NextResponse } from 'next/server';

export function GET(req: NextRequest) {
  // Example: Replace with your real URLs or generate dynamically
  const domain =
    process.env.NEXT_PUBLIC_URL ||
    req.nextUrl.origin ||
    'https://your-default-domain.com';

  const urls = [
    '',
    '/about',
    '/contact',
    // Add more routes as needed
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (path) => `<url><loc>${domain}${path}</loc></url>`
  )
  .join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}