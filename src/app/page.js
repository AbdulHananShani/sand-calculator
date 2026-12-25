// ============================================================
// FILE: src/app/page.js
// PURPOSE: Home page — updated to await async getAllBlogs()
//          from Supabase instead of sync JSON file read.
// PLACEMENT: src/app/page.js (REPLACE)
// ============================================================

import HeroSection from '@/components/HeroSection';
import CalculatorGrid from '@/components/CalculatorGrid';
import CategoryGrid from '@/components/CategoryGrid';
import Link from 'next/link';
import { getBlogSummaries, formatDate } from '@/lib/blogUtils';
import { calculators } from '@/data/calculators';
import FaqSection from '@/components/FaqSection';
import { ArrowRight, BookOpen } from 'lucide-react';

// ── Force dynamic — reads from Supabase ──────────────────────
export const dynamic = 'force-dynamic';

export const metadata = {
  title: { absolute: 'Sand Calculator — Cubic Yards, Tons & 50 lb Bags' },
  description:
    'Free sand calculator: enter length, width, and depth to get cubic yards, US tons, and 50 lb bags, with waste allowance and optional cost estimate.',
  alternates: { canonical: '/' },
};

const homeFaqs = [
  { question: 'How much sand do I need?', answer: 'Multiply length by width to get square feet, multiply by depth in feet (inches divided by 12) to get cubic feet, then divide by 27 for cubic yards. Add 5–10% for waste and compaction on most jobs.' },
  { question: 'How many 50 lb bags of sand are in a cubic yard?', answer: 'A cubic yard of typical dry sand weighs about 2,700 lb, so it equals roughly 54 bags of 50 lb. Bagged sand is convenient for small jobs, but bulk delivery is usually far cheaper at a cubic yard or more.' },
  { question: 'How much does a cubic yard of sand weigh?', answer: 'About 1.35 US tons (2,700 lb) for typical dry sand at 100 lb per cubic foot. Wet or denser sand can weigh noticeably more, which is why this calculator lets you choose the sand type.' },
  { question: 'Should I order sand by the ton or by the cubic yard?', answer: 'Order by volume (cubic yards) when you can, because wet sand weighs more without covering more area. If your supplier sells by the ton, use the ton estimate here and confirm their pounds-per-yard figure.' },
  { question: 'How deep should bedding sand be under pavers?', answer: 'About 1 inch of screeded bedding sand over a compacted gravel base is standard for most paver patios and walkways. Use the paver calculator below for a project-specific estimate.' },
];

// ── Home Page Component ──────────────────────────────────────
export default async function HomePage() {

  // ── Await getAllBlogs — now async with Supabase ──────────
  const allBlogs    = await getBlogSummaries();
  const latestBlogs = allBlogs.slice(0, 3);

  return (
    <>
      {/* ── Section 1: Hero ──────────────────────────────── */}
      <HeroSection />

      {/* ── Section 2: Categories + popular tools ─────────── */}
      <CategoryGrid
        title="Calculators by Category"
        subtitle="Sand is where we started. The same yards, tons, and bags math now covers aggregate, stone, soil, cement, and lawn materials."
      />
      <CalculatorGrid
        title="Popular Calculators"
        subtitle="Start with the tools people use most, or browse a category above for the full list."
        items={calculators.filter((calc) => [
          'aggregate-calculator',
          'pool-filter-sand-calculator',
          'topsoil-calculator',
          'cement-calculator',
          'lawn-seed-calculator',
          'polymeric-sand-calculator',
          'leveling-sand-calculator',
          'sand-calculator-for-sandbox',
        ].includes(calc.slug))}
        compact
      />

      {/* ── Section 3: Blog Preview ──────────────────────── */}
      {latestBlogs.length > 0 && (
        <section className="py-16 md:py-24 bg-dark-900/50">
          <div className="section-wrapper">

            {/* Blog Section Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12">
              <div>
                <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-4">
                  <BookOpen className="w-4 h-4 text-accent-400" />
                  <span className="text-accent-400 text-sm font-medium">
                    Latest Articles
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-white">
                  From Our Blog
                </h2>
              </div>
              <Link
                href="/blog"
                className="flex items-center gap-2 text-primary-400 hover:text-primary-300 font-medium transition-colors duration-200 flex-shrink-0"
              >
                View All Posts
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Blog Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestBlogs.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/blog/${blog.slug}`}
                  className="group block"
                >
                  <div className="card-glass p-6 h-full flex flex-col gap-4 hover:border-accent-500/40 hover:-translate-y-1 transition-all duration-300">

                    {blog.image?.src && (
                      <img src={blog.image.src} alt={blog.image.alt || blog.title} className="w-full rounded-xl border border-gray-700/50" loading="lazy" />
                    )}
                    {/* Category badge */}
                    <span className="inline-block bg-accent-500/10 text-accent-400 text-xs font-medium px-3 py-1 rounded-full border border-accent-500/20 w-fit">
                      {blog.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-accent-400 transition-colors duration-200">
                      {blog.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-gray-400 text-sm leading-relaxed flex-grow line-clamp-3">
                      {blog.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-700/50 text-xs text-gray-500">
                      <span>{blog.author}</span>
                      <div className="flex items-center gap-2">
                        <span>{blog.read_time}</span>
                        <span>•</span>
                        <span>{formatDate(blog.created_at)}</span>
                      </div>
                    </div>

                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* ── Formula, worked example, FAQ ─────────────────── */}
      <section className="py-16 md:py-20">
        <div className="section-wrapper max-w-4xl">
          <h2 className="text-3xl font-black text-white mb-4">How the sand calculator works</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Volume in cubic feet = length (ft) × width (ft) × depth (in) ÷ 12. Cubic yards = cubic feet ÷ 27.
            Weight = cubic feet × sand density (about 100 lb/ft³ for typical dry sand), and US tons = pounds ÷ 2,000.
            We then add your waste allowance so a little compaction or uneven ground does not leave you short.
          </p>
          <div className="card-glass p-6 mb-4">
            <h3 className="text-white font-bold mb-2">Worked example</h3>
            <p className="text-gray-400 leading-relaxed">
              A 10 ft × 10 ft area covered 2 inches deep needs 100 × (2 ÷ 12) = 16.7 cubic feet, which is 0.62 cubic yards.
              With a 10% waste allowance that becomes about 0.68 cubic yards, roughly 0.92 US tons, or 37 bags of 50 lb.
              Try it in the calculator above — those are the starting values.
            </p>
          </div>
          <FaqSection faqs={homeFaqs} postTitle="Sand Calculator" />
        </div>
      </section>

      {/* ── Section 4: Stats Banner ──────────────────────── */}
      <section className="py-16 border-t border-gray-800/50">
        <div className="section-wrapper">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col gap-2">
              <span className="text-4xl font-black text-gradient">{calculators.length}</span>
              <span className="text-gray-400 text-sm">Material Calculators</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl font-black text-gradient">Free</span>
              <span className="text-gray-400 text-sm">No sign-up needed</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl font-black text-gradient">US</span>
              <span className="text-gray-400 text-sm">Yards, tons &amp; bags</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-4xl font-black text-gradient">Fast</span>
              <span className="text-gray-400 text-sm">Instant Results</span>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}