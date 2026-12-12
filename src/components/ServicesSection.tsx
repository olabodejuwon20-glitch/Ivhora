import { SERVICES } from '../data/ivhoraData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ServicesSectionProps {
  onSelectService?: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="bg-[#F8F4EE] py-20 md:py-28 border-t border-[#E2D9D0]">
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-6 md:px-10 reveal-stagger ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 max-w-[350px]">
              <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E5D5F] mb-3">
                WHAT WE DO
              </p>
              <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.07] tracking-[-0.035em] text-[#2B1116] mb-4">
                From the first idea to the last detail
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#6E5D5F] mb-6">
                Seven capabilities, one team. No hand-offs between vendors, no gaps between strategy
                and delivery.
              </p>
              <p className="text-[12px] font-medium text-[#800A19]">
                Select any capability to pre-fill your project brief →
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#E2D9D0] border-t border-b border-[#E2D9D0]">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService?.(service.id)}
                className="ivhora-focus w-full text-left py-7 md:py-8 px-3 -mx-3 rounded-[10px] hover:bg-white/65 transition-all flex items-baseline justify-between gap-6 group cursor-pointer"
              >
                <div className="flex items-baseline gap-6 md:gap-8">
                  <span className="font-display font-bold text-[13px] text-[#800A19]/75 group-hover:text-[#800A19] shrink-0 w-6 tabular-nums transition-colors">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-[21px] md:text-[23px] leading-[1.2] tracking-[-0.02em] text-[#2B1116] group-hover:text-[#800A19] transition-colors mb-2">
                      {service.title}
                    </h3>
                    <p className="text-[14px] md:text-[15px] leading-[1.65] text-[#6E5D5F] max-w-[600px]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden sm:inline-flex text-[13px] font-medium text-[#6E5D5F] group-hover:text-[#800A19] group-hover:translate-x-1 transition-all shrink-0 pt-1"
                >
                  Scope →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
