import { Layers, CalendarCheck, Lightbulb, SlidersHorizontal, BarChart2 } from 'lucide-react';
import { WHY_IVHORA, type WhyItem } from '../data/ivhoraData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function renderIcon(type: WhyItem['icon']) {
  const cls = 'w-4 h-4 text-[#800A19]';
  switch (type) {
    case 'layers':
      return <Layers className={cls} />;
    case 'calendar':
      return <CalendarCheck className={cls} />;
    case 'lightbulb':
      return <Lightbulb className={cls} />;
    case 'sliders':
      return <SlidersHorizontal className={cls} />;
    case 'chart':
      return <BarChart2 className={cls} />;
  }
}

export function WhyIvhoraSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="why-ivhora" className="bg-white py-20 md:py-28 border-t border-[#E2D9D0]">
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-6 md:px-10 reveal-stagger ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 md:mb-14">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E5D5F] mb-3">
              WHY IVHORA
            </p>
            <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.035em] text-[#2B1116]">
              Why companies choose IVHORA
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <p className="text-[15px] md:text-[16px] leading-[1.68] text-[#6E5D5F]">
              We unify strategy, design, engineering, content, and AI under one roof, eliminating
              the friction of managing multiple vendors. From idea to launch, we keep the process
              practical with transparent timelines and measurable results, so you can scale fast
              without operational bottlenecks or expensive technical debt.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14 md:mb-16">
          {WHY_IVHORA.map((item, idx) => (
            <div
              key={item.id}
              className="bg-[#F8F4EE] hover:bg-white border border-[#E2D9D0] hover:border-[#8C837A] rounded-[16px] p-6 md:p-7 flex flex-col justify-between transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-9 h-9 rounded-[10px] bg-[#F1E2E2] flex items-center justify-center">
                    {renderIcon(item.icon)}
                  </div>
                  <span className="font-display font-bold text-[12px] text-[#918A82] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display font-bold text-[19px] leading-[1.3] tracking-[-0.015em] text-[#2B1116] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.62] text-[#6E5D5F]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div
          className="relative overflow-hidden bg-[#2B1116] text-[#FFF5E6] rounded-[18px] px-7 py-10 sm:px-10 sm:py-12 md:px-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-12"
          style={{
            backgroundImage:
              'radial-gradient(circle at 88% 20%, rgba(128, 10, 25, 0.45), transparent 55%)',
          }}
        >
          <div className="font-display font-bold text-[54px] sm:text-[68px] leading-none tracking-[-0.04em] text-[#FFF5E6] shrink-0 md:pr-10 md:border-r md:border-[#FFF5E6]/15">
            80%
          </div>
          <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#FFF5E6]/88 max-w-[680px]">
            of startups fail because they build without a clear, actionable insight. Be the 20% that
            wins by partnering with a dedicated team of experts who handle the strategy, clarity,
            and execution for you.
          </p>
        </div>
      </div>
    </section>
  );
}
