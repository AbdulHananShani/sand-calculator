import Link from 'next/link';
import CalculatorCard from '@/components/CalculatorCard';
import CategoryGrid from '@/components/CategoryGrid';
import { calculators, categories, calculatorsByCategory } from '@/data/calculators';

export const metadata = {
  title: 'All Material Calculators by Category',
  alternates: { canonical: '/calculators' },
  description:
    `Browse all ${calculators.length} free calculators by category: sand, aggregate and stone, soil and landscaping, cement and masonry, and lawn seed, sod, and fertilizer.`,
};

export default function CalculatorsPage() {
  return (
    <div className="pt-20">
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 border-b border-gray-800/50 py-16">
        <div className="section-wrapper text-center">
          <div className="inline-flex items-center gap-2 bg-primary-600/10 border border-primary-500/20 rounded-full px-4 py-2 mb-4">
            <span className="text-primary-400 text-sm font-medium">All Tools</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Material <span className="text-gradient">Calculators</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            {calculators.length} free calculators for sand, aggregate, stone, soil, cement,
            and lawn projects — in cubic yards, US tons, bags, and label rates.
            Pick a category, or browse every tool below.
          </p>
        </div>
      </div>

      <CategoryGrid
        title="Calculator Categories"
        subtitle="Each category has its own page with every tool, buying guidance, and answers to common quantity questions."
      />

      {categories.map((category) => {
        const tools = calculatorsByCategory(category.slug);
        return (
          <section key={category.slug} className="py-10 md:py-14 border-t border-gray-800/50">
            <div className="section-wrapper">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
                <div>
                  <h2 className="text-3xl font-black text-white mb-2">{category.name}</h2>
                  <p className="text-gray-400 max-w-2xl leading-relaxed">{category.intro}</p>
                </div>
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-primary-400 hover:text-primary-300 font-medium whitespace-nowrap"
                >
                  View category →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {tools.map((tool, index) => (
                  <CalculatorCard key={tool.slug} calculator={tool} index={index} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
