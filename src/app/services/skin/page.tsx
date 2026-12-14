import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Advanced Skin Treatments in Mumbai | Acne, Pigmentation & Anti-Aging | SK|MD',
  description: 'Discover evidence-based skin treatments at SK|MD in Juhu, Mumbai. Expert dermatological care for acne, scars, pigmentation, open pores, and skin aging. Book your consultation today.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin',
  },
};

export default function SkinServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Skin' }
  ];

  const conditions = [
    { title: "Acne", href: "/services/skin/acne", desc: "Comprehensive treatments for stubborn hormonal acne, deep cystic breakouts, and persistent inflammation to restore clear, blemish-free skin." },
    { title: "Acne Scars", href: "/services/skin/acne-scars", desc: "Advanced scar revision therapies including microneedling, subcision, and laser resurfacing to dramatically smooth atrophic scars and uneven skin texture." },
    { title: "Dull Skin & Pigmentation", href: "/services/skin/pigmentation", desc: "Targeted depigmenting regimens, medical-grade chemical peels, and clinical exfoliation treatments specifically designed to safely fade melasma, sun spots, and stubborn dark patches." },
    { title: "Dark Circles", href: "/services/skin/dark-circles", desc: "Specialized periocular treatments utilizing gentle peels, mesotherapy, and strategic volume restoration to diminish shadows and structural under-eye hollowing." },
    { title: "Open Pores", href: "/services/skin/open-pores", desc: "Collagen-stimulating procedures and sebum-regulating chemical peels designed to tighten enlarged pores, control oil, and refine overall facial texture." },
    { title: "Chemical Peels", href: "/services/skin/chemical-peels", desc: "Medical-grade superficial and medium peeling protocols calibrated for Indian skin to lift dark spots, clear acne, and restore glow." },
    { title: "Keratosis Pilaris ('Strawberry Skin')", href: "/services/skin/keratosis-pilaris", desc: "Gentle chemical exfoliation and laser smoothing protocols to eliminate rough, bumpy arm and leg texture." },
    { title: "Skin Tightening & Aging", href: "/services/skin/skin-tightening", desc: "Non-surgical energy-based devices and bio-remodeling treatments that actively rebuild lost collagen." },
    { title: "Other Concerns We Treat", href: "/services/skin/other-concerns", desc: "Comprehensive, evidence-based dermatological solutions for corns, warts, skin tags, milia, sun spots, moles, keloids, and molluscum." }
  ];

  const noticingList = [
    "Stubborn hormonal breakouts and deep cystic acne that fail to respond to over-the-counter drying lotions?",
    "Persistent hyperpigmentation, stubborn melasma patches, or deep under-eye dark circles that make you look constantly fatigued?",
    "Visibly enlarged open pores, rough skin texture, and a loss of that natural, youthful glow?",
    "Accelerated signs of skin aging, including fine lines, crow's feet, and early volume loss or sagging along the jawline?"
  ];

  const approachList = [
    "Comprehensive Clinical Evaluation: We evaluate hormonal imbalances, dietary triggers, and lifestyle stress before prescribing any acne or pigmentation treatment.",
    "Synergistic Clinical Therapies: We combine targeted medical prescriptions with advanced aesthetic procedures like collagen-stimulating microneedling and specific chemical peels.",
    "Proactive Anti-Aging: Utilizing neuromodulators and bio-remodeling to gracefully restore skin structure without artificial 'frozen' results.",
    "Barrier-First Philosophy: Ensuring your skin's protective lipid barrier is deeply hydrated and repaired to prevent future inflammation and sensitivity."
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the first step in diagnosing skin conditions at SK|MD?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Every patient undergoes an in-depth clinical consultation where we analyze skin barrier integrity, sebum levels, lifestyle triggers, and medical history. We focus on diagnosing what drives the condition beneath the surface rather than simply treating superficial symptoms."
        }
      },
      {
        "@type": "Question",
        "name": "How long does it take to see visible results from dermatological skin treatments?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While medical exfoliation and soothing facials offer immediate radiance, deep structural improvements (such as cystic acne resolution, melasma fading, and collagen remodeling) typically take 4 to 8 weeks in alignment with the natural epidermal renewal cycle."
        }
      },
      {
        "@type": "Question",
        "name": "Are in-clinic skin treatments painful, and is there any downtime?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Most clinical treatments at SK|MD involve minimal to zero downtime. For procedures like microneedling or subcision, we apply medical-grade topical anesthesia to ensure patient comfort, allowing you to return to normal daily activities within 24 to 48 hours."
        }
      },
      {
        "@type": "Question",
        "name": "Can I undergo skin treatments if I have extremely sensitive or reactive skin?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We prioritize skin barrier rehabilitation first. For sensitive, compromised, or rosacea-prone skin, we select gentle, anti-inflammatory active formulations and low-trauma clinical therapies to heal the barrier before addressing pigment or texture."
        }
      },
      {
        "@type": "Question",
        "name": "How do I maintain my skin results after completing in-clinic procedures?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Your dermatologist will prescribe a streamlined, medical-grade home skincare routine tailored to your skin tolerance. This includes barrier-strengthening moisturizers, targeted antioxidants, active repair serums, and broad-spectrum sun protection."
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
        title="Clear, Healthy Skin Starts Here"
        subtitle="Personalized, science-backed treatments for acne, pigmentation, dark circles, and aging, designed for real, lasting results."
        breadcrumbs={breadcrumbs}
      />

      {/* 1.5 INTRO TEXT */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-6 sm:mb-8">Expert Dermatologist in Mumbai. Science-Backed Skin Rejuvenation.</h2>
          <div className="space-y-5 sm:space-y-6 text-foreground/80 font-light text-base sm:text-lg leading-relaxed">
            <p>Your skin is the body's largest living organ, highly responsive to internal hormonal shifts, environmental pollution, and daily psychological stress. Achieving a flawless complexion requires far more than a generic skincare routine.</p>
            <p>At SK|MD, Dr. Shrea Kapoor practices precision clinical dermatology, moving beyond fleeting beauty trends to deliver medically proven, structural changes to your skin. Whether you require aggressive intervention for severe cystic acne, specialized depigmenting protocols for stubborn melasma, or non-surgical skin tightening, our customized approach ensures deep, cellular-level restoration.</p>
            <p>We combine the highest standards of medical ethics with cutting-edge aesthetic technology, offering comprehensive consultations and advanced procedures right here in Mumbai.</p>
          </div>
        </div>
      </section>

      {/* 2. ARE YOU NOTICING */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto lg:max-w-none rounded-tr-[56px] rounded-bl-[56px] sm:rounded-tr-[100px] sm:rounded-bl-[100px] rounded-tl-xl rounded-br-xl overflow-hidden bg-accent/5 shadow-2xl">
              {/* Placeholder for Dr SK treating image */}
              <Image 
                src="/Screenshot 2026-01-16 at 10_02_06 AM.avif"
                alt="Dr. Shrea Kapoor Treatment"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
                style={{ objectPosition: 'center 30%' }}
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
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {conditions.map((item, idx) => (
              <Link key={idx} href={item.href} className="group p-6 sm:p-8 lg:p-10 bg-white border border-accent/10 rounded-tr-[36px] rounded-bl-[36px] sm:rounded-tr-[60px] sm:rounded-bl-[60px] rounded-tl-lg rounded-br-lg shadow-2xl shadow-foreground/[0.02] hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-700 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl sm:text-2xl font-light text-foreground mb-3 sm:mb-4 group-hover:text-accent transition-colors uppercase tracking-tight">{item.title}</h3>
                  <p className="text-foreground/90 text-sm leading-relaxed mb-6 sm:mb-8 font-light">{item.desc}</p>
                </div>
                <div className="flex items-center gap-2 text-accent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-all duration-500 translate-y-0 lg:translate-y-2 lg:group-hover:translate-y-0 text-xs sm:text-sm tracking-widest uppercase">
                  <span>Explore</span>
                  <span className="text-lg leading-none">→</span>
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
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl italic text-accent leading-tight">
                  "Your skin is a mirror to your internal health."
                </h2>
                <p className="uppercase tracking-[0.2em] text-xs sm:text-sm font-bold">Dr Shrea Kapoor</p>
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
                <h3 className="text-lg sm:text-xl font-light mb-2">Not sure what your skin needs?</h3>
                <p className="text-foreground/80 text-sm sm:text-base font-light mb-5 sm:mb-6">Book a consultation and get a personalized plan.</p>
                <Link href="/contact" className="inline-block w-full sm:w-auto text-center px-8 py-4 bg-foreground text-background text-xs sm:text-sm tracking-widest uppercase hover:bg-accent hover:text-white transition-colors duration-300">
                  Book Consultation
                </Link>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative aspect-square w-full max-w-md mx-auto lg:max-w-none rounded-full overflow-hidden bg-accent/5 shadow-2xl border border-accent/10">
              <Image
                src="/IMG_9606.jpg"
                alt="Dr. Shrea Kapoor with clinical dermatology devices at SK|MD Clinic"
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
              <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-5 sm:mb-6">Advanced Clinical Dermatology & Aesthetic Skin Care in Mumbai</h2>
              <div className="space-y-5 sm:space-y-6 text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                <p>
                  Living in a bustling, humid city like Mumbai exposes your skin to a unique set of challenges, from intense UV radiation and extreme pollution to lifestyle-induced stress. These environmental aggressors constantly compromise the skin's protective lipid barrier, leading to a cascade of inflammatory issues. Over-the-counter products often provide only temporary, superficial relief. However, addressing persistent, complex issues like cystic acne, deep dermal pigmentation, and early signs of structural aging requires a much deeper clinical approach.
                </p>
                <p>
                  At SK|MD, we bridge the gap between traditional medical dermatology and advanced aesthetic science. Led by Dr. Shrea Kapoor, our practice is fundamentally built on the belief that healthy skin starts from within. We don't just treat the visible symptoms; we rigorously investigate the underlying physiological triggers. Whether your concerns are driven by hormonal imbalances, genetic predispositions, dietary intolerances, or chronic psychological stress, our diagnostic process ensures that no stone is left unturned.
                </p>
                <h3 className="text-xl sm:text-2xl font-medium text-foreground mt-6 sm:mt-8 mb-3 sm:mb-4">Our Comprehensive Treatment Modalities</h3>
                <p>
                  Our treatment protocols are entirely customized, utilizing a synergistic blend of prescription medical therapies and state-of-the-art in-clinic procedures. We specialize in non-surgical interventions that prioritize skin health and natural results. For acne and textural concerns, we employ advanced chemical peels, targeted extractions, and collagen-stimulating microneedling. For pigmentation and melasma, we utilize medical-grade chemical peels, gentle clinical exfoliation treatments, and targeted depigmenting regimens that safely lift excess melanin without triggering rebound inflammation.
                </p>
                <p>
                  Furthermore, our anti-aging philosophy focuses on proactive "prejuvenation." By strategically utilizing neuromodulators, bio-remodeling agents, and dermal fillers, we focus on rebuilding the skin's structural integrity, replenishing lost collagen and elastin, so you can age gracefully, maintaining a firm, vibrant, and incredibly natural appearance through every decade of life.
                </p>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-6 sm:mb-8">Frequently Asked Questions</h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">What is the first step in diagnosing skin conditions at SK|MD?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    Every patient undergoes an in-depth clinical consultation where we analyze skin barrier integrity, sebum levels, lifestyle triggers, and medical history. We focus on diagnosing what drives the condition beneath the surface rather than simply treating superficial symptoms.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">How long does it take to see visible results from dermatological skin treatments?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    While medical exfoliation and soothing facials offer immediate radiance, deep structural improvements (such as cystic acne resolution, melasma fading, and collagen remodeling) typically take 4 to 8 weeks in alignment with the natural epidermal renewal cycle.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">Are in-clinic skin treatments painful, and is there any downtime?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    Most clinical treatments at SK|MD involve minimal to zero downtime. For procedures like microneedling or subcision, we apply medical-grade topical anesthesia to ensure patient comfort, allowing you to return to normal daily activities within 24 to 48 hours.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">Can I undergo skin treatments if I have extremely sensitive or reactive skin?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    Absolutely. We prioritize skin barrier rehabilitation first. For sensitive, compromised, or rosacea-prone skin, we select gentle, anti-inflammatory active formulations and low-trauma clinical therapies to heal the barrier before addressing pigment or texture.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">How do I maintain my skin results after completing in-clinic procedures?</h3>
                  <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">
                    Your dermatologist will prescribe a streamlined, medical-grade home skincare routine tailored to your skin tolerance. This includes barrier-strengthening moisturizers, targeted antioxidants, active repair serums, and broad-spectrum sun protection.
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
