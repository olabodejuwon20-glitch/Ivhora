import { useScrollReveal } from '../hooks/useScrollReveal';

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="bg-white py-20 md:py-28 border-t border-[#E2D9D0]">
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-6 md:px-10 reveal-stagger ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 md:mb-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E5D5F]">
              ABOUT US
            </p>
            <p className="text-[13px] text-[#918A82] max-w-[240px] leading-[1.5]">
              Lagos studio · Working with founders & teams across time zones.
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display font-bold text-[34px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.035em] text-[#2B1116] mb-6 max-w-[740px]">
              Good work starts with a shared point of view.
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.7] text-[#6E5D5F] max-w-[780px]">
              IVHORA is a full-service digital agency, helping founders and scaling enterprises
              transform visionary ideas and manual workflows into powerful brands, high-converting
              websites, and robust software solutions. By unifying strategy, design, engineering,
              content, and AI under one roof, we eliminate the friction of managing multiple
              vendors so you get absolute accountability and predictable execution. From idea to
              launch, we keep the process practical with transparent timelines and measurable results
              so you can scale fast without operational bottlenecks or expensive technical debt.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <div className="md:col-span-8 group overflow-hidden rounded-[16px] border border-[#E2D9D0] bg-[#E9E4DD]">
            <img
              src="/images/about-studio-main.jpg"
              alt="Designer working closely at workstation inside the studio"
              className="w-full h-[250px] sm:h-[330px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
          <div className="md:col-span-4 group overflow-hidden rounded-[16px] border border-[#E2D9D0] bg-[#E9E4DD]">
            <img
              src="/images/about-studio-team.jpg"
              alt="Two IVHORA team leads reviewing product architecture"
              className="w-full h-[250px] sm:h-[330px] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
