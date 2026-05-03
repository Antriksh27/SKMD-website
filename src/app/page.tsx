import { Navbar1 } from '@/components/ui/navbar-1';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import { Philosophy } from '@/components/Philosophy';
import Services from '@/components/Services';
import { Stats } from '@/components/Stats';
import Results from '@/components/Results';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar1 />
      <Hero />
      <About />
      <Marquee />
      <Services />
      <Philosophy />
      <Stats />
      <Results />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
