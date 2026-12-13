export const metadata = {
  title: 'Terms of Use & Disclaimer',
  description: 'Terms of use and calculation disclaimer for Sand Calculator free online sand estimation tools.',
  alternates: { canonical: '/terms' },
};

const sections = [
  ['Estimates, not guarantees', 'Sand Calculator provides planning estimates based on the dimensions, densities, ratios, and allowances you enter. Actual quantities vary with moisture, compaction, grain size, waste, subgrade condition, product specifications, and installation method. Confirm critical quantities with your supplier, manufacturer instructions, or a qualified professional before ordering or building.'],
  ['Using the calculators', 'You may use the calculators and guides for personal and commercial project planning. You are responsible for checking measurements, units, local codes, safety requirements, and product suitability for your project.'],
  ['Content accuracy', 'We work to keep formulas, densities, and guides accurate and current, and we welcome corrections through our contact page. Content may change without notice as methods and products are reviewed.'],
  ['Third-party links and ads', 'The site may link to third-party websites or display advertising. We do not control third-party content, prices, availability, or privacy practices.'],
  ['Limitation of liability', 'To the extent permitted by law, Sand Calculator is not liable for material shortages, excess orders, project delays, or other losses resulting from reliance on an estimate without independent verification.'],
];

export default function TermsPage() {
  return (
    <div className="pt-20 pb-16">
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 border-b border-gray-800/50 py-16">
        <div className="section-wrapper text-center">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">Terms of Use <span className="text-gradient">&amp; Disclaimer</span></h1>
          <p className="text-gray-500">Last updated: December 13, 2026</p>
        </div>
      </div>
      <div className="section-wrapper mt-12 max-w-3xl flex flex-col gap-6">
        {sections.map(([title, body]) => (
          <section key={title} className="card-glass p-7">
            <h2 className="text-xl font-bold text-white mb-3">{title}</h2>
            <p className="text-gray-400 leading-relaxed">{body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
