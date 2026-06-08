import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Hair Loss & Scalp Treatments Mumbai | Dr. Shrea Kapoor – SK|MD',
  description: 'Evidence-based hair loss and scalp treatments in Juhu, Mumbai. PRP, mesotherapy, and regenerative scalp care by Dr. Shrea Kapoor, MD Dermatologist.',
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
    { title: "Hair Loss & Balding", href: "/services/hair/hair-loss", desc: "Progressive hair thinning, widened parting, and male/female pattern baldness." },
    { title: "Dandruff & Scalp Health", href: "/services/hair/dandruff", desc: "Medical management for persistent flaking, redness, and scalp inflammation." },
    { title: "Damaged Hair & Structural Weakening", href: "/services/hair/damaged-hair", desc: "Support for breakage, structural weakening, and deteriorating hair quality." }
  ];

  const noticingList = [
    "Increased hair fall while washing?",
    "A widening hair line and scalp show?",
    "Persistent dandruff?",
    "Hair shedding after a stressful period?"
  ];

  const approachList = [
    "Dermatologist-led diagnosis",
    "Trichoscopic scalp examination",
    "Solving for stress, lifestyle and hormonal factors",
    "Advanced Treatments: PRP, Growth Factor, Microneedling, Mesotherapy, Regenerative Therapies",
    "Home care & long-term maintenance planning"
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      {/* 1. HEADLINE */}
      <PageHero 
        title="Evidence-Based Hair Loss & Scalp Treatments"
        subtitle="Dermatologist-Led Care in Mumbai"
        breadcrumbs={breadcrumbs}
      />

      {/* 1.5 INTRO TEXT */}
      <section className="py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-8">“Hair is identity, presence and quiet confidence” — Dr Shrea Kapoor</h2>
          <div className="space-y-6 text-foreground/80 font-light text-lg leading-relaxed">
            <p>Hair loss is influenced by genetics, hormones, inflammation and stress.</p>
            <p>At SK|MD, we provide evidence-based hair loss treatment and regenerative scalp care — integrating dermatology with an understanding of the stress–inflammation–hair axis.</p>
          </div>
        </div>
      </section>

      {/* 2. ARE YOU NOTICING */}
      <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] w-full rounded-tr-[100px] rounded-bl-[100px] rounded-tl-xl rounded-br-xl overflow-hidden bg-accent/5 shadow-2xl border border-accent/10">
              {/* Placeholder for Generic aspirational image */}
              <div className="absolute inset-0 flex items-center justify-center flex-col text-accent/50 p-8 text-center bg-foreground/5">
                <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="uppercase tracking-widest text-sm">[Aspirational Image Placeholder]</span>
              </div>
            </div>
            <div className="bg-white p-12 lg:p-16 rounded-tl-[80px] rounded-br-[80px] rounded-tr-xl rounded-bl-xl shadow-2xl shadow-foreground/[0.03] border border-accent/10">
              <h2 className="text-3xl lg:text-4xl font-light mb-8">Are you noticing…</h2>
              <ul className="space-y-6">
                {noticingList.map((symptom, idx) => (
                  <li key={idx} className="flex gap-4 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0 shadow-[0_0_8px_rgba(143,169,133,0.5)]" />
                    <span className="text-foreground/90 font-light text-lg lg:text-xl leading-relaxed">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONCERNS GRID */}
      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light">Our Focus Areas</h2>
            <p className="text-foreground/60 mt-4 font-light text-sm tracking-widest uppercase">(Hover on heading for it to turn green)</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {conditions.map((item, idx) => (
              <Link key={idx} href={item.href} className="group p-10 bg-white border border-accent/10 rounded-tr-[60px] rounded-bl-[60px] rounded-tl-lg rounded-br-lg shadow-2xl shadow-foreground/[0.02] hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-700 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-2xl font-light text-foreground mb-4 group-hover:text-accent transition-colors tracking-tight">{item.title}</h3>
                  <p className="text-foreground/90 text-sm leading-relaxed mb-8 font-light">{item.desc}</p>
                </div>
                <div className="flex items-center gap-2 text-accent opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 text-sm tracking-widest uppercase">
                  <span>Explore</span>
                  <span className="text-lg leading-none">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SK|MD APPROACH + CTA */}
      <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-light">The SK|MD Approach</h2>
                <p className="text-foreground/80 font-light text-lg">
                  Effective treatment requires early diagnosis and structured medical intervention. We treat the scalp scientifically — and the individual thoughtfully.
                </p>
              </div>
              
              <ul className="space-y-6">
                {approachList.map((point, idx) => (
                  <li key={idx} className="flex gap-4 items-center">
                    <span className="text-accent text-xl">✦</span>
                    <span className="text-foreground/90 font-light text-lg">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="p-8 bg-pearl border border-accent/20 rounded-tr-[40px] rounded-bl-[40px] rounded-tl-lg rounded-br-lg mt-8">
                <h3 className="text-xl font-light mb-2">Early evaluation allows better preservation</h3>
                <p className="text-foreground/80 font-light mb-6">Stronger regrowth and sustained results begin here.</p>
                <Link href="/contact" className="inline-block px-8 py-4 bg-foreground text-background text-sm tracking-widest uppercase hover:bg-accent hover:text-white transition-colors duration-300">
                  Schedule Your Consultation
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative aspect-square w-full rounded-full overflow-hidden bg-accent/5 shadow-2xl border border-accent/10">
               {/* Placeholder for Video/Image */}
               <div className="absolute inset-0 flex items-center justify-center flex-col text-accent/50 p-8 text-center bg-foreground/5">
                 <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                 </svg>
                 <span className="uppercase tracking-widest text-sm">[Video/Image Placeholder]</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. RESULTS */}
      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
         <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
         <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10 text-center">
           <h2 className="text-4xl md:text-5xl font-light mb-6">Real Patients. Real Results.</h2>
           <p className="text-foreground/80 font-light text-lg max-w-2xl mx-auto mb-16 leading-relaxed">
             Visible improvement in hair density, scalp health, and overall structural integrity with consistent, guided treatment.
           </p>

           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[1, 2, 3].map((item) => (
               <div key={item} className="space-y-4">
                 <div className="aspect-square bg-foreground/5 rounded-tr-[40px] rounded-bl-[40px] rounded-tl-lg rounded-br-lg flex items-center justify-center border border-accent/10 shadow-lg relative overflow-hidden group cursor-pointer hover:shadow-2xl transition-all duration-500">
                   <span className="text-accent/50 uppercase tracking-widest text-sm z-10">[Before & After {item}]</span>
                   <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 </div>
                 <p className="text-sm uppercase tracking-widest font-bold text-foreground/70">After 5 sessions</p>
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
