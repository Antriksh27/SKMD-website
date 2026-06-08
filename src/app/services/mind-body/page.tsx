import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'The Mind-Skin Programme | Dr. Shrea Kapoor – SK|MD',
  description: 'Where Dermatology Meets the Mind-Skin Axis. Structured 8-week dermatology-led intervention for chronic, inflammatory and stress-exacerbated skin conditions.',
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
    { title: "Skin Ageing", href: "/services/skin/skin-ageing", desc: "Structural ageing influenced by collagen decline, hormonal shifts and chronic stress." },
    { title: "Psoriasis", href: "/services/mind-body/psoriasis", desc: "Chronic immune-mediated condition influenced by stress and systemic inflammation." },
    { title: "Eczema", href: "/services/mind-body/eczema", desc: "Barrier dysfunction disorder with recurrent inflammation exacerbated by stress." },
    { title: "Urticaria", href: "/services/mind-body/urticaria", desc: "Recurrent hives where nervous system activation intensifies histamine responses." },
    { title: "Skin Picking", href: "/services/mind-body/skin-picking", desc: "Behaviour-linked dermatologic condition driven by anxiety and stress patterns." },
    { title: "Vitiligo", href: "/services/mind-body/vitiligo", desc: "Autoimmune pigment loss where psychological stress influences immune activity." },
    { title: "Menopause-Related Changes", href: "/services/mind-body/menopause-skin", desc: "Hormonal skin changes affecting elasticity, hydration and inflammatory balance." }
  ];

  const noticingList = [
    "Skin that looks more exhausted than you feel?",
    "Flare-ups during periods of stress or emotional strain?",
    "Little improvement despite using the best creams?"
  ];

  const approachList = [
    "Dermatologist-led diagnosis",
    "Identification of stress, hormonal and behavioural triggers",
    "Regulation of inflammation and skin barrier function",
    "Integration of structured mind–skin practices",
    "Long-term stability and relapse prevention"
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      {/* 1. HEADLINE */}
      <PageHero 
        title="The Mind–Skin Programme"
        subtitle="Where Dermatology Meets the Mind–Skin Axis"
        breadcrumbs={breadcrumbs}
      />

      {/* 1.5 INTRO TEXT */}
      <section className="py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-8">“Your skin is not just a surface, it reflects what your body & mind are processing” — Dr Shrea Kapoor</h2>
          <div className="space-y-6 text-foreground/80 font-light text-lg leading-relaxed">
            <p>The skin and mind are biologically connected. Stress alters inflammatory pathways. Hormones influence sebaceous activity. Sleep patterns affect barrier repair. Emotional distress can trigger flares in acne, psoriasis, hair loss and pigmentation.</p>
            <p>This is not metaphor. It is physiology. At SK|MD, we practice dermatology through the lens of the mind–skin connection.</p>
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

      <Footer />
    </main>
  );
}
