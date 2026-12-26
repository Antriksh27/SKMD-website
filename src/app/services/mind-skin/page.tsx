import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import MindSkinAxisDiagram from '@/components/MindSkinAxisDiagram';
import { InstagramVideoSection } from '@/components/ui/InstagramEmbed';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Where Mind and Skin Connect | Psychodermatology | SK|MD Clinic Mumbai',
  description: 'Your skin reflects more than what is visible on the surface. Discover our integrative approach to acne, eczema, psoriasis, hair fall, and stress-related skin conditions.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-skin',
  },
};

export default function MindSkinServicesPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Mind-Skin' }
  ];

  const conditions = [
    { 
      title: "Acne", 
      href: "/services/skin/acne", 
      desc: "Stress-induced cortisol triggers androgen surges and sebaceous hyperactivity, exacerbating inflammatory breakouts and hormonal congestion." 
    },
    { 
      title: "Psoriasis", 
      href: "/services/mind-skin/psoriasis", 
      desc: "Chronic immune-mediated condition heavily influenced by systemic inflammation, acute life stressors, and emotional exhaustion." 
    },
    { 
      title: "Eczema (Atopic Dermatitis)", 
      href: "/services/mind-skin/eczema", 
      desc: "Nervous system sensitivity drives the exhausting itch-scratch cycle, barrier breakdown, and heightened hyper-reactivity." 
    },
    { 
      title: "Chronic Urticaria (Hives)", 
      href: "/services/mind-skin/urticaria", 
      desc: "Unpredictable wheals and mast cell histamine release triggered or amplified by autonomic nervous system activation." 
    },
    { 
      title: "Rosacea", 
      href: "/services/skin/other-concerns", 
      desc: "Neurovascular reactivity where emotional anxiety, social tension, flushing, and heat trigger intense facial vascular sensitivity." 
    },
    { 
      title: "Hair Fall", 
      href: "/services/hair/hair-fall", 
      desc: "Acute or prolonged stress shocks hair follicles into premature shedding (telogen effluvium), compounding emotional distress." 
    },
    { 
      title: "Skin Picking (Dermatillomania)", 
      href: "/services/mind-skin/skin-picking", 
      desc: "Compassionate psychodermatological care combining lesion healing with habit-reversal techniques for excoriation disorder." 
    },
    { 
      title: "Chronic Itch", 
      href: "/services/mind-skin/eczema", 
      desc: "Neurogenic sensory hypersensitivity where emotional tension amplifies pruritus perception, disrupting restorative sleep." 
    },
    { 
      title: "Hyperhidrosis (Excessive Sweating)", 
      href: "/services/skin/other-concerns", 
      desc: "Overactive sympathetic nervous signaling triggered by social pressure, performance anxiety, and autonomic arousal." 
    },
    { 
      title: "Vitiligo", 
      badge: "Psychological impact & stress associations",
      href: "/services/mind-skin/vitiligo", 
      desc: "Autoimmune pigment loss linked with systemic oxidative stress, accompanied by critical emotional support for quality-of-life recovery." 
    }
  ];

  const noticingList = [
    "Sudden, severe skin flare-ups (like hives, acne, or eczema) that directly correlate with periods of high psychological stress or anxiety?",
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

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is psychodermatology and how does it work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Psychodermatology is a subspecialty addressing the bidirectional relationship between the brain and the skin. Because both organs develop from the same embryonic tissue (the ectoderm), psychological stress releases cortisol and neuro-inflammatory chemicals that directly exacerbate skin disorders like eczema, acne, psoriasis, and hives."
        }
      },
      {
        "@type": "Question",
        "name": "Who should visit a psychodermatologist in Mumbai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Patients with chronic, stubborn skin conditions that flare during stressful periods, individuals experiencing social anxiety or depression due to visible skin changes, and those dealing with compulsive skin-picking or hair-pulling disorders benefit significantly from psychodermatology."
        }
      },
      {
        "@type": "Question",
        "name": "Does psychodermatology replace standard medical dermatology?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Psychodermatology works in synergy with medical dermatology. We prescribe evidence-based topical and oral medications to resolve physical skin lesions while simultaneously using stress-regulation strategies to prevent recurring flare-ups."
        }
      },
      {
        "@type": "Question",
        "name": "What methods are used to calm stress-induced skin flares?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We combine clinical anti-inflammatory prescriptions with autonomic nervous system regulation, mindfulness-based habit reversal, sleep hygiene optimization, and cognitive reframing techniques designed to lower systemic stress hormones."
        }
      },
      {
        "@type": "Question",
        "name": "What qualifications does Dr. Shrea Kapoor have in psychodermatology?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Dr. Shrea Kapoor is a board-certified MD Dermatologist who received specialized advanced training in Psychodermatology from Harvard Medical School affiliates, making her one of the few practitioners in India pioneering this field."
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
        title="Where Mind and Skin Connect"
        subtitle="Your skin reflects more than what is visible on the surface. Understanding the Mind–Skin Axis with integrative medical dermatology."
        breadcrumbs={breadcrumbs}
      />

      {/* 2. WHERE MIND AND SKIN CONNECT - EDITORIAL NARRATIVE */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent/10 text-accent text-xs uppercase tracking-[0.2em] font-semibold mb-5 sm:mb-6">
              Holistic Dermatology
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6 sm:mb-8 tracking-tight leading-tight">
              Your skin reflects more than what is visible on the surface.
            </h2>
            
            <div className="space-y-5 sm:space-y-6 text-foreground/85 font-light text-base md:text-lg leading-relaxed">
              <p>
                For many people, factors such as <strong className="font-normal text-foreground">stress, sleep, emotions, hormonal changes and lifestyle</strong> can influence the way certain skin conditions behave. Likewise, living with a chronic skin condition can have a significant impact on confidence, relationships and emotional wellbeing.
              </p>
              <p>
                At SKMD Clinic, we recognise that healthy skin is often about more than treating the surface. Alongside medical dermatology, we take time to understand the broader picture, because every person's story is different.
              </p>
              <div className="p-5 sm:p-6 md:p-8 bg-pearl/60 border-l-4 border-accent rounded-r-2xl my-5 sm:my-6">
                <p className="text-base sm:text-lg md:text-xl text-foreground font-light italic">
                  &ldquo;Whether stress is contributing to your skin, or your skin condition is affecting your quality of life, our approach is to care for both.&rdquo;
                </p>
                <span className="block mt-2 text-xs uppercase tracking-widest text-accent font-semibold">
                  The SKMD Philosophy
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR INTEGRATIVE APPROACH - INTERACTIVE CYCLE DIAGRAM */}
      <section className="py-14 sm:py-20 lg:py-28 bg-white relative overflow-hidden">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <MindSkinAxisDiagram />
        </div>
      </section>

      {/* 4. CONDITIONS WHERE THE MIND-SKIN CONNECTION CAN PLAY A ROLE */}
      <section className="py-14 sm:py-20 lg:py-32 bg-pearl relative overflow-hidden border-t border-accent/10">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
            <span className="text-accent uppercase tracking-[0.25em] text-xs font-semibold block mb-3">
              Clinical Conditions
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground uppercase tracking-tight">
              Conditions where the Mind–Skin Connection can play a role
            </h2>
            <p className="text-foreground/70 mt-4 font-light text-sm md:text-base leading-relaxed">
              When psychological stressors and physical skin barriers interact, comprehensive dual-care provides the most enduring path to recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {conditions.map((item, idx) => (
              <Link 
                key={idx} 
                href={item.href} 
                className="group p-6 sm:p-8 bg-accent text-white border border-white/15 rounded-tr-[32px] rounded-bl-[32px] sm:rounded-tr-[40px] sm:rounded-bl-[40px] rounded-tl-xl rounded-br-xl shadow-xl shadow-accent/15 hover:bg-[#7D9773] hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/25 transition-all duration-500 flex flex-col justify-between h-full"
              >
                <div>
                  {item.badge && (
                    <div className="mb-3">
                      <span className="inline-block text-[9px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-white/20 text-white">
                        {item.badge}
                      </span>
                    </div>
                  )}
                  <h3 className="text-xl font-light text-white mb-3 transition-colors tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed mb-6 font-light">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-white opacity-100 lg:opacity-85 lg:group-hover:opacity-100 transition-all duration-300 text-xs tracking-widest uppercase font-semibold">
                  <span>Explore Condition</span>
                  <span className="text-base leading-none group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ARE YOU NOTICING - PATIENT EXPERIENCES */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
            <div className="bg-pearl/60 p-6 sm:p-10 lg:p-16 rounded-tl-[40px] rounded-br-[40px] sm:rounded-tl-[80px] sm:rounded-br-[80px] rounded-tr-xl rounded-bl-xl shadow-xl shadow-foreground/[0.02] border border-accent/15">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light mb-6 sm:mb-8 uppercase tracking-wide">Are you noticing…</h2>
              <ul className="space-y-5 sm:space-y-6">
                {noticingList.map((symptom, idx) => (
                  <li key={idx} className="flex gap-3.5 sm:gap-4 items-start">
                    <div className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0 shadow-[0_0_8px_rgba(143,169,133,0.5)]" />
                    <span className="text-foreground/85 font-light text-base sm:text-lg leading-relaxed">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-6 sm:space-y-8 text-foreground/80 font-light text-base sm:text-lg leading-relaxed lg:pl-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs uppercase tracking-widest font-semibold">
                Biological Underpinnings
              </div>
              <h3 className="text-2xl sm:text-3xl font-light text-foreground">The Mind–Skin Biological Bridge</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="text-accent text-lg mt-0.5 shrink-0">✦</span> 
                  <span><strong>Stress drives systemic inflammation</strong> via cortisol & neuropeptides</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-lg mt-0.5 shrink-0">✦</span> 
                  <span><strong>Hormones shape immune response</strong> and follicular sebaceous activity</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent text-lg mt-0.5 shrink-0">✦</span> 
                  <span><strong>Sleep restores barrier function</strong>, cellular repair, and skin microbiome balance</span>
                </li>
              </ul>
              <p className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-accent/10">
                At SKMD Clinic, patient care is practiced with an intimate understanding of this Mind–Skin Axis. Every consultation considers inflammatory status, lifestyle patterns, stress exposure, hormonal context, and behavioural triggers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SK|MD APPROACH + 8-WEEK PROGRAMME INTRO */}
      <section className="py-14 sm:py-20 lg:py-32 bg-pearl relative overflow-hidden border-t border-accent/10">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-start">
            <div className="space-y-8 sm:space-y-10">
              <div className="space-y-4">
                <span className="text-accent uppercase tracking-widest text-xs font-semibold block">Care Philosophy</span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light uppercase tracking-wide">The Mindful Dermatology Approach</h2>
                <p className="text-foreground/80 font-light text-base sm:text-lg leading-relaxed">
                  Psychodermatology is not an add-on service at SKMD. It is the foundational framework through which we practice. Because resilient, radiant skin begins with systemic balance.
                </p>
              </div>
              
              <ul className="space-y-5">
                {approachList.map((point, idx) => (
                  <li key={idx} className="flex gap-3.5 sm:gap-4 items-start">
                    <span className="text-accent text-lg mt-0.5 shrink-0">✦</span>
                    <span className="text-foreground/90 font-light text-sm sm:text-base leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="p-6 sm:p-10 lg:p-12 bg-white border border-accent/20 rounded-tl-[40px] rounded-br-[40px] sm:rounded-tl-[80px] sm:rounded-br-[80px] rounded-tr-xl rounded-bl-xl shadow-2xl">
               <span className="text-accent uppercase tracking-widest text-xs font-bold mb-3 block">Specialised Intervention</span>
               <h3 className="text-2xl sm:text-3xl font-light mb-4 tracking-tight">The SK|MD Mind–Skin Programme</h3>
               <p className="text-foreground/80 font-light text-sm sm:text-base mb-6 leading-relaxed">
                 A structured 8-week dermatology-led intervention for chronic, inflammatory and stress-exacerbated skin conditions.
               </p>
               <ul className="space-y-2.5 text-foreground/80 font-light text-sm mb-8">
                 <li className="flex items-start gap-2"><span className="shrink-0">•</span> <span>Medical dermatology & barrier restoration</span></li>
                 <li className="flex items-start gap-2"><span className="shrink-0">•</span> <span>Nervous system down-regulation</span></li>
                 <li className="flex items-start gap-2"><span className="shrink-0">•</span> <span>Hormonal and inflammatory assessment</span></li>
                 <li className="flex items-start gap-2"><span className="shrink-0">•</span> <span>Regenerative therapies & lifestyle restructuring</span></li>
               </ul>
               
               <p className="text-xs text-foreground/50 uppercase tracking-widest mb-6 sm:mb-8">* Participation is subject to clinical evaluation</p>
               
               <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                 <Link href="/services/mind-skin/programme" className="inline-block px-8 py-3.5 bg-foreground text-background text-center text-xs font-bold tracking-widest uppercase hover:bg-accent hover:text-white transition-colors duration-300 rounded-full">
                   View Programme
                 </Link>
                 <a 
                   href="https://web.docterz.in/#/clinics/5263/book_online_appointment" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="inline-block px-8 py-3.5 bg-transparent border border-foreground text-foreground text-center text-xs font-bold tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors duration-300 rounded-full"
                 >
                   Book Evaluation
                 </a>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SEO CONTENT & FAQS */}
      <section className="py-14 sm:py-20 lg:py-32 bg-white relative border-t border-accent/10">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 max-w-4xl">
          <div className="space-y-10 sm:space-y-12">
            {/* Detailed SEO Content */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-5 sm:mb-6 uppercase tracking-wide">
                Pioneering Psychodermatology & Mind-Skin Healing in Mumbai
              </h2>
              <div className="space-y-5 text-foreground/80 font-light leading-relaxed text-sm sm:text-base">
                <p>
                  The connection between your mental well-being and your skin is undeniable and biologically hardwired. The brain and the skin develop from the exact same embryonic tissue (the ectoderm) and remain intimately connected through a complex network of nerves and chemical messengers. When you experience psychological stress, anxiety, or emotional trauma, your brain signals the immediate release of cortisol and neuropeptides directly into your skin. This triggers inflammation, impairs the skin's barrier repair, and exacerbates chronic skin conditions.
                </p>
                <p>
                  At SKMD Clinic, we are pioneering the psychodermatology approach in Mumbai. We treat the patient as a whole rather than just addressing superficial symptoms. For patients suffering from chronic, stress-exacerbated conditions like severe eczema, widespread psoriasis, vitiligo, chronic urticaria (hives), and compulsive skin-picking disorders, a standard dermatological cream is rarely enough. The stress causes a skin flare-up, and the visible skin flare-up causes immense social anxiety and further distress, trapping you in an exhausting cycle.
                </p>
              </div>
            </div>

            {/* FAQs */}
            <div>
              <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-6 sm:mb-8 uppercase tracking-wide">
                Frequently Asked Questions
              </h2>
              <div className="space-y-4 sm:space-y-5">
                <div className="p-5 sm:p-6 bg-pearl/60 rounded-xl border border-accent/10">
                  <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">What is psychodermatology and how does it work?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed text-sm">
                    Psychodermatology is a subspecialty addressing the bidirectional relationship between the brain and the skin. Because both organs develop from the same embryonic tissue (the ectoderm), psychological stress releases cortisol and neuro-inflammatory chemicals that directly exacerbate skin disorders like eczema, acne, psoriasis, and hives.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl/60 rounded-xl border border-accent/10">
                  <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">Who should visit a psychodermatologist in Mumbai?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed text-sm">
                    Patients with chronic, stubborn skin conditions that flare during stressful periods, individuals experiencing social anxiety or depression due to visible skin changes, and those dealing with compulsive skin-picking or hair-pulling disorders benefit significantly from psychodermatology.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl/60 rounded-xl border border-accent/10">
                  <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">Does psychodermatology replace standard medical dermatology?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed text-sm">
                    No. Psychodermatology works in synergy with medical dermatology. We prescribe evidence-based topical and oral medications to resolve physical skin lesions while simultaneously using stress-regulation strategies to prevent recurring flare-ups.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl/60 rounded-xl border border-accent/10">
                  <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">What methods are used to calm stress-induced skin flares?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed text-sm">
                    We combine clinical anti-inflammatory prescriptions with autonomic nervous system regulation, mindfulness-based habit reversal, sleep hygiene optimization, and cognitive reframing techniques designed to lower systemic stress hormones.
                  </p>
                </div>
                <div className="p-5 sm:p-6 bg-pearl/60 rounded-xl border border-accent/10">
                  <h3 className="text-base sm:text-lg font-medium text-foreground mb-2">What qualifications does Dr. Shrea Kapoor have in psychodermatology?</h3>
                  <p className="text-foreground/80 font-light leading-relaxed text-sm">
                    Dr. Shrea Kapoor is a board-certified MD Dermatologist who received specialized advanced training in Psychodermatology from Harvard Medical School affiliates, making her one of the few practitioners in India pioneering this field.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InstagramVideoSection
        title="The Mind–Skin Connection: Clinical Insights"
        subtitle="Watch Dr. Shrea Kapoor explain how stress, emotional well-being, and skin health interact."
        videos={[
          {
            url: "https://www.instagram.com/reel/DcYvQ_gMdhD/",
            title: "Understanding the Mind–Skin Axis",
            caption: "Exploring how psychological stress and skin biology influence each other, and how integrative care supports lasting recovery."
          },
          {
            url: "https://www.instagram.com/reel/CzwMciZInVN/",
            title: "Mind–Skin Connection & Integrative Care",
            caption: "Dr. Shrea Kapoor shares clinical insights on how emotional health and dermatological wellness work together."
          }
        ]}
      />

      <Footer />
    </main>
  );
}
