import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Dermatology Services Mumbai | Skin, Hair & Psychodermatology | SK|MD Clinic',
  description: 'Expert dermatology services in Juhu, Mumbai. Skin treatments, hair restoration, and psychodermatology by Dr. Shrea Kapoor (MD, Harvard-trained).',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services',
  },
};

export default function ServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services' }
  ];

  const categories = [
    {
      title: "Skin",
      href: "/services/skin",
      desc: "Expert management of acne, pigmentation, dark circles, open pores, skin ageing, and more — delivering lasting clinical results.",
      label: "CLIENT TO REPLACE — Skin category background image"
    },
    {
      title: "Hair",
      href: "/services/hair",
      desc: "Dermatologist-led hair loss diagnosis, trichoscopic scalp assessment, and advanced regenerative treatments including PRP and mesotherapy.",
      label: "CLIENT TO REPLACE — Hair category background image"
    },
    {
      title: "Mind-Skin",
      href: "/services/mind-skin",
      desc: "Psychodermatological care for stress-triggered and emotionally driven skin conditions — the SK|MD Inside-Out approach.",
      label: "CLIENT TO REPLACE — Mind-Skin background image"
    }
  ];

  const faqs = [
    {
      question: "What services does SK|MD Clinic offer in Mumbai?",
      answer: "SK|MD Clinic in Juhu, Mumbai offers comprehensive clinical dermatology, evidence-based aesthetic procedures, trichology (hair restoration), and specialized psychodermatology. Led by Dr. Shrea Kapoor (MD, Harvard-trained), our services address acne, pigmentation, hair thinning, chronic skin diseases, and stress-related dermatological conditions."
    },
    {
      question: "How does SK|MD differ from a typical commercial skin clinic?",
      answer: "Unlike commercial medi-spas that promote generic packages, SK|MD operates on a strict medical-first philosophy. Every patient receives a comprehensive root-cause evaluation by a board-certified dermatologist, honest recommendations with no unnecessary treatments, and barrier-safe, customized care plans."
    },
    {
      question: "Can I consult Dr. Shrea Kapoor for combined skin, hair, and stress concerns?",
      answer: "Yes. Through our integrative \"Inside-Out\" approach, we evaluate how internal factors—such as chronic stress, nutritional deficits, and hormonal imbalances—impact your skin and scalp health simultaneously, providing holistic treatment under one roof."
    },
    {
      question: "Are dermatology treatments at SK|MD safe for Indian skin tones?",
      answer: "Yes. Indian skin (Fitzpatrick types III to V) is particularly prone to post-inflammatory hyperpigmentation (PIH) and scarring when treated aggressively. All treatments, chemical peels, and laser technologies at SK|MD are calibrated specifically to ensure maximum safety and efficacy on melanin-rich skin."
    },
    {
      question: "How do I book a consultation at SK|MD Clinic?",
      answer: "You can schedule a consultation with Dr. Shrea Kapoor by using our online appointment portal, calling the clinic directly, or messaging our reception via WhatsApp. Both in-clinic consultations in Juhu, Mumbai and remote tele-dermatology sessions are available."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar1 />
      
      <PageHero 
        title="Our Services"
        subtitle="A bespoke integration of clinical dermatology, aesthetic science, and psychodermatological care."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <Link key={idx} href={cat.href} className="group relative aspect-[3/4.5] overflow-hidden rounded-t-full flex flex-col justify-end p-10 bg-foreground/5 shadow-2xl shadow-foreground/5 border border-accent/10">
                <div className="absolute inset-0 bg-accent/5" />
                <div className="absolute inset-0 flex items-center justify-center p-4 text-center text-foreground/20 text-[10px] font-bold uppercase tracking-widest z-0 border-2 border-dashed border-accent/10 m-6 rounded-t-full">
                  {cat.label}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent z-10" />
                
                <div className="relative z-20 space-y-6 translate-y-6 group-hover:translate-y-0 transition-transform duration-700 ease-[0.22, 1, 0.36, 1]">
                  <div className="w-10 h-[1px] bg-accent" />
                  <h3 className="text-4xl font-light text-foreground">{cat.title}</h3>
                  <p className="text-foreground/70 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 font-light">
                    {cat.desc}
                  </p>
                  <div className="pt-2 flex items-center gap-3 text-accent text-[11px] font-bold uppercase tracking-[0.25em]">
                    Explore Treatments <span className="text-lg leading-none mt-[-2px] group-hover:translate-x-2 transition-transform duration-500">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-7xl text-center space-y-16">
          <h2 className="text-3xl md:text-5xl font-light">The SK|MD Difference</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <h3 className="text-accent text-[11px] font-bold uppercase tracking-[0.2em]">In-Depth Diagnosis</h3>
              <p className="text-background/60 font-light leading-relaxed">We evaluate what's driving the condition, not just what's visible.</p>
            </div>
            <div className="space-y-4 md:border-l md:border-background/10 md:pl-12">
              <h3 className="text-accent text-[11px] font-bold uppercase tracking-[0.2em]">No Unnecessary Treatments</h3>
              <p className="text-background/60 font-light leading-relaxed">Honest guidance. You'll never be recommended a treatment you don't need.</p>
            </div>
            <div className="space-y-4 md:border-l md:border-background/10 md:pl-12">
              <h3 className="text-accent text-[11px] font-bold uppercase tracking-[0.2em]">Inside-Out Approach</h3>
              <p className="text-background/60 font-light leading-relaxed">Stress, nutrition, and lifestyle are first-line considerations in every plan.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 lg:py-32 bg-white relative border-t border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-4xl">
          <h2 className="text-3xl font-light text-foreground mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-pearl rounded-lg border border-accent/10">
                <h3 className="text-xl font-medium text-foreground mb-3">{faq.question}</h3>
                <p className="text-foreground/80 font-light leading-relaxed">{faq.answer}</p>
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
