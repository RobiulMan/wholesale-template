import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Content-Type', 'text/plain');
  res.write(`User-agent: *
Allow: /
Disallow: /_next/
Disallow: /api/

Sitemap: ${process.env.NEXT_PUBLIC_URL}/sitemap.xml`);
  res.end();
}