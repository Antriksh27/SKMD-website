import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Psychodermatology Mumbai | Mind-Skin Connection | Dr. Shrea Kapoor – SK|MD',
  description: 'Psychodermatology in Mumbai by Dr. Shrea Kapoor — Harvard-trained, ESDaP Diploma. Expert care for psoriasis, eczema, vitiligo, urticaria, and stress-related skin conditions.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body',
  },
};

export default function MindBodyServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Mind & Body' }
  ];

  const conditions = [
    { title: "Psoriasis", href: "/services/mind-body/psoriasis", desc: "Stress as a trigger and perpetuator. Holistic management of flares." },
    { title: "Eczema", href: "/services/mind-body/eczema", desc: "Stress-exacerbated barrier dysfunction. Long-term stability focused." },
    { title: "Vitiligo", href: "/services/mind-body/vitiligo", desc: "Inside-out approach to white patches. Confidence and clinical care." },
    { title: "Urticaria", href: "/services/mind-body/urticaria", desc: "Stress-triggered hives. Identifying and addressing root causes." },
    { title: "Skin Picking", href: "/services/mind-body/skin-picking", desc: "Psychodermatological and behavioural approach to excoriation." },
    { title: "Menopause & Skin", href: "/services/mind-body/menopause-skin", desc: "Hormonal skin changes, hair fall, and metabolic shifts in menopause." }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground pt-20 lg:pt-24">
      <Navbar1 />
      
      <PageHero 
        title="Mind & Body Services"
        subtitle="Bridging dermatology and clinical psychology. Because skin is in constant communication with the mind."
        breadcrumbs={breadcrumbs}
      />

      {/* Intro Section */}
      <section className="py-20 lg:py-32 bg-white relative overflow-hidden border-b border-accent/5">
        <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-4xl text-center space-y-8 relative z-10">
          <h2 className="text-3xl md:text-5xl font-light text-foreground">The Mind-Skin Connection</h2>
          <p className="text-foreground text-lg leading-relaxed font-light">
            Psychodermatology is a medical specialty that bridges dermatology and clinical psychology. It recognises that the skin and the mind are in constant communication — that stress, anxiety, grief, and emotional overwhelm manifest visibly on the skin. At SK|MD, psychodermatology is not a specialty add-on. It is the foundation of every consultation.
          </p>
        </div>
      </section>

      {/* Conditions Grid */}
      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {conditions.map((item, idx) => (
              <Link key={idx} href={item.href} className="group p-10 bg-white border border-accent/10 rounded-tr-[60px] rounded-bl-[60px] rounded-tl-lg rounded-br-lg shadow-2xl shadow-foreground/[0.02] hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-700">
                <h3 className="text-2xl font-light text-foreground mb-4 group-hover:text-accent transition-colors uppercase tracking-tight">{item.title}</h3>
                <p className="text-foreground/90 text-sm leading-relaxed mb-8 font-light">{item.desc}</p>
                <div className="w-10 h-[1px] bg-accent/20 group-hover:w-16 group-hover:bg-accent transition-all duration-700" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-32 bg-accent text-background text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-multiply" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light italic leading-tight max-w-4xl mx-auto">
            "Your skin is not just a surface. It reflects what your body and mind are processing."
          </h2>
          <p className="mt-8 font-sans text-[11px] uppercase tracking-[0.3em] font-bold">— Dr. Shrea Kapoor</p>
        </div>
      </section>

      {/* SK|MD Approach */}
      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center">SK|MD Mind-Body Approach</h2>
          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-accent/40 before:to-transparent">
            {[
              "Dermatologist-led diagnosis",
              "Identification of stress, hormonal, and behavioural triggers",
              "Regulation of inflammation and skin barrier function",
              "Integration of structured mind-skin practices",
              "Long-term stability and relapse prevention"
            ].map((step, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-accent/50 bg-background text-accent shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow shadow-background/5 relative z-10 font-bold font-sans text-sm">
                  {idx + 1}
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-8 bg-background/5 rounded-tr-[60px] rounded-bl-[60px] rounded-tl-xl rounded-br-xl border border-background/10 backdrop-blur-sm">
                  <p className="text-background/80 text-xl font-light leading-relaxed">{step}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
      <Footer />
    </main>
  );
}
