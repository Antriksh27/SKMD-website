import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Psychodermatology & Body Treatments Mumbai | Eczema, Psoriasis | SK|MD',
  description: 'Holistic skin and body treatments at SK|MD. Specialized care for eczema, psoriasis, vitiligo, and stress-induced skin conditions combining dermatology and mental well-being.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body',
  },
};

export default function MindBodyServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Mind-Skin Programme' }
  ];

  const conditions = [
    { title: "Skin Ageing", href: "/services/skin/skin-ageing", desc: "Comprehensive management of structural ageing influenced by accelerated collagen decline, hormonal shifts, and chronic stress." },
    { title: "Psoriasis", href: "/services/mind-body/psoriasis", desc: "Holistic, evidence-based medical treatment for this chronic immune-mediated condition, heavily influenced by systemic inflammation and stress." },
    { title: "Eczema", href: "/services/mind-body/eczema", desc: "Rigorous barrier-repair protocols and non-steroidal treatments for severe Atopic Dermatitis exacerbated by emotional triggers." },
    { title: "Urticaria", href: "/services/mind-body/urticaria", desc: "Advanced antihistamine protocols and nervous system regulation to calm unpredictable hives and intense histamine responses." },
    { title: "Skin Picking", href: "/services/mind-body/skin-picking", desc: "Deeply compassionate psychodermatological care combining lesion healing with habit-reversal techniques for Excoriation Disorder." },
    { title: "Vitiligo", href: "/services/mind-body/vitiligo", desc: "Medical stabilization and repigmentation therapies for autoimmune pigment loss, paired with crucial emotional support." },
    { title: "Menopause-Related Changes", href: "/services/mind-body/menopause-skin", desc: "Specialized dermatological care to navigate the sudden hormonal shifts affecting skin elasticity, extreme dryness, and adult acne." }
  ];

  const noticingList = [
    "Sudden, severe skin flare-ups—like hives or eczema—that directly correlate with periods of high psychological stress or anxiety?",
    "Chronic, widespread patches of psoriasis or vitiligo that fail to respond to standard dermatological creams alone?",
    "Overwhelming, compulsive urges to pick, scratch, or squeeze your skin (Excoriation Disorder), leading to permanent scarring and deep shame?",
    "Feeling trapped in an exhausting 'itch-scratch' cycle that severely disrupts your sleep and lowers your overall quality of life?"
  ];

  const approachList = [
    "Integrative Psychodermatology: We actively treat the bidirectional relationship between the brain and the skin, acknowledging that emotional trauma often manifests physically.",
    "Advanced Medical Dermatology: Utilizing prescription-grade therapies, biologics, and targeted topicals to aggressively heal open lesions and calm acute autoimmune responses.",
    "Nervous System Regulation: Equipping you with practical stress-management tools, habit-reversal techniques, and lifestyle strategies to stop the internal inflammatory cascade.",
    "A Safe, Non-Judgmental Space: Providing deeply empathetic care, empowering you to break compulsive cycles and reclaim both your confidence and your skin health."
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      {/* 1. HEADLINE */}
      <PageHero 
        title="Holistic Healing for Mind, Body, and Skin"
        subtitle="Integrative psychodermatology treatments for chronic skin conditions like eczema, psoriasis, and stress-related flare-ups."
        breadcrumbs={breadcrumbs}
      />

      {/* 1.5 INTRO TEXT */}
      <section className="py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-8">The Mind-Skin Connection. Compassionate Care. Comprehensive Healing.</h2>
          <div className="space-y-6 text-foreground/80 font-light text-lg leading-relaxed">
            <p>The connection between your mental well-being and your skin is not just a theory; it is a well-documented biological reality. Chronic psychological stress triggers the release of neuropeptides and cortisol, directly driving severe systemic inflammation and exacerbating chronic skin conditions.</p>
            <p>At SK|MD, we are the pioneers of the psychodermatology approach in Mumbai. We understand that treating complex, stress-reactive conditions like severe eczema, widespread psoriasis, vitiligo, and skin-picking disorders requires far more than a simple topical cream. We treat the patient as a whole.</p>
            <p>Our 8-Week Mind-Skin Programme integrates the highest standard of evidence-based medical dermatology with powerful stress-management strategies and nervous system regulation. This dual-pronged approach aggressively heals the physical skin barrier while providing the emotional tools necessary to prevent future flare-ups.</p>
          </div>
        </div>
      </section>

      {/* 2. ARE YOU NOTICING */}
      <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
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
            <div className="space-y-8 text-foreground/80 font-light text-lg leading-relaxed lg:pl-8">
              <h3 className="text-2xl font-light text-foreground mb-4">The Biological Connection</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3"><span className="text-accent">✦</span> Stress drives inflammation</li>
                <li className="flex items-center gap-3"><span className="text-accent">✦</span> Hormones shape immune response</li>
                <li className="flex items-center gap-3"><span className="text-accent">✦</span> Sleep restores barrier function</li>
              </ul>
              <p className="mt-8 pt-8 border-t border-accent/10">
                At SK|MD, patient care is practiced with an understanding of this Mind–Skin Axis. Every consultation considers inflammatory status, lifestyle patterns, stress exposure, hormonal context, and behavioural triggers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONCERNS GRID */}
      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light">Conditions We Treat</h2>
            <p className="text-foreground/60 mt-4 font-light text-sm tracking-widest uppercase">Targeted management through the Mind-Skin lens</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {conditions.map((item, idx) => (
              <Link key={idx} href={item.href} className="group p-8 bg-white border border-accent/10 rounded-tr-[40px] rounded-bl-[40px] rounded-tl-lg rounded-br-lg shadow-xl shadow-foreground/[0.02] hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-700 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-xl font-light text-foreground mb-4 group-hover:text-accent transition-colors tracking-tight">{item.title}</h3>
                  <p className="text-foreground/80 text-sm leading-relaxed mb-6 font-light line-clamp-3">{item.desc}</p>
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

      {/* 4. SK|MD APPROACH + PROGRAMME INTRO */}
      <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-3xl lg:text-4xl font-light">The SK|MD Approach</h2>
                <p className="text-foreground/80 font-light text-lg">
                  Psychodermatology is not an add-on service at SK|MD. It is the framework through which we practice. Because resilient skin begins with systemic balance.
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
            </div>
            
            <div className="p-10 lg:p-12 bg-pearl border border-accent/20 rounded-tl-[80px] rounded-br-[80px] rounded-tr-xl rounded-bl-xl shadow-2xl">
               <span className="text-accent uppercase tracking-widest text-xs font-bold mb-4 block">Specialised Intervention</span>
               <h3 className="text-3xl font-light mb-6">The SK|MD Mind–Skin Programme</h3>
               <p className="text-foreground/80 font-light text-lg mb-6 leading-relaxed">
                 A structured 8-week dermatology-led intervention for chronic, inflammatory and stress-exacerbated skin conditions.
               </p>
               <ul className="space-y-3 text-foreground/80 font-light mb-10">
                 <li>• Medical dermatology</li>
                 <li>• Nervous system regulation</li>
                 <li>• Hormone assessment</li>
                 <li>• Regenerative therapies & lifestyle restructuring</li>
               </ul>
               
               <p className="text-xs text-foreground/50 uppercase tracking-widest mb-6">* Participation is subject to clinical evaluation</p>
               
               <div className="flex flex-col sm:flex-row gap-4">
                 <Link href="/services/mind-body/programme" className="inline-block px-8 py-4 bg-foreground text-background text-center text-sm tracking-widest uppercase hover:bg-accent hover:text-white transition-colors duration-300">
                   View Details
                 </Link>
                 <Link href="/contact" className="inline-block px-8 py-4 bg-transparent border border-foreground text-foreground text-center text-sm tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors duration-300">
                   Book Evaluation
                 </Link>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SEO CONTENT & FAQS */}
      <section className="py-20 lg:py-32 bg-white relative border-t border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-4xl">
          <div className="space-y-12">
            {/* Detailed SEO Content */}
            <div>
              <h2 className="text-3xl font-light text-foreground mb-6">Pioneering Psychodermatology & Holistic Healing in Mumbai</h2>
              <div className="space-y-6 text-foreground/80 font-light leading-relaxed">
                <p>
                  The connection between your mental well-being and your skin is undeniable and biologically hardwired. The brain and the skin develop from the exact same embryonic tissue (the ectoderm) and remain intimately connected through a complex network of nerves and chemical messengers. When you experience psychological stress, anxiety, or emotional trauma, your brain signals the immediate release of cortisol and neuropeptides directly into your skin. This instantly triggers severe inflammation, impairs the skin's ability to heal, and exacerbates chronic skin conditions.
                </p>
                <p>
                  At SK|MD, we are pioneering the psychodermatology approach in Mumbai. We treat the patient as a whole rather than just addressing the superficial symptoms. For patients suffering from chronic, stress-exacerbated conditions like severe eczema, widespread psoriasis, vitiligo, chronic urticaria (hives), and compulsive skin-picking disorders, a standard dermatological cream is rarely enough. The stress causes a skin flare-up, and the visible skin flare-up causes immense social anxiety and further stress, trapping you in a devastating cycle.
                </p>
                <h3 className="text-2xl font-medium text-foreground mt-8 mb-4">The SK|MD Inside-Out Approach</h3>
                <p>
                  We provide specialized, highly empathetic care designed to break this cycle. Our dual-pronged approach simultaneously addresses the physical skin barrier and the nervous system. Medically, we utilize advanced, prescription-grade dermatology to aggressively calm physical inflammation, heal open lesions, and stabilize autoimmune responses. We provide the highest standard of evidence-based medical care to ensure your skin receives exactly what it needs to repair itself.
                </p>
                <p>
                  Simultaneously, we integrate powerful psychodermatological interventions. By combining our medical treatments with stress-management strategies, nervous system regulation techniques, and targeted lifestyle modifications, we help you calm your body's internal fight-or-flight response. This holistic methodology not only achieves clearer skin but also builds deep emotional resilience, empowering you to maintain long-term stability and reclaim your confidence.
                </p>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-3xl font-light text-foreground mb-8">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <div className="p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-xl font-medium text-foreground mb-3">What exactly is Psychodermatology?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    Psychodermatology is a specialized field that addresses the deep interaction between the mind and the skin. It recognizes that psychological stress can cause skin diseases (like hives or eczema flares), and conversely, severe skin diseases can cause intense psychological stress. We treat both simultaneously.
                  </p>
                </div>
                <div className="p-6 bg-pearl rounded-lg border border-accent/10">
                  <h3 className="text-xl font-medium text-foreground mb-3">How do you treat stress-induced hives or eczema?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed">
                    We combine medical-grade soothing topicals, antihistamines, and barrier-repair routines with extensive guidance on identifying your unique emotional and environmental triggers. We also incorporate stress reduction techniques to break the cycle of chronic inflammation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
