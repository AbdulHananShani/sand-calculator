import Link from 'next/link';
import { notFound } from 'next/navigation';
import CalculatorCard from '@/components/CalculatorCard';
import { categories, categoryBySlug, calculatorsByCategory } from '@/data/calculators';

const BASE_URL = 'https://www.sandcalculator.online';

export async function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = categoryBySlug[slug];
  if (!category) return {};
  const count = calculatorsByCategory(slug).length;
  const url = `${BASE_URL}/categories/${category.slug}`;
  return {
    title: { absolute: `${category.name} — ${count} Free Online Tools` },
    description: category.intro,
    alternates: { canonical: url },
    openGraph: {
      title: `${category.name} — Free Online Tools`,
      description: category.intro,
      url,
      type: 'website',
    },
    twitter: {
      card: 'summary',
      title: `${category.name} — Free Online Tools`,
      description: category.intro,
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = categoryBySlug[slug];
  if (!category) notFound();

  const tools = calculatorsByCategory(slug);
  const otherCategories = categories.filter((item) => item.slug !== slug);

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: category.name,
    description: category.intro,
    url: `${BASE_URL}/categories/${category.slug}`,
    numberOfItems: tools.length,
    itemListElement: tools.map((tool, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tool.name,
      url: `${BASE_URL}/calculators/${tool.slug}`,
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: 'Calculators', item: `${BASE_URL}/calculators` },
      { '@type': 'ListItem', position: 3, name: category.name, item: `${BASE_URL}/categories/${category.slug}` },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: category.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  return (
    <div className="pt-20 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="bg-gradient-to-b from-dark-900 to-dark-950 border-b border-gray-800/50 py-12">
        <div className="section-wrapper">
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-4">
            <Link href="/" className="hover:text-primary-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/calculators" className="hover:text-primary-400 transition-colors">Calculators</Link>
            <span>/</span>
            <span className="text-gray-300">{category.name}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3">{category.name}</h1>
          <p className="text-gray-400 text-lg max-w-3xl leading-relaxed">{category.intro}</p>
          <p className="text-primary-400 text-sm font-medium mt-4">{tools.length} free calculators — no sign-up needed</p>
        </div>
      </div>

      <div className="section-wrapper mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tools.map((tool, index) => (
            <CalculatorCard key={tool.slug} calculator={tool} index={index} />
          ))}
        </div>

        <div className="mt-12 card-glass p-8">
          <h2 className="text-2xl font-bold text-white mb-4">About these {category.shortName.toLowerCase()} calculators</h2>
          <p className="text-gray-400 leading-relaxed mb-8">{category.description}</p>
          <h3 className="text-lg font-semibold text-white mb-3">{category.guideHeading}</h3>
          <ul className="flex flex-col gap-3 mb-8">
            {category.guide.map((point) => (
              <li key={point} className="text-gray-400 leading-relaxed flex gap-3">
                <span className="text-primary-400 font-bold">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <h3 className="text-lg font-semibold text-white mb-3">Frequently asked questions</h3>
          <div className="flex flex-col gap-5">
            {category.faqs.map((faq) => (
              <div key={faq.question}>
                <h4 className="text-gray-200 font-medium mb-1">{faq.question}</h4>
                <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-4">Browse other categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherCategories.map((item) => (
              <Link key={item.slug} href={`/categories/${item.slug}`} className="card-glass p-5 hover:border-primary-500/40 transition-colors">
                <span className="block text-white font-semibold mb-1">{item.name}</span>
                <span className="block text-gray-500 text-sm leading-relaxed">{item.intro}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
