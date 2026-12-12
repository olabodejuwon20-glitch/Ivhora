import { useState, useEffect, type FormEvent } from 'react';
import { Mail, Phone, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  CONTACT_EMAIL,
  SERVICES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from '../data/ivhoraData';

interface ContactSectionProps {
  preselectedService?: string;
}

const TIMEFRAMES = ['Immediately', 'Within 2 weeks', 'Within 1 month', 'Next quarter'];

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(preselectedService || '');
  const [budget, setBudget] = useState('');
  const [timeframe, setTimeframe] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address (e.g. you@company.com).');
      return;
    }

    setSubmitted(true);
  };

  const whatsappDirect = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi IVHORA, my name is ${name || '[Name]'}${company ? ` from ${company}` : ''}. I'm reaching out about ${service || 'a project'}${budget ? ` (budget: ${budget})` : ''}${timeframe ? `, timeframe: ${timeframe}` : ''}.`
  )}`;

  return (
    <section id="contact" className="bg-[#F8F4EE] py-20 md:py-28 border-t border-[#E2D9D0]">
      <div className="max-w-[1280px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Info & Immediate WhatsApp Card */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6E5D5F] mb-3">
                LET’S TALK
              </p>
              <h2 className="font-display font-bold text-[34px] md:text-[42px] leading-[1.08] tracking-[-0.03em] text-[#2B1116] mb-3">
                Tell us about your project
              </h2>
              <p className="text-[15px] leading-[1.6] text-[#6E5D5F]">
                An agency partner from our team will review your brief and respond within 24 to 48
                hours.
              </p>
            </div>

            <div className="space-y-3.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="ivhora-focus flex items-center gap-3.5 text-[14px] font-medium text-[#2B1116] hover:text-[#800A19] transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-[#F1E2E2] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#800A19]" />
                </span>
                <span>{CONTACT_EMAIL}</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ivhora-focus flex items-center gap-3.5 text-[14px] font-medium text-[#2B1116] hover:text-[#800A19] transition-colors"
              >
                <span className="w-9 h-9 rounded-full bg-[#F1E2E2] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#800A19]" />
                </span>
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>

            {/* White Immediate Response Card */}
            <div className="bg-white border border-[#E2D9D0] rounded-[16px] p-6">
              <p className="font-display font-bold text-[15px] text-[#2B1116] mb-1">
                Need an immediate response?
              </p>
              <p className="text-[13px] text-[#6E5D5F] mb-4">
                Send us a message and we will reply right away.
              </p>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ivhora-focus inline-flex items-center gap-2 h-[40px] px-5 rounded-full bg-[#800A19] hover:bg-[#660013] text-[#FFF5E6] text-[13px] font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Chat with us on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white border border-[#E2D9D0] rounded-[20px] p-6 sm:p-8 md:p-9 shadow-xs">
            {submitted ? (
              <div role="status" className="py-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-[#286249] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-[22px] text-[#2B1116] mb-1.5">
                      Message received!
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-[#6E5D5F]">
                      Thank you, <strong className="text-[#2B1116]">{name}</strong>. We’ve logged
                      your brief{service ? ` for ${service}` : ''} and will respond to{' '}
                      <strong className="text-[#2B1116]">{email}</strong> within 24 to 48 hours.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ivhora-focus inline-flex items-center gap-2 h-[44px] px-5 rounded-full bg-[#800A19] hover:bg-[#660013] text-[#FFF5E6] text-[13px] font-medium transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send directly on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="ivhora-focus h-[44px] px-5 rounded-full border border-[#E2D9D0] text-[13px] font-medium text-[#2B1116] hover:border-[#8C837A] transition-colors cursor-pointer"
                  >
                    Edit message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-name"
                      className="block text-[12px] font-medium text-[#2B1116] mb-1.5"
                    >
                      Name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      required
                      className="ivhora-focus w-full h-[44px] px-3.5 rounded-[10px] bg-[#F8F4EE] border border-[#E2D9D0] focus:border-[#2B1116] focus:bg-white text-[14px] text-[#2B1116] placeholder:text-[#918A82] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-company"
                      className="block text-[12px] font-medium text-[#2B1116] mb-1.5"
                    >
                      Company
                    </label>
                    <input
                      id="brief-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company or project name"
                      className="ivhora-focus w-full h-[44px] px-3.5 rounded-[10px] bg-[#F8F4EE] border border-[#E2D9D0] focus:border-[#2B1116] focus:bg-white text-[14px] text-[#2B1116] placeholder:text-[#918A82] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-email"
                      className="block text-[12px] font-medium text-[#2B1116] mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      required
                      className="ivhora-focus w-full h-[44px] px-3.5 rounded-[10px] bg-[#F8F4EE] border border-[#E2D9D0] focus:border-[#2B1116] focus:bg-white text-[14px] text-[#2B1116] placeholder:text-[#918A82] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-phone"
                      className="block text-[12px] font-medium text-[#2B1116] mb-1.5"
                    >
                      Phone number
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 ..."
                      className="ivhora-focus w-full h-[44px] px-3.5 rounded-[10px] bg-[#F8F4EE] border border-[#E2D9D0] focus:border-[#2B1116] focus:bg-white text-[14px] text-[#2B1116] placeholder:text-[#918A82] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="brief-service"
                    className="block text-[12px] font-medium text-[#2B1116] mb-1.5"
                  >
                    Reason for reaching out
                  </label>
                  <select
                    id="brief-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="ivhora-focus w-full h-[44px] px-3.5 rounded-[10px] bg-[#F8F4EE] border border-[#E2D9D0] focus:border-[#2B1116] focus:bg-white text-[14px] text-[#2B1116] outline-none transition-colors cursor-pointer"
                  >
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="brief-budget"
                      className="block text-[12px] font-medium text-[#2B1116] mb-1.5"
                    >
                      Budget
                    </label>
                    <input
                      id="brief-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. N1.5m"
                      className="ivhora-focus w-full h-[44px] px-3.5 rounded-[10px] bg-[#F8F4EE] border border-[#E2D9D0] focus:border-[#2B1116] focus:bg-white text-[14px] text-[#2B1116] placeholder:text-[#918A82] outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="brief-timeframe"
                      className="block text-[12px] font-medium text-[#2B1116] mb-1.5"
                    >
                      Timeframe
                    </label>
                    <select
                      id="brief-timeframe"
                      value={timeframe}
                      onChange={(e) => setTimeframe(e.target.value)}
                      className="ivhora-focus w-full h-[44px] px-3.5 rounded-[10px] bg-[#F8F4EE] border border-[#E2D9D0] focus:border-[#2B1116] focus:bg-white text-[14px] text-[#2B1116] outline-none transition-colors cursor-pointer"
                    >
                      <option value="">Select a timeframe</option>
                      {TIMEFRAMES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 p-3 rounded-[10px] bg-[#FBEFEA] border border-[#A33827]/40 text-[13px] text-[#A33827]"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="ivhora-focus w-full h-[48px] rounded-full bg-[#800A19] hover:bg-[#660013] active:bg-[#4D000E] text-[#FFF5E6] text-[14px] font-medium transition-colors cursor-pointer"
                  >
                    Send message
                  </button>
                  <p className="text-center text-[11px] text-[#918A82] mt-2.5">
                    We reply within 24 to 48 hours.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
