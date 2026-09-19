import { Metadata } from 'next';
import Image from 'next/image';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Hair Fall & Scalp Treatments in Mumbai | Hair Loss & Dandruff | SK|MD',
  description: 'Regain your hair\'s health with targeted hair and scalp treatments at SK|MD. Medical solutions for hair loss, thinning hair, dandruff, and damaged hair in Mumbai.',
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
    { title: "Hair Fall", href: "/services/hair/hair-fall", desc: "Targeted medical and regenerative protocols to arrest acute shedding, correct underlying nutritional or hormonal deficiencies, and anchor fragile roots." },
    { title: "Hair Loss & Balding", href: "/services/hair/hair-loss", desc: "Comprehensive diagnostic and regenerative therapies to halt progressive thinning, stimulate dormant follicles, and treat pattern baldness." },
    { title: "Dandruff & Scalp Health", href: "/services/hair/dandruff", desc: "Expert medical management to eradicate persistent flaking, soothe severe itching, and balance the scalp microbiome for long-term health." },
    { title: "Damaged Hair & Structural Weakening", href: "/services/hair/damaged-hair", desc: "Advanced peptide and restructuring treatments to repair cuticular damage, stop breakage, and restore the natural moisture-protein balance." },
    { title: "Premature Hair Greying", href: "/services/hair/hair-greying", desc: "Evidence-based clinical management and micronutrient repletion to slow down follicular greying and support pigment health." },
    { title: "Laser Hair Reduction", href: "/services/hair/laser-hair-reduction", desc: "US-FDA approved, painless laser technology for permanent reduction of unwanted facial and body hair safely calibrated for Indian skin." },
    { title: "Other Concerns We Treat", href: "/services/hair", desc: "Targeted clinical treatments for a variety of complex scalp conditions, ensuring robust hair density and overall follicle vitality." }
  ];

  const noticingList = [
    "Excessive daily hair shedding, noticeable thinning at the crown, or a widening of your hair parting?",
    "A persistently inflamed, itchy scalp accompanied by severe dandruff or thick, greasy flakes?",
    "Severely dry, brittle, and chemically damaged hair that snaps and breaks mid-shaft?",
    "A receding hairline, sudden bald patches, or male/female pattern baldness (Androgenetic Alopecia)?"
  ];

  const approachList = [
    "Precision Diagnostics: Utilizing advanced trichoscopy to magnify the scalp and accurately diagnose the specific type of alopecia before any treatment begins.",
    "Regenerative Interventions: Leveraging advanced clinical procedures like Growth Factor concentrates and microneedling to stimulate dormant follicles.",
    "Medical Stabilization: Prescribing proven topical and oral therapies to block the hormones responsible for follicle miniaturization and stabilize active shedding.",
    "Microbiome Balancing: Deeply purifying the scalp environment to eliminate fungal overgrowth, inflammation, and chronic dandruff, ensuring a healthy foundation for growth."
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do dermatologists diagnose the root cause of hair loss?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "At SK|MD, we perform a trichoscopic scalp assessment alongside comprehensive blood investigations (checking iron panels, vitamin D, thyroid profiles, and hormonal markers) to distinguish between temporary shedding (telogen effluvium) and progressive genetic thinning (androgenetic alopecia)."
        }
      },
      {
        "@type": "Question",
        "name": "What are the most effective non-surgical treatments for hair thinning in Mumbai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We utilize dermatologist-guided medical therapies combined with advanced regenerative in-clinic procedures, including growth factor concentrates (GFC), platelet-rich plasma (PRP), scalp microneedling, and peptide mesotherapy to reactivate dormant hair follicles."
        }
      },
      {
        "@type": "Question",
        "name": "Can severe hair loss be reversed without a hair transplant?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "If hair follicles are still active and miniaturized rather than completely fibrosed, medical therapies and regenerative treatments can significantly thicken hair density, stop excessive shedding, and restore coverage without surgical intervention."
        }
      },
      {
        "@type": "Question",
        "name": "How soon can I expect new hair regrowth from trichology treatments?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Hair grows in cycles. Most patients notice reduced shedding within 3 to 6 weeks, while visible regrowth, increased strand thickness, and scalp fullness typically become prominent between 3 to 6 months of consistent treatment."
        }
      },
      {
        "@type": "Question",
        "name": "Does stress cause sudden, widespread hair fall?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Significant emotional or physiological stress pushes large numbers of active follicles into the resting phase, triggering acute telogen effluvium 2 to 3 months after the stressful event. We provide integrated clinical care to accelerate recovery."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar1 />
      
      {/* 1. HEADLINE */}
      <PageHero 
        title="Restore Your Hair’s Strength and Vitality"
        subtitle="Clinically proven treatments for hair loss, dandruff, and scalp health—because healthy hair begins at the roots."
        breadcrumbs={breadcrumbs}
      />

      {/* 1.5 INTRO TEXT */}
      <section className="py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-8">Advanced Hair Restoration. Clinical Precision. Sustainable Growth.</h2>
          <div className="space-y-6 text-foreground/80 font-light text-lg leading-relaxed">
            <p>Hair thinning and chronic scalp conditions are rarely isolated issues; they are almost always a biological reflection of internal imbalances, hormonal shifts, nutritional deficiencies, or severe psychological stress. Resolving these issues requires an expert medical diagnosis, not just cosmetic hair serums.</p>
            <p>At SK|MD, we practice evidence-based trichology. We do not rely on generic hair vitamins or temporary cover-ups. Instead, we focus on revitalizing the cellular environment of your scalp. By addressing the precise underlying medical triggers, we can successfully force hair follicles out of their shedding phase and back into an active growth phase.</p>
            <p>From targeted, non-surgical regenerative therapies for pattern baldness to specialized protocols for severe Seborrheic Dermatitis and structural hair damage, our holistic approach ensures long-term hair density and a deeply healthy scalp.</p>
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
              <Image 
                src="/WhatsApp Image 2026-08-04 at 15.52.17.jpeg"
                alt="The SK|MD Approach to Hair Health"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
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

      {/* 6. SEO CONTENT & FAQS */}
      <section className="py-20 lg:py-32 bg-white relative border-t border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-4xl">
          <div className="space-y-12">
            {/* Detailed SEO Content */}
            <div>
              <h2 className="text-3xl font-light text-foreground mb-6">Evidence-Based Hair Restoration & Scalp Health in Mumbai</h2>
              <div className="space-y-6 text-foreground/80 font-light leading-relaxed">
                <p>
                  Hair thinning, excessive shedding, and persistent scalp issues are rarely localized problems; they are almost always a reflection of internal imbalances, nutritional deficiencies, hormonal shifts, or high stress levels. At SK|MD, we understand the profound emotional and psychological impact of hair loss. We do not rely on generic hair vitamins or temporary cosmetic cover-ups. Instead, we focus on revitalizing the scalp environment at a cellular level and addressing the underlying medical triggers that force hair follicles into an early shedding phase.
                </p>
                <p>
                  Our diagnostic process begins with a comprehensive medical evaluation. Utilizing advanced trichoscopic analysis, we deeply examine the scalp microbiome and magnify the hair follicles to accurately diagnose the specific type of alopecia—whether it is Androgenetic Alopecia (pattern baldness), Telogen Effluvium (stress-induced shedding), or inflammatory conditions like severe Seborrheic Dermatitis. This precision diagnosis forms the foundation of a truly effective, customized treatment plan.
                </p>
                <h3 className="text-2xl font-medium text-foreground mt-8 mb-4">Advanced Regenerative Hair Therapies</h3>
                <p>
                  From targeted, evidence-based medical management using proven topical and oral therapies to state-of-the-art regenerative treatments, our holistic approach ensures sustainable hair growth. We specialize in advanced in-clinic procedures such as Growth Factor concentrates, PRP alternatives, and clinical microneedling. These procedures work by delivering potent signaling proteins and essential nutrients directly to the hair bulge, effectively waking up dormant follicles, prolonging the active growth phase, and significantly improving overall hair density and shaft thickness.
                </p>
                <p>
                  Beyond hair regrowth, we place a massive emphasis on foundational scalp health. By actively balancing the scalp microbiome and reducing chronic inflammation, we eliminate issues like severe dandruff and structural hair damage, ensuring that the new hair growing from your follicles is strong, resilient, and well-protected.
                </p>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-3xl font-light text-foreground mb-8">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div className="p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-xl font-medium text-foreground mb-3">How do dermatologists diagnose the root cause of hair loss?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    At SK|MD, we perform a trichoscopic scalp assessment alongside comprehensive blood investigations (checking iron panels, vitamin D, thyroid profiles, and hormonal markers) to distinguish between temporary shedding (telogen effluvium) and progressive genetic thinning (androgenetic alopecia).
                  </p>
                </div>
                <div className="p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-xl font-medium text-foreground mb-3">What are the most effective non-surgical treatments for hair thinning in Mumbai?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    We utilize dermatologist-guided medical therapies combined with advanced regenerative in-clinic procedures, including growth factor concentrates (GFC), platelet-rich plasma (PRP), scalp microneedling, and peptide mesotherapy to reactivate dormant hair follicles.
                  </p>
                </div>
                <div className="p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-xl font-medium text-foreground mb-3">Can severe hair loss be reversed without a hair transplant?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    If hair follicles are still active and miniaturized rather than completely fibrosed, medical therapies and regenerative treatments can significantly thicken hair density, stop excessive shedding, and restore coverage without surgical intervention.
                  </p>
                </div>
                <div className="p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-xl font-medium text-foreground mb-3">How soon can I expect new hair regrowth from trichology treatments?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    Hair grows in cycles. Most patients notice reduced shedding within 3 to 6 weeks, while visible regrowth, increased strand thickness, and scalp fullness typically become prominent between 3 to 6 months of consistent treatment.
                  </p>
                </div>
                <div className="p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-xl font-medium text-foreground mb-3">Does stress cause sudden, widespread hair fall?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    Yes. Significant emotional or physiological stress pushes large numbers of active follicles into the resting phase, triggering acute telogen effluvium 2 to 3 months after the stressful event. We provide integrated clinical care to accelerate recovery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
      <Footer />
    </main>
  );
}
