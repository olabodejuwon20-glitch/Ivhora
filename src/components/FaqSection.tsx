import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/ivhoraData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isVisible } = useScrollReveal();

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="bg-white py-20 md:py-28 border-t border-[#E2D9D0]">
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-6 md:px-10 reveal-stagger ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4 max-w-[330px]">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E5D5F] mb-3">
              QUESTIONS AND ANSWERS
            </p>
            <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.035em] text-[#2B1116] mb-3">
              Before we begin
            </h2>
            <p className="text-[14px] md:text-[15px] leading-[1.62] text-[#6E5D5F]">
              Straight answers to what founders and business owners ask us most.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2D9D0] border-t border-b border-[#E2D9D0]">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="py-5 md:py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                    className="ivhora-focus w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="font-display font-semibold text-[17px] md:text-[18px] leading-[1.4] text-[#2B1116] group-hover:text-[#800A19] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6E5D5F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#800A19]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[14px] md:text-[15px] leading-[1.65] text-[#6E5D5F] pr-8">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
