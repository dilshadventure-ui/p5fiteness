import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ServiceFaq } from '../data/services';

interface ServiceFaqSectionProps {
  title: string;
  subtitle: string;
  faqs: ServiceFaq[];
}

export function ServiceFaqSection({ title, subtitle, faqs }: ServiceFaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-labelledby="service-faq-heading" className="py-16 sm:py-20 border-t border-white/10 bg-[#121216]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-10">
          <p className="text-xs font-medium tracking-wider uppercase text-[#C69214]">
            Frequently Asked Questions
          </p>
          <h2
            id="service-faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold text-white uppercase tracking-tight"
          >
            {title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300">{subtitle}</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="bg-[#1A1A1F] border border-white/10 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                >
                  <span className="font-display text-lg sm:text-xl font-semibold text-white tracking-wide">
                    {idx + 1}. {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#C69214] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <div className={isOpen ? 'px-6 pb-5 pt-1' : 'px-6 pb-5 pt-1 hidden'}>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
