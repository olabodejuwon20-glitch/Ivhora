import { useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

interface StudioReelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StudioReelModal({ isOpen, onClose }: StudioReelModalProps) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleStartConversation = () => {
    onClose();
    if (location.pathname !== '/') {
      navigate('/#contact');
      return;
    }
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-reel-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B1116]/75 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[820px] rounded-[20px] bg-[#F8F4EE] border border-[#E2D9D0] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#E2D9D0]">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#6E5D5F]">
              STUDIO REEL · 01:00
            </p>
            <h3 id="studio-reel-title" className="font-display font-bold text-[20px] text-[#2B1116]">
              Inside IVHORA: Strategy, Design & Engineering
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close studio reel"
            onClick={onClose}
            className="ivhora-focus w-9 h-9 rounded-full border border-[#E2D9D0] bg-white hover:border-[#8C837A] flex items-center justify-center text-[#2B1116] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="relative rounded-[14px] overflow-hidden border border-[#E2D9D0] aspect-video bg-[#2B1116]">
            <img
              src="/images/hero-studio-reel.jpg"
              alt="IVHORA team collaborating in the studio"
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B1116]/90 via-[#2B1116]/25 to-transparent flex flex-col justify-end p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#FFF5E6]/80 mb-1.5">
                One Connected Team
              </p>
              <p className="font-display font-bold text-[22px] md:text-[26px] text-[#FFF5E6] leading-[1.2] max-w-[540px]">
                Branding, product design, websites, software, content, and AI — unified under one
                roof.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <p className="text-[14px] text-[#6E5D5F] max-w-[440px]">
              Want to walk through relevant work or explore how our team integrates with yours?
            </p>
            <button
              type="button"
              onClick={handleStartConversation}
              className="ivhora-focus inline-flex items-center justify-center gap-2 h-[44px] px-6 rounded-full bg-[#800A19] hover:bg-[#660013] text-[#FFF5E6] text-[13px] font-medium shrink-0 transition-colors cursor-pointer"
            >
              <span>Book a short call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
