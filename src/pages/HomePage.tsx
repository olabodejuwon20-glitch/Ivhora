import { useState } from 'react';
import { MessageCircle, Play } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { ServicesSection } from '../components/ServicesSection';
import { AboutSection } from '../components/AboutSection';
import { WhyIvhoraSection } from '../components/WhyIvhoraSection';
import { ProcessSection } from '../components/ProcessSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { FaqSection } from '../components/FaqSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { StudioReelModal } from '../components/StudioReelModal';

export function HomePage() {
  const [reelOpen, setReelOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F4EE] text-[#2B1116]">
      <Navbar />

      <main className="flex-1">
        {/* 1. EDITORIAL HERO SECTION */}
        <section className="bg-[#F8F4EE] pt-14 md:pt-24 pb-20 md:pb-28">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#6E5D5F] mb-4">
                  INDEPENDENT BRANDING & DIGITAL DESIGN AGENCY
                </p>
                <h1 className="font-display font-bold text-[40px] sm:text-[52px] md:text-[58px] leading-[1.04] tracking-[-0.04em] text-[#2B1116] mb-5">
                  Working with a digital agency should feel clear from day one.
                </h1>
                <p className="text-[16px] leading-[1.65] text-[#6E5D5F] max-w-[500px] mb-8">
                  IVHORA is a full-service digital agency helping founders and scaling enterprises
                  transform visionary ideas and manual workflows into powerful brands,
                  high-converting websites, and robust software solutions.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 mb-7">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="ivhora-focus inline-flex items-center gap-2 h-[48px] px-6 rounded-full bg-[#800A19] hover:bg-[#660013] active:bg-[#4D000E] text-[#FFF5E6] text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Book a short call</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="ivhora-focus inline-flex items-center gap-2 h-[48px] px-6 rounded-full bg-white hover:bg-[#FFF5E6] border border-[#E2D9D0] hover:border-[#2B1116] text-[#2B1116] text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    <span>See our services</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                <div className="pt-5 border-t border-[#E2D9D0] flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium text-[#6E5D5F]">
                  <span>Strategy</span>
                  <span className="text-[#D8D1C8]">·</span>
                  <span>Brand & Product</span>
                  <span className="text-[#D8D1C8]">·</span>
                  <span>Web & Software</span>
                  <span className="text-[#D8D1C8]">·</span>
                  <span>Content & AI</span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative rounded-[20px] overflow-hidden border border-[#E2D9D0] bg-[#2B1116] shadow-sm group">
                  <img
                    src="/images/hero-studio-reel.jpg"
                    alt="IVHORA team collaborating in a modern studio"
                    className="w-full h-[290px] sm:h-[370px] md:h-[420px] object-cover object-center sepia-[0.07] contrast-[1.03] saturate-[0.94] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B1116]/45 via-transparent to-transparent"
                  />

                  <button
                    type="button"
                    onClick={() => setReelOpen(true)}
                    className="ivhora-focus absolute left-4 bottom-4 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#2B1116]/90 hover:bg-[#800A19] backdrop-blur-sm border border-[#FFF5E6]/20 text-[#FFF5E6] text-[12px] font-medium transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Studio reel · 01:00</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. WHAT WE DO — 7 CAPABILITIES */}
        <ServicesSection onSelectService={handleServiceSelect} />

        {/* 3. ABOUT US — GOOD WORK STARTS WITH A SHARED POINT OF VIEW */}
        <AboutSection />

        {/* 4. WHY IVHORA + 80% DARK OXBLOOD STAT CALLOUT */}
        <WhyIvhoraSection />

        {/* 5. OUR PROCESS — 6 STEPS WITH FREE BADGE */}
        <ProcessSection />

        {/* 6. CLIENT STORIES — 3-COLUMN REVIEW CAROUSEL */}
        <TestimonialsSection />

        {/* 7. QUESTIONS AND ANSWERS */}
        <FaqSection />

        {/* 8. LET'S TALK — PROJECT BRIEF FORM & WHATSAPP CARD */}
        <ContactSection preselectedService={selectedService} />
      </main>

      <Footer />

      <StudioReelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
    </div>
  );
}
