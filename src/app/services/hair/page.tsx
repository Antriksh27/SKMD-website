import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Hair Loss Treatment Mumbai | PRP, Scalp Care | Dr. Shrea Kapoor – SK|MD',
  description: 'Expert hair loss diagnosis and treatment in Juhu, Mumbai. PRP, mesotherapy, trichoscopy, scalp care. Dr. Shrea Kapoor addresses the stress-hair axis directly.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair',
  },
};

export default function HairServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Hair' }
  ];

  const conditions = [
    { title: "Hair Loss", href: "/services/hair/hair-loss", desc: "Structured medical management for androgenetic alopecia, stress-related and hormonal hair fall." },
    { title: "Dandruff & Scalp", href: "/services/hair/dandruff", desc: "Seborrhoeic dermatitis, inflammatory scalp disorders contributing to shedding." },
    { title: "Damaged Hair", href: "/services/hair/damaged-hair", desc: "Targeted recovery after stress, illness, or hormonal disruption." }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      <PageHero 
        title="Hair & Scalp Services"
        subtitle="Addressing the root causes of hair thinning, loss, and scalp inflammation through medical restoration."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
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

      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-5xl font-light">The SK|MD Hair Approach</h2>
              <ul className="space-y-6">
                {[
                  "Dermatologist-led diagnosis",
                  "Trichoscopic scalp examination",
                  "Solving for stress, lifestyle, and hormonal factors",
                  "Advanced treatments: PRP, Growth Factor Therapy, Microneedling, Mesotherapy, Regenerative Therapies",
                  "Home care and long-term maintenance planning"
                ].map((step, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <span className="text-accent shrink-0 mt-1">{idx + 1}.</span>
                    <span className="text-background/80 font-light text-lg leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-background/5 p-12 rounded-tr-[80px] rounded-bl-[80px] rounded-tl-xl rounded-br-xl border border-background/10 backdrop-blur-sm">
              <h3 className="text-accent text-[11px] font-bold uppercase tracking-[0.2em] mb-10">Are you noticing…</h3>
              <ul className="space-y-6">
                {[
                  "Increased hair fall while washing?",
                  "Widening hairline or visible scalp?",
                  "Persistent dandruff?",
                  "Hair shedding after a stressful period?"
                ].map((symptom, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-background/30 mt-2 shrink-0" />
                    <span className="text-background/70 font-light text-lg">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
      <Footer />
    </main>
  );
}
