import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, WHATSAPP_URL } from '../data/ivhoraData';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 140);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#2B1116] text-[#FFF5E6]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#FFF5E6]/15">
          {/* Left Brand Column */}
          <div className="md:col-span-5 max-w-[320px]">
            <Link to="/" className="ivhora-focus inline-block mb-4 rounded-full">
              <img
                src="/images/ivhora-logo.svg"
                alt="ivhora"
                width={153}
                height={52}
                className="h-[38px] w-auto"
              />
            </Link>
            <p className="text-[13px] leading-[1.65] text-[#FFF5E6]/75">
              A full-service digital agency helping founders and scaling enterprises turn ideas into
              powerful brands, high-converting websites and robust software.
            </p>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#FFF5E6]/50 mb-4">
              CONTACT
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="ivhora-focus flex items-center gap-2.5 text-[13px] text-[#FFF5E6]/90 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#FFF5E6]/60 shrink-0" />
              <span>{CONTACT_EMAIL}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ivhora-focus flex items-center gap-2.5 text-[13px] text-[#FFF5E6]/90 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#FFF5E6]/60 shrink-0" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ivhora-focus flex items-center gap-2.5 text-[13px] text-[#FFF5E6]/90 hover:text-white transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#FFF5E6]/60 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Explore Column */}
          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#FFF5E6]/50 mb-4">
              EXPLORE
            </p>
            <div className="flex flex-col gap-2.5 text-[13px] text-[#FFF5E6]/85">
              <button
                type="button"
                onClick={() => handleSectionLink('services')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('process')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Process
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('about')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('faq')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                FAQ
              </button>
              <button
                type="button"
                onClick={() => handleSectionLink('contact')}
                className="text-left hover:text-white transition-colors cursor-pointer"
              >
                Start a project
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#FFF5E6]/55">
          <p>© 2026 IVHORA. All rights reserved.</p>
          <p>Brands, websites, software and AI.</p>
        </div>
      </div>
    </footer>
  );
}
