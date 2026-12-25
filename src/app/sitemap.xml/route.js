// ============================================================
// FILE: src/app/sitemap.xml/route.js
// PURPOSE: Dynamic sitemap — updated to await async
//          getAllBlogs() from Supabase database.
// PLACEMENT: src/app/sitemap.xml/route.js (REPLACE)
// ============================================================

import { calculators, categories } from '@/data/calculators';
import { getBlogSummaries } from '@/lib/blogUtils';

export async function GET() {
  const baseUrl = 'https://www.sandcalculator.online';
  const today   = new Date().toISOString().split('T')[0];

  // ── Static pages ─────────────────────────────────────────
  const staticPages = [
    { url: '/',            priority: '1.0', changefreq: 'weekly'  },
    { url: '/calculators', priority: '0.9', changefreq: 'weekly'  },
    { url: '/blog',        priority: '0.8', changefreq: 'daily'   },
    { url: '/about',       priority: '0.7', changefreq: 'monthly' },
    { url: '/privacy',     priority: '0.5', changefreq: 'monthly' },
    { url: '/contact',     priority: '0.5', changefreq: 'monthly' },
    { url: '/terms',       priority: '0.4', changefreq: 'monthly' },
    { url: '/embed',       priority: '0.6', changefreq: 'monthly' },
  ];

  // ── Category pages ────────────────────────────────────────
  const categoryPages = categories.map((category) => ({
    url:        `/categories/${category.slug}`,
    priority:   '0.85',
    changefreq: 'weekly',
  }));

  // ── Calculator pages ──────────────────────────────────────
  const calculatorPages = calculators.map((calc) => ({
    url:        `/calculators/${calc.slug}`,
    priority:   '0.9',
    changefreq: 'monthly',
  }));

  // ── Blog pages — await async Supabase call ────────────────
  const blogs     = await getBlogSummaries();
  const blogPages = Array.isArray(blogs)
    ? blogs.map((blog) => ({
        url:        `/blog/${blog.slug}`,
        priority:   '0.7',
        changefreq: 'monthly',
        lastmod:    (blog.updated_at || blog.created_at || today).slice(0, 10),
      }))
    : [];

  // ── Combine all pages ─────────────────────────────────────
  const allPages = [...staticPages, ...categoryPages, ...calculatorPages, ...blogPages];

  // ── Generate XML ──────────────────────────────────────────
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
    .map(
      (page) => `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${page.lastmod || today}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
    )
    .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml' },
  });
}