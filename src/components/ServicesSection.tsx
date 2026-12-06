import { SERVICES } from '../data/ivhoraData';

interface ServicesSectionProps {
  onSelectService?: (serviceId: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#F8F4EE] py-20 md:py-24 border-t border-[#E2D9D0]/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sticky Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 max-w-[340px]">
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E5D5F] mb-3">
                WHAT WE DO
              </p>
              <h2 className="font-display font-bold text-[34px] md:text-[40px] leading-[1.1] tracking-[-0.03em] text-[#2B1116] mb-4">
                From the first idea to the last detail
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#6E5D5F]">
                Seven capabilities, one team. No hand-offs between vendors, no gaps between strategy
                and delivery.
              </p>
            </div>
          </div>

          {/* Right 7 Capabilities List */}
          <div className="lg:col-span-8 divide-y divide-[#E2D9D0] border-b border-[#E2D9D0]">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                onClick={() => onSelectService?.(service.id)}
                className="py-6 md:py-7 first:pt-0 flex items-baseline gap-6 md:gap-8 group cursor-pointer"
              >
                <span className="text-[12px] font-medium text-[#918A82] shrink-0 w-6 tabular-nums">
                  {service.number}
                </span>
                <div>
                  <h3 className="font-display font-bold text-[20px] md:text-[22px] leading-[1.25] tracking-[-0.02em] text-[#2B1116] group-hover:text-[#800A19] transition-colors mb-1.5">
                    {service.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#6E5D5F] max-w-[640px]">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
