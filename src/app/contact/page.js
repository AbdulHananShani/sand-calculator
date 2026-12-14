import Link from 'next/link';
import { Mail, Calculator, BookOpen } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact Sand Calculator with questions, corrections, or suggestions for our free sand estimation tools and guides.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="pt-20 pb-16">
      <div className="bg-gradient-to-b from-dark-900 to-dark-950 border-b border-gray-800/50 py-16">
        <div className="section-wrapper text-center">
          <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Contact <span className="text-gradient">Sand Calculator</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Found an error, want a new calculator, or have a question about a guide? We read every message and use corrections to improve the tools.
          </p>
        </div>
      </div>
      <div className="section-wrapper mt-12 max-w-3xl">
        <div className="card-glass p-8 flex flex-col gap-6">
          <a href="mailto:contact@sandcalculator.online" className="flex items-center gap-4 text-gray-300 hover:text-primary-300 transition-colors">
            <span className="w-11 h-11 rounded-xl bg-primary-600/20 border border-primary-500/30 flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-primary-400" />
            </span>
            <span>
              <span className="block font-semibold text-white">Email us</span>
              contact@sandcalculator.online
            </span>
          </a>
          <p className="text-gray-400 leading-relaxed">
            For a calculation question, include the calculator you used, your measurements, the sand type, and the result you expected. That helps us reproduce the issue quickly. Please do not send passwords or payment details by email.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-700/50">
            <Link href="/calculators" className="btn-primary inline-flex items-center gap-2 text-sm">
              <Calculator className="w-4 h-4" /> Browse calculators
            </Link>
            <Link href="/blog" className="btn-secondary inline-flex items-center gap-2 text-sm">
              <BookOpen className="w-4 h-4" /> Read our guides
            </Link>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
