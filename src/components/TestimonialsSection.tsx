import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/ivhoraData';

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);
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
    <section id="work" className="bg-white py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-[540px]">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E5D5F] mb-3">
              CLIENT STORIES
            </p>
            <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.1] tracking-[-0.03em] text-[#2B1116] mb-3">
              What our clients say
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#6E5D5F]">
              Founders and teams we have built brands, websites and software with, in their own
              words.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              aria-label="Previous testimonials"
              onClick={handlePrev}
              className="ivhora-focus w-9 h-9 rounded-full bg-[#F8F4EE] border border-[#E2D9D0] hover:border-[#8C837A] flex items-center justify-center text-[#2B1116] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonials"
              onClick={handleNext}
              className="ivhora-focus w-9 h-9 rounded-full bg-[#F8F4EE] border border-[#E2D9D0] hover:border-[#8C837A] flex items-center justify-center text-[#2B1116] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-[#F8F4EE] border border-[#E2D9D0]/80 rounded-[16px] p-6 md:p-7 flex flex-col justify-between min-h-[250px]"
            >
              <div>
                <div className="flex items-center gap-1 mb-4" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-3.5 h-3.5 fill-[#800A19] text-[#800A19]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="text-[14px] md:text-[15px] leading-[1.65] text-[#2B1116]">
                  {item.quote}
                </blockquote>
              </div>

              <div className="mt-7 pt-4 border-t border-[#E2D9D0]/70 flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className="w-9 h-9 rounded-full bg-[#F1E2E2] text-[#800A19] font-display font-bold text-[12px] flex items-center justify-center shrink-0"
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
