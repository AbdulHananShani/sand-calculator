// ============================================================
// FILE: src/app/calculators/[slug]/page.js
// PURPOSE: Dynamic calculator page - updated for Next.js 16
//          params must be awaited. Includes JSON-LD schema.
// PLACEMENT: src/app/calculators/[slug]/page.js (REPLACE)
// ============================================================

import { calculators, categoryBySlug } from '@/data/calculators';
import { notFound } from 'next/navigation';
import CalculatorEngine from '@/components/CalculatorEngine';

// Base URL
const BASE_URL = 'https://www.sandcalculator.online';

// Generate static paths for all 10 calculators
export async function generateStaticParams() {
  return calculators.map((calc) => ({
    slug: calc.slug,
  }));
}

// SEO metadata per calculator page
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const calculator = calculators.find((c) => c.slug === slug);
  if (!calculator) return {};

  const url = `${BASE_URL}/calculators/${calculator.slug}`;

  return {
    title: { absolute: `${calculator.name} — Free Online Tool` },
    description: calculator.description.replace(/\s+/g, ' ').trim().slice(0, 160),
    alternates: { canonical: url },
    openGraph: {
      title: `${calculator.name} — Free Online Tool`,
      description: calculator.intro,
      url,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${calculator.name} — Free Online Tool`,
      description: calculator.intro,
    },
  };
}

// Calculator Page Component
export default async function CalculatorPage({ params }) {

  const { slug } = await params;
  const calculator = calculators.find((c) => c.slug === slug);
  if (!calculator) notFound();

  // Calculator JSON-LD Schema
  const calculatorSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: calculator.name,
    description: calculator.intro,
    url: `${BASE_URL}/calculators/${calculator.slug}`,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    isAccessibleForFree: true,
    inLanguage: 'en-US',
  };

  const category = categoryBySlug[calculator.category];
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Calculators', item: `${BASE_URL}/calculators` },
      ...(category ? [{ '@type': 'ListItem', position: 3, name: category.name, item: `${BASE_URL}/categories/${category.slug}` }] : []),
      { '@type': 'ListItem', position: category ? 4 : 3, name: calculator.name, item: `${BASE_URL}/calculators/${calculator.slug}` },
    ],
  };

  const related = [
    ...calculators.filter((c) => c.slug !== calculator.slug && c.category === calculator.category),
    ...calculators.filter((c) => c.slug !== calculator.slug && c.category !== calculator.category),
  ].slice(0, 3);
  const guide = calculator.guide;
  const faqSchema = guide?.faqs?.length ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  } : null;

  return (
    <div className="pt-20 pb-16">

      {/* Calculator JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(calculatorSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      {/* Page Header */}
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 border-b border-gray-800/50 py-12">
        <div className="section-wrapper">

          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
            <a href="/" className="hover:text-primary-400 transition-colors">Home</a>
            <span>/</span>
            <a href="/calculators" className="hover:text-primary-400 transition-colors">Calculators</a>
            <span>/</span>
            {category && (
              <>
                <a href={`/categories/${category.slug}`} className="hover:text-primary-400 transition-colors">{category.name}</a>
                <span>/</span>
              </>
            )}
            <span className="text-gray-300">{calculator.name}</span>
          </div>

          {/* Page title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3">
            {calculator.name}
          </h1>

          {/* Intro */}
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            {calculator.intro}
          </p>

        </div>
      </div>

      {/* Main Content */}
      <div className="section-wrapper mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left Column: Calculator Engine */}
          <div className="lg:col-span-2">
            <CalculatorEngine calculator={calculator} />
          </div>

          {/* Right Column: Info Sidebar */}
          <div className="lg:col-span-1">
            <div className="card-glass p-6 sticky top-24">

              {/* Sidebar title */}
              <h3 className="text-white font-bold text-lg mb-4 pb-3 border-b border-gray-700/50">
                How to Use
              </h3>

              {/* Steps */}
              <ol className="flex flex-col gap-3">
                {calculator.inputs.map((input, i) => (
                  <li key={input.id} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary-600/20 border border-primary-500/30 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-gray-300 text-sm font-medium">
                        Enter {input.label}
                      </p>
                      <p className="text-gray-500 text-xs mt-0.5">
                        Unit: {input.unit}
                      </p>
                    </div>
                  </li>
                ))}

                {/* Final step */}
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-600/20 border border-primary-500/30 text-primary-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {calculator.inputs.length + 1}
                  </span>
                  <div>
                    <p className="text-gray-300 text-sm font-medium">
                      Click Calculate
                    </p>
                    <p className="text-gray-500 text-xs mt-0.5">
                      View detailed results instantly
                    </p>
                  </div>
                </li>
              </ol>

              {/* Disclaimer */}
              <div className="mt-6 pt-4 border-t border-gray-700/50">
                <p className="text-gray-500 text-xs leading-relaxed">
                  Results are estimates based on standard engineering formulas.
                  Always verify with a professional for large or critical projects.
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Related calculators */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-4">Related calculators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {related.map((item) => (
              <a key={item.slug} href={`/calculators/${item.slug}`} className="card-glass p-5 hover:border-primary-500/40 transition-colors">
                <span className="block text-white font-semibold mb-1">{item.name}</span>
                <span className="block text-gray-500 text-sm leading-relaxed">{item.intro}</span>
              </a>
            ))}
          </div>
        </div>

        {/* SEO Description Section */}
        <div className="mt-12 card-glass p-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            About the {calculator.name}
          </h2>
          <p className="text-gray-400 leading-relaxed whitespace-pre-line">
            {calculator.description}
          </p>
        </div>

        {guide && (
          <div className="mt-12 card-glass p-8">
            <h2 className="text-2xl font-bold text-white mb-4">{guide.heading}</h2>
            <h3 className="text-lg font-semibold text-white mb-2">Formula</h3>
            <p className="text-gray-400 leading-relaxed mb-6">{guide.formula}</p>
            <h3 className="text-lg font-semibold text-white mb-2">Worked example</h3>
            <p className="text-gray-400 leading-relaxed mb-6">{guide.example}</p>
            <h3 className="text-lg font-semibold text-white mb-3">{guide.tableTitle}</h3>
            <div className="overflow-x-auto mb-3">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    {guide.tableHead.map((head) => (
                      <th key={head} className="text-left text-gray-300 font-semibold py-2 pr-4 border-b border-gray-700/50">{head}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {guide.tableRows.map((row) => (
                    <tr key={row.join('-')}>
                      {row.map((cell, i) => (
                        <td key={i} className="text-gray-400 py-2 pr-4 border-b border-gray-700/30">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8">{guide.tableNote}</p>
            <h3 className="text-lg font-semibold text-white mb-3">Frequently asked questions</h3>
            <div className="flex flex-col gap-5">
              {guide.faqs.map((faq) => (
                <div key={faq.question}>
                  <h4 className="text-gray-200 font-medium mb-1">{faq.question}</h4>
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}