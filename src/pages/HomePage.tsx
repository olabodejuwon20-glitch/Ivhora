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
        {/* 1. HERO SECTION (2-Column Editorial Split matching Base44 design) */}
        <section className="bg-[#F8F4EE] pt-14 md:pt-20 pb-20 md:pb-24">
          <div className="max-w-[1280px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy + Dual Pill CTAs */}
              <div className="lg:col-span-6">
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E5D5F] mb-4">
                  INDEPENDENT BRANDING & DIGITAL DESIGN AGENCY
                </p>
                <h1 className="font-display font-bold text-[40px] sm:text-[50px] md:text-[56px] leading-[1.06] tracking-[-0.035em] text-[#2B1116] mb-5">
                  Working with a digital agency should feel clear from day one.
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#6E5D5F] max-w-[500px] mb-8">
                  IVHORA is a full-service digital agency helping founders and scaling enterprises
                  transform visionary ideas and manual workflows into powerful brands,
                  high-converting websites, and robust software solutions.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 mb-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="ivhora-focus inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-[#800A19] hover:bg-[#660013] active:bg-[#4D000E] text-[#FFF5E6] text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Book a short call</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="ivhora-focus inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-white hover:bg-[#FFF5E6] border border-[#E2D9D0] hover:border-[#8C837A] text-[#2B1116] text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    <span>See our services</span>
                    <span aria-hidden="true">→</span>
                  </button>
                </div>

                <p className="text-[12px] text-[#918A82]">
                  Strategy, design, engineering, content and AI, under one roof.
                </p>
              </div>

              {/* Right Rounded Studio Photo + Bottom-Left Studio Reel Pill */}
              <div className="lg:col-span-6">
                <div className="relative rounded-[20px] overflow-hidden border border-[#E2D9D0] bg-[#E9E4DD] shadow-sm group">
                  <img
                    src="/images/hero-studio-reel.jpg"
                    alt="IVHORA team collaborating in a modern studio"
                    className="w-full h-[280px] sm:h-[360px] md:h-[390px] object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
                  />

                  <button
                    type="button"
                    onClick={() => setReelOpen(true)}
                    className="ivhora-focus absolute left-4 bottom-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#2B1116]/85 hover:bg-[#800A19] backdrop-blur-sm text-[#FFF5E6] text-[12px] font-medium transition-colors cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Studio reel</span>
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

        {/* 4. OUR PROCESS — 6 STEPS WITH FREE BADGE */}
        <ProcessSection />

        {/* 5. CLIENT STORIES — 3-COLUMN REVIEW CAROUSEL */}
        <TestimonialsSection />

        {/* 6. QUESTIONS AND ANSWERS */}
        <FaqSection />

        {/* 7. LET'S TALK — PROJECT BRIEF FORM & WHATSAPP CARD */}
        <ContactSection preselectedService={selectedService} />
      </main>

      {/* 8. DARK OXBLOOD FOOTER */}
      <Footer />

      <StudioReelModal isOpen={reelOpen} onClose={() => setReelOpen(false)} />
    </div>
  );
}
