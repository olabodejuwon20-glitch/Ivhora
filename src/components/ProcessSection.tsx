import { PROCESS_STEPS } from '../data/ivhoraData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ProcessSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="process" className="bg-[#F8F4EE] py-20 md:py-28 border-t border-[#E2D9D0]">
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-6 md:px-10 reveal-stagger ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-[540px] mb-12 md:mb-14">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E5D5F] mb-3">
            OUR PROCESS
          </p>
          <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.035em] text-[#2B1116] mb-3">
            Six clear steps from idea to launch
          </h2>
          <p className="text-[15px] leading-[1.62] text-[#6E5D5F]">
            Working with a digital agency should feel clear from day one. Here is the process we use
            with most clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#E2D9D0] hover:border-[#8C837A] rounded-[16px] p-6 md:p-7 flex flex-col justify-between min-h-[200px] transition-colors duration-200"
            >
              <div className="flex items-center justify-between gap-2 mb-7">
                <span className="font-display font-bold text-[14px] text-[#800A19] tabular-nums">
                  {step.number}
                </span>
                {step.badge && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F4E4E5] text-[#800A19] text-[10px] font-bold tracking-[0.06em] uppercase">
                    {step.badge}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display font-bold text-[19px] leading-[1.28] tracking-[-0.015em] text-[#2B1116] mb-2">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.62] text-[#6E5D5F]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
