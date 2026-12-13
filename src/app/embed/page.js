import GeneralSandCalculator from '@/components/GeneralSandCalculator';

export const metadata = {
  title: 'Free Embeddable Sand Calculator Widget',
  description:
    'Add our free sand calculator to your landscaping, DIY, or construction website. Copy the embed code to show cubic yards, US tons, and 50 lb bags on your page.',
  alternates: { canonical: '/embed' },
};

const embedCode = `<iframe src="https://www.sandcalculator.online/embed" title="Sand Calculator — cubic yards, tons and bags" width="100%" height="720" style="border:0;max-width:900px" loading="lazy"></iframe>
<p>Calculator by <a href="https://www.sandcalculator.online/">Sand Calculator</a></p>`;

export default function EmbedPage() {
  return (
    <div className="pt-24 pb-16">
      <div className="section-wrapper max-w-4xl">
        <h1 className="text-4xl font-black text-white mb-4 text-center">
          Embed Our <span className="text-gradient">Sand Calculator</span>
        </h1>
        <p className="text-gray-400 text-lg text-center max-w-2xl mx-auto mb-10 leading-relaxed">
          Writing about pavers, sandboxes, lawn leveling, or bulk materials? Add the free calculator to your article so readers can work out cubic yards, US tons, and 50 lb bags without leaving your page.
        </p>
        <GeneralSandCalculator />
        <div className="card-glass p-6 mt-8">
          <h2 className="text-xl font-bold text-white mb-3">Copy this embed code</h2>
          <pre className="whitespace-pre-wrap break-all text-sm text-gray-400 bg-dark-900 border border-gray-700/50 rounded-xl p-4">{embedCode}</pre>
          <p className="text-gray-500 text-sm mt-4">
            Free for editorial and commercial websites. Please keep the attribution link so readers can find the full set of specialist calculators.
          </p>
        </div>
      </div>
    </div>
  );
}
