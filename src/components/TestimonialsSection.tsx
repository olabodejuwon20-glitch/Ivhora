import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/ivhoraData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
  const { ref, isVisible } = useScrollReveal();
  const visibleCount = 3;

  const visibleItems = Array.from({ length: visibleCount }, (_, offset) => {
    const idx = (startIndex + offset) % TESTIMONIALS.length;
    return TESTIMONIALS[idx];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="work" className="bg-white py-20 md:py-28 border-t border-[#E2D9D0]">
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-6 md:px-10 reveal-stagger ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-[540px]">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E5D5F] mb-3">
              CLIENT STORIES
            </p>
            <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.035em] text-[#2B1116] mb-3">
              What our clients say
            </h2>
            <p className="text-[15px] leading-[1.62] text-[#6E5D5F]">
              Founders and teams we have built brands, websites and software with, in their own
              words.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-[12px] font-medium text-[#918A82] tabular-nums mr-1">
              0{startIndex + 1} / 0{TESTIMONIALS.length}
            </span>
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={handlePrev}
              className="ivhora-focus w-10 h-10 rounded-full bg-[#F8F4EE] border border-[#E2D9D0] hover:border-[#2B1116] flex items-center justify-center text-[#2B1116] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={handleNext}
              className="ivhora-focus w-10 h-10 rounded-full bg-[#F8F4EE] border border-[#E2D9D0] hover:border-[#2B1116] flex items-center justify-center text-[#2B1116] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-[#F8F4EE] border border-[#E2D9D0] hover:border-[#8C837A] rounded-[16px] p-6 md:p-7 flex flex-col justify-between min-h-[265px] transition-colors duration-200"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-display font-bold text-[32px] leading-none text-[#800A19]/40 mb-3"
                >
                  “
                </span>
                <blockquote className="text-[15px] leading-[1.65] text-[#2B1116]">
                  {item.quote.replace(/^“|”$/g, '')}
                </blockquote>
              </div>

              <div className="mt-7 pt-4 border-t border-[#E2D9D0] flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#2B1116] text-[#FFF5E6] font-display font-bold text-[12px] flex items-center justify-center shrink-0"
                >
                  {item.initials}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#2B1116] leading-tight">
                    {item.author}
                  </p>
                  <p className="text-[12px] text-[#6E5D5F] leading-snug mt-0.5">{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
