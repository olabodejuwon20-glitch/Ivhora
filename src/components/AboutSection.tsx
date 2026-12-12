export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 md:py-24 border-t border-[#E2D9D0]/70">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        {/* Top Row: ABOUT US overline left, Heading + Paragraph right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 md:mb-14">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E5D5F]">
              ABOUT US
            </p>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-display font-bold text-[34px] sm:text-[42px] md:text-[48px] leading-[1.08] tracking-[-0.03em] text-[#2B1116] mb-6 max-w-[740px]">
              Good work starts with a shared point of view.
            </h2>
            <p className="text-[15px] md:text-[16px] leading-[1.68] text-[#6E5D5F] max-w-[780px]">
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

        {/* Bottom Asymmetric Two-Image Studio Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <div className="md:col-span-8 h-[250px] sm:h-[320px] rounded-[16px] bg-[#E9E4DD] border border-[#E2D9D0] overflow-hidden">
            <img
              src="/images/about-studio-main.jpg"
              alt="Designer working closely at workstation inside the studio"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="md:col-span-4 h-[250px] sm:h-[320px] rounded-[16px] bg-[#E9E4DD] border border-[#E2D9D0] overflow-hidden">
            <img
              src="/images/about-studio-team.jpg"
              alt="Two IVHORA team leads reviewing product architecture"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
