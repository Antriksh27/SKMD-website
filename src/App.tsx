import { Navbar1 } from './components/ui/navbar-1';
import Hero from './components/Hero';
import About from './components/About';
import { Philosophy } from './components/Philosophy';
import Services from './components/Services';
import { Stats } from './components/Stats';
import Testimonials from './components/Testimonials';
import Results from './components/Results';
import { Contact } from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar1 />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <Services />
        <Stats />
        <Results />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
