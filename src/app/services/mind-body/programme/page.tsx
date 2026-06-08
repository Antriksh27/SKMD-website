import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'The SK|MD Mind-Skin Programme | Dr. Shrea Kapoor',
  description: 'An 8-week structured dermatology protocol integrating medical dermatology with nervous system regulation for long-term skin stability.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/programme',
  },
};

export default function ProgrammePage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Mind-Skin Programme', href: '/services/mind-body' },
    { label: '8-Week Protocol' }
  ];

  const whoItsFor = [
    "Recurrent psoriasis, eczema, urticaria",
    "Stress-triggered acne or rosacea",
    "Skin picking",
    "Vitiligo with flare patterns",
    "Menopause-related skin changes",
    "PCOS, insulin resistance or metabolic triggers affecting skin"
  ];

  const eightWeekStructure = [
    { week: "Week 1", title: "Clinical assessment & trigger mapping" },
    { week: "Week 2", title: "Stress physiology evaluation" },
    { week: "Week 3", title: "Regulation training & barrier repair" },
    { week: "Week 4", title: "Inflammation & metabolic review" },
    { week: "Week 5", title: "Regenerative intervention (if indicated)" },
    { week: "Week 6", title: "Structural reinforcement" },
    { week: "Week 7", title: "Flare prevention strategy" },
    { week: "Week 8", title: "Outcome review & maintenance plan" },
  ];

  const whatsIncluded = [
    "Dermatologist-led consultations",
    "Medical therapy optimisation",
    "Nervous system tools",
    "Lifestyle & metabolic guidance (if required)",
    "Regenerative treatments where indicated",
    "Long-term prevention planning"
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      <PageHero 
        title="The SK|MD Mind–Skin Programme"
        subtitle="8-Week Structured Dermatology Protocol"
        breadcrumbs={breadcrumbs}
      />

      {/* Intro Section */}
      <section className="py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <div className="space-y-6 text-foreground/80 font-light text-xl leading-relaxed">
            <p>Chronic skin conditions are influenced by stress, inflammation, hormones and metabolic health.</p>
            <p>This programme integrates dermatology with nervous system regulation for long-term stability.</p>
            <p className="font-serif italic text-2xl text-accent pt-6">Clinical. Structured. Outcome-focused.</p>
          </div>
        </div>
      </section>

      {/* Main Details */}
      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left Column: 8 Week Structure */}
            <div className="lg:col-span-7 space-y-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-light mb-8">8-Week Structure</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {eightWeekStructure.map((item, idx) => (
                    <div key={idx} className="p-6 bg-white border border-accent/10 rounded-xl shadow-lg shadow-foreground/[0.02]">
                      <span className="text-accent uppercase tracking-widest text-xs font-bold block mb-2">{item.week}</span>
                      <p className="text-foreground/90 font-light text-lg">{item.title}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-10 bg-white border border-accent/10 rounded-tr-[40px] rounded-bl-[40px] rounded-tl-lg rounded-br-lg shadow-xl shadow-foreground/[0.02]">
                <h3 className="text-2xl font-light mb-6">What’s Included</h3>
                <ul className="space-y-4">
                  {whatsIncluded.map((item, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                      <span className="text-accent mt-1">✦</span>
                      <span className="text-foreground/80 font-light text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Sidebar Info */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="p-10 bg-background border border-accent/20 rounded-tl-[60px] rounded-br-[60px] rounded-tr-lg rounded-bl-lg shadow-2xl">
                <h3 className="text-2xl font-light mb-6">Who It’s For</h3>
                <ul className="space-y-4 mb-8">
                  {whoItsFor.map((item, idx) => (
                    <li key={idx} className="flex gap-3 items-start">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                      <span className="text-foreground/80 font-light text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-foreground/50 uppercase tracking-widest pt-6 border-t border-accent/10">
                  * Entry after dermatologic evaluation.
                </p>
              </div>

              <div className="p-10 bg-white border border-accent/10 rounded-xl shadow-lg">
                <h3 className="text-xl font-light mb-6 uppercase tracking-widest text-accent">Format</h3>
                <div className="space-y-4 text-foreground/80 font-light text-lg">
                  <p><strong>Hybrid model:</strong></p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Clinic visits at SK|MD, Mumbai</li>
                    <li>Structured online follow-ups</li>
                  </ul>
                  <p className="pt-4 mt-4 border-t border-accent/10">
                    <strong>Duration:</strong> 8 weeks
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-32 bg-accent text-background text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-multiply" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 relative z-10 max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-light mb-6">Programme Consultation</h2>
          <p className="text-background/80 font-light text-xl mb-12">
            Assessment required prior to enrolment.
          </p>
          <Link href="/contact" className="inline-block px-10 py-5 bg-background text-foreground text-sm tracking-widest uppercase hover:bg-foreground hover:text-background transition-colors duration-300">
            Schedule a Programme Evaluation
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
