import Link from 'next/link';
import { ArrowRight, BrickWall, Layers, Mountain, Shovel, Sprout } from 'lucide-react';
import { categories, calculatorsByCategory } from '@/data/calculators';

const iconMap = { Layers, Mountain, Shovel, BrickWall, Sprout };

export default function CategoryGrid({ title, subtitle }) {
  return (
    <section id="categories" className="py-16 md:py-24">
      <div className="section-wrapper">
        {title && (
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-primary-600/10 border border-primary-500/20 rounded-full px-4 py-2 mb-4">
              <span className="text-primary-400 text-sm font-medium">Browse by Category</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4">{title}</h2>
            {subtitle && (
              <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = iconMap[category.icon] || Layers;
            const count = calculatorsByCategory(category.slug).length;
            return (
              <Link key={category.slug} href={`/categories/${category.slug}`} className="group block">
                <div className="card-glass p-6 h-full flex flex-col gap-4 hover:border-primary-500/40 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex flex-col gap-2 flex-grow">
                    <h3 className="text-white font-bold text-lg leading-tight group-hover:text-primary-400 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed flex-grow">{category.intro}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-700/50">
                    <span className="text-gray-500 text-sm">{count} free calculators</span>
                    <span className="flex items-center gap-1 text-primary-400 text-sm font-medium">
                      Browse <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
