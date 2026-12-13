import GeneralSandCalculator from '@/components/GeneralSandCalculator';
import { CheckCircle } from 'lucide-react';

const trustBadges = ['Cubic yards, tons & bags', 'Waste allowance included', 'No sign-up', 'Free to use'];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-14 md:pt-36 md:pb-20">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl" />
      <div className="relative z-10 section-wrapper">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex rounded-full border border-primary-500/20 bg-primary-600/10 px-4 py-2 text-sm font-medium text-primary-400">
            Free online sand estimator
          </p>
          <h1 className="mb-5 text-4xl font-black leading-tight sm:text-5xl md:text-6xl">
            Sand <span className="text-gradient">Calculator</span>
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-gray-400 md:text-xl">
            Work out how much sand to order in cubic yards, US tons, and 50 lb bags — for landscaping, pavers, sandboxes, pools, and construction.
          </p>
          <div className="mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {trustBadges.map((badge) => (
              <span key={badge} className="flex items-center gap-2 text-sm text-gray-400">
                <CheckCircle className="h-4 w-4 flex-shrink-0 text-primary-500" /> {badge}
              </span>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-4xl">
          <GeneralSandCalculator />
        </div>
      </div>
    </section>
  );
}
