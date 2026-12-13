export async function GET() {
  const robotsTxt = `# Sand Calculator - robots.txt
User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: https://www.sandcalculator.online/sitemap.xml
`;
  return new Response(robotsTxt, {
    headers: { 'Content-Type': 'text/plain', 'Cache-Control': 'public, max-age=3600' },
  });
}
