import { Layers, CalendarCheck, Lightbulb, SlidersHorizontal, BarChart2 } from 'lucide-react';
import { WHY_IVHORA, type WhyItem } from '../data/ivhoraData';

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
  return (
    <section id="why-ivhora" className="bg-white py-20 md:py-24 border-t border-[#E2D9D0]/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Top Row: Heading Left, Narrative Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12 md:mb-14">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E5D5F] mb-3">
              WHY IVHORA
            </p>
            <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.1] tracking-[-0.03em] text-[#2B1116]">
              Why companies choose IVHORA
            </h2>
          </div>

          <div className="lg:col-span-7 lg:pt-6">
            <p className="text-[15px] md:text-[16px] leading-[1.65] text-[#6E5D5F]">
              We unify strategy, design, engineering, content, and AI under one roof, eliminating
              the friction of managing multiple vendors. From idea to launch, we keep the process
              practical with transparent timelines and measurable results, so you can scale fast
              without operational bottlenecks or expensive technical debt.
            </p>
          </div>
        </div>

        {/* 3 + 2 Cards Grid on #F8F4EE Warm Cream Surface */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14 md:mb-16">
          {WHY_IVHORA.map((item) => (
            <div
              key={item.id}
              className="bg-[#F8F4EE] border border-[#E2D9D0]/80 rounded-[16px] p-6 md:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="w-9 h-9 rounded-[10px] bg-[#F1E2E2] flex items-center justify-center mb-5">
                  {renderIcon(item.icon)}
                </div>
                <h3 className="font-display font-bold text-[18px] leading-[1.3] tracking-[-0.015em] text-[#2B1116] mb-2">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#6E5D5F]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Dark Oxblood 80% Stat Callout Banner */}
        <div className="bg-[#2B1116] text-[#FFF5E6] rounded-[18px] px-7 py-9 sm:px-10 sm:py-11 md:px-12 flex flex-col md:flex-row md:items-center gap-6 md:gap-12">
          <div className="font-display font-bold text-[52px] sm:text-[64px] leading-none tracking-[-0.04em] text-[#FFF5E6] shrink-0">
            80%
          </div>
          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#FFF5E6]/85 max-w-[680px]">
            of startups fail because they build without a clear, actionable insight. Be the 20% that
            wins by partnering with a dedicated team of experts who handle the strategy, clarity,
            and execution for you.
          </p>
        </div>
      </div>
    </section>
  );
}
