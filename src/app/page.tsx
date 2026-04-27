import { Navbar1 } from '@/components/ui/navbar-1';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import { Philosophy } from '@/components/Philosophy';
import Services from '@/components/Services';
import { Stats } from '@/components/Stats';
import Results from '@/components/Results';
import Testimonials from '@/components/Testimonials';
import Workshop from '@/components/Workshop';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-offwhite">
      <Navbar1 />
      <Hero />
      <Marquee />
      <About />
      <Philosophy />
      <Services />
      <Stats />
      <Results />
      <Testimonials />
      <Workshop />
      <Footer />
    </main>
  );
}
