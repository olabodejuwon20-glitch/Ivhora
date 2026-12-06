import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import { WHATSAPP_URL } from '../data/ivhoraData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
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
    <header className="sticky top-0 z-40 bg-[#F8F4EE]/95 backdrop-blur-md border-b border-[#E2D9D0]/80">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10 h-[76px] flex items-center justify-between gap-6">
        {/* IVHORA Pill Logo */}
        <Link
          to="/"
          aria-label="IVHORA Home"
          className="ivhora-focus inline-flex items-center rounded-full shrink-0"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <img
            src="/images/ivhora-logo.svg"
            alt="ivhora"
            width={153}
            height={52}
            className="h-[36px] md:h-[40px] w-auto"
          />
        </Link>

        {/* Centered Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#6E5D5F]"
        >
          <button
            type="button"
            onClick={() => handleSectionLink('services')}
            className="ivhora-focus hover:text-[#2B1116] transition-colors cursor-pointer"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('process')}
            className="ivhora-focus hover:text-[#2B1116] transition-colors cursor-pointer"
          >
            Process
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('about')}
            className="ivhora-focus hover:text-[#2B1116] transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('faq')}
            className="ivhora-focus hover:text-[#2B1116] transition-colors cursor-pointer"
          >
            FAQ
          </button>
        </nav>

        {/* Right Primary Pill CTA */}
        <div className="hidden md:flex items-center shrink-0">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ivhora-focus inline-flex items-center gap-2 h-[42px] px-5 rounded-full bg-[#800A19] hover:bg-[#660013] active:bg-[#4D000E] text-[#FFF5E6] text-[13px] font-medium transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden ivhora-focus inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E2D9D0] bg-white text-[#2B1116]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F8F4EE] border-t border-[#E2D9D0] px-6 py-5 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => handleSectionLink('services')}
            className="text-left py-2 text-[15px] font-medium text-[#2B1116]"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('process')}
            className="text-left py-2 text-[15px] font-medium text-[#2B1116]"
          >
            Process
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('about')}
            className="text-left py-2 text-[15px] font-medium text-[#2B1116]"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleSectionLink('faq')}
            className="text-left py-2 text-[15px] font-medium text-[#2B1116]"
          >
            FAQ
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-full bg-[#800A19] text-[#FFF5E6] text-[14px] font-medium"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      )}
    </header>
  );
}
