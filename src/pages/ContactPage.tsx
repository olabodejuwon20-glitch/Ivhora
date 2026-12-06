import { Navbar } from '../components/Navbar';
import { ContactSection } from '../components/ContactSection';
import { FaqSection } from '../components/FaqSection';
import { Footer } from '../components/Footer';
import { useSearchParams } from 'react-router-dom';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F4EE] text-[#2B1116]">
      <Navbar />
      <main className="flex-1">
        <ContactSection preselectedService={initialService} />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
