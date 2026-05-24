import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { TrustBar } from '@/components/TrustBar';
import { Story } from '@/components/Story';
import { Products } from '@/components/Products';
import { Purity } from '@/components/Purity';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <TrustBar />
      <Story />
      <Products />
      <Purity />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  );
}
