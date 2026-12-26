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
    { title: "Hair Fall & Hair Breakage", href: "/services/hair/hair-fall", desc: "Targeted medical and regenerative protocols to arrest acute shedding, correct underlying nutritional or hormonal deficiencies, and anchor fragile roots." },
    { title: "Hair Loss & Balding", href: "/services/hair/hair-loss", desc: "Comprehensive diagnostic and regenerative therapies to halt progressive thinning, stimulate dormant follicles, and treat pattern baldness." },
    { title: "Dandruff & Scalp Health", href: "/services/hair/dandruff", desc: "Expert medical management to eradicate persistent flaking, soothe severe itching, and balance the scalp microbiome for long-term health." },
    { title: "Damaged Hair & Structural Weakening", href: "/services/hair/damaged-hair", desc: "Advanced peptide and restructuring treatments to repair cuticular damage, stop breakage, and restore the natural moisture-protein balance." },
    { title: "Premature Hair Greying", href: "/services/hair/hair-greying", desc: "Evidence-based clinical management and micronutrient repletion to slow down follicular greying and support pigment health." },
    { title: "Laser Hair Reduction", href: "/services/hair/laser-hair-reduction", desc: "US-FDA approved, painless laser technology for permanent reduction of unwanted facial and body hair safely calibrated for Indian skin." },
    { title: "Other Concerns We Treat", href: "/services/hair/other-concerns", desc: "Targeted clinical care for alopecia areata (patchy hair loss), scalp psoriasis, folliculitis, traction alopecia, and localized hair thinning." }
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
        subtitle="Clinically proven treatments for hair loss, dandruff, and scalp health, because healthy hair begins at the roots."
        breadcrumbs={breadcrumbs}
      />

      {/* 1.5 INTRO TEXT */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-6 sm:mb-8">Advanced Hair Restoration. Clinical Precision. Sustainable Growth.</h2>
          <div className="space-y-5 sm:space-y-6 text-foreground/80 font-light text-base sm:text-lg leading-relaxed">
            <p>Hair thinning and chronic scalp conditions are rarely isolated issues; they are almost always a biological reflection of internal imbalances, hormonal shifts, nutritional deficiencies, or severe psychological stress. Resolving these issues requires an expert medical diagnosis, not just cosmetic hair serums.</p>
            <p>At SK|MD, we practice evidence-based trichology. We do not rely on generic hair vitamins or temporary cover-ups. Instead, we focus on revitalizing the cellular environment of your scalp. By addressing the precise underlying medical triggers, we can successfully force hair follicles out of their shedding phase and back into an active growth phase.</p>
            <p>From targeted, non-surgical regenerative therapies for pattern baldness to specialized protocols for severe Seborrheic Dermatitis and structural hair damage, our holistic approach ensures long-term hair density and a deeply healthy scalp.</p>
          </div>
        </div>
      </section>

      {/* 2. ARE YOU NOTICING */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-tr-[56px] rounded-bl-[56px] sm:rounded-tr-[100px] sm:rounded-bl-[100px] rounded-tl-xl rounded-br-xl overflow-hidden bg-accent/5 shadow-2xl border border-accent/10 group">
              <Image
                src="/scalp-treatment-clinic.png"
                alt="Scalp Treatment at SKMD Clinic - Dr. Shrea Kapoor"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-[0.22, 1, 0.36, 1]"
                style={{ objectPosition: "center 20%" }}
                priority
              />
            </div>
            <div className="bg-white p-6 sm:p-10 lg:p-16 rounded-tl-[40px] rounded-br-[40px] sm:rounded-tl-[80px] sm:rounded-br-[80px] rounded-tr-xl rounded-bl-xl shadow-2xl shadow-foreground/[0.03] border border-accent/10">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light mb-6 sm:mb-8">Are you noticing…</h2>
              <ul className="space-y-5 sm:space-y-6">
                {noticingList.map((symptom, idx) => (
                  <li key={idx} className="flex gap-3.5 sm:gap-4 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0 shadow-[0_0_8px_rgba(143,169,133,0.5)]" />
                    <span className="text-foreground/90 font-light text-base sm:text-lg lg:text-xl leading-relaxed">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONCERNS GRID */}
      <section className="py-14 sm:py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative z-10">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-foreground">Our Focus Areas</h2>
            <p className="text-foreground/60 mt-3 font-light text-xs sm:text-sm tracking-widest uppercase">Explore targeted medical &amp; regenerative treatments</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {conditions.map((item, idx) => (
              <Link key={idx} href={item.href} className="group p-6 sm:p-8 lg:p-10 bg-accent text-white border border-white/15 rounded-tr-[36px] rounded-bl-[36px] sm:rounded-tr-[60px] sm:rounded-bl-[60px] rounded-tl-lg rounded-br-lg shadow-xl shadow-accent/15 hover:bg-[#7D9773] hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/25 transition-all duration-500 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl sm:text-2xl font-light text-white mb-3 sm:mb-4 transition-colors tracking-tight">{item.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed mb-6 sm:mb-8 font-light">{item.desc}</p>
                </div>
                <div className="flex items-center gap-2 text-white opacity-100 lg:opacity-85 lg:group-hover:opacity-100 transition-all duration-500 text-xs sm:text-sm tracking-widest uppercase font-medium">
                  <span>Explore</span>
                  <span className="text-lg leading-none group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SK|MD APPROACH + CTA */}
      <section className="py-14 sm:py-20 lg:py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-8 sm:space-y-12">
              <div className="space-y-4 sm:space-y-6">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light">The Mindful Dermatology Approach</h2>
                <p className="text-foreground/80 font-light text-base sm:text-lg">
                  Effective treatment requires early diagnosis and structured medical intervention. We treat the scalp scientifically, and the individual thoughtfully.
                </p>
              </div>

              <ul className="space-y-5 sm:space-y-6">
                {approachList.map((point, idx) => (
                  <li key={idx} className="flex gap-3.5 sm:gap-4 items-start">
                    <span className="text-accent text-lg sm:text-xl mt-0.5 shrink-0">✦</span>
                    <span className="text-foreground/90 font-light text-base sm:text-lg leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="p-6 sm:p-8 bg-pearl border border-accent/20 rounded-tr-[32px] rounded-bl-[32px] sm:rounded-tr-[40px] sm:rounded-bl-[40px] rounded-tl-lg rounded-br-lg mt-6 sm:mt-8">
                <h3 className="text-lg sm:text-xl font-light mb-2">Early evaluation allows better preservation</h3>
                <p className="text-foreground/80 text-sm sm:text-base font-light mb-5 sm:mb-6">Stronger regrowth and sustained results begin here.</p>
                <Link href="/contact" className="inline-block w-full sm:w-auto text-center px-8 py-4 bg-foreground text-background text-xs sm:text-sm tracking-widest uppercase hover:bg-accent hover:text-white transition-colors duration-300">
                  Schedule Your Consultation
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative aspect-square w-full max-w-md mx-auto lg:max-w-none rounded-full overflow-hidden bg-accent/5 shadow-2xl border border-accent/10">
              <Image
                src="/hair-growth-restoration.png"
                alt="The Mindful Dermatology Approach to Hair Health"
                fill
                className="object-cover object-center transition-transform duration-1000 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. SEO CONTENT & FAQS */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white relative border-t border-accent/10">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 max-w-4xl">
          <div className="space-y-10 sm:space-y-12">
            {/* Detailed SEO Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-5 sm:mb-6">Evidence-Based Hair Restoration & Scalp Health in Mumbai</h2>
              <div className="space-y-5 sm:space-y-6 text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                <p>
                  Hair thinning, excessive shedding, and persistent scalp issues are rarely localized problems; they are almost always a reflection of internal imbalances, nutritional deficiencies, hormonal shifts, or high stress levels. At SK|MD, we understand the profound emotional and psychological impact of hair loss. We do not rely on generic hair vitamins or temporary cosmetic cover-ups. Instead, we focus on revitalizing the scalp environment at a cellular level and addressing the underlying medical triggers that force hair follicles into an early shedding phase.
                </p>
                <p>
                  Our diagnostic process begins with a comprehensive medical evaluation. Utilizing advanced trichoscopic analysis, we deeply examine the scalp microbiome and magnify the hair follicles to accurately diagnose the specific type of alopecia, whether it is Androgenetic Alopecia (pattern baldness), Telogen Effluvium (stress-induced shedding), or inflammatory conditions like severe Seborrheic Dermatitis. This precision diagnosis forms the foundation of a truly effective, customized treatment plan.
                </p>
                <h3 className="text-xl sm:text-2xl font-medium text-foreground mt-6 sm:mt-8 mb-3 sm:mb-4">Advanced Regenerative Hair Therapies</h3>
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
              <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-6 sm:mb-8">Frequently Asked Questions</h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">How do dermatologists diagnose the root cause of hair loss?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    At SK|MD, we perform a trichoscopic scalp assessment alongside comprehensive blood investigations (checking iron panels, vitamin D, thyroid profiles, and hormonal markers) to distinguish between temporary shedding (telogen effluvium) and progressive genetic thinning (androgenetic alopecia).
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">What are the most effective non-surgical treatments for hair thinning in Mumbai?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    We utilize dermatologist-guided medical therapies combined with advanced regenerative in-clinic procedures, including growth factor concentrates (GFC), platelet-rich plasma (PRP), scalp microneedling, and peptide mesotherapy to reactivate dormant hair follicles.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">Can severe hair loss be reversed without a hair transplant?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    If hair follicles are still active and miniaturized rather than completely fibrosed, medical therapies and regenerative treatments can significantly thicken hair density, stop excessive shedding, and restore coverage without surgical intervention.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">How soon can I expect new hair regrowth from trichology treatments?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    Hair grows in cycles. Most patients notice reduced shedding within 3 to 6 weeks, while visible regrowth, increased strand thickness, and scalp fullness typically become prominent between 3 to 6 months of consistent treatment.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">Does stress cause sudden, widespread hair fall?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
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
