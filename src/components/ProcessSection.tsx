import { PROCESS_STEPS } from '../data/ivhoraData';

export function ProcessSection() {
  return (
    <section id="process" className="bg-[#F8F4EE] py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="max-w-[540px] mb-12">
          <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E5D5F] mb-3">
            OUR PROCESS
          </p>
          <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.1] tracking-[-0.03em] text-[#2B1116] mb-3">
            Six clear steps from idea to launch
          </h2>
          <p className="text-[15px] leading-[1.6] text-[#6E5D5F]">
            Working with a digital agency should feel clear from day one. Here is the process we use
            with most clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-white border border-[#E2D9D0]/90 rounded-[16px] p-6 md:p-7 flex flex-col justify-between min-h-[190px]"
            >
              <div className="flex items-center justify-between gap-2 mb-6">
                <span className="text-[12px] font-medium text-[#918A82] tabular-nums">
                  {step.number}
                </span>
                {step.badge && (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F4E4E5] text-[#800A19] text-[10px] font-bold tracking-[0.06em] uppercase">
                    {step.badge}
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display font-bold text-[18px] leading-[1.3] tracking-[-0.015em] text-[#2B1116] mb-2">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-[1.6] text-[#6E5D5F]">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
