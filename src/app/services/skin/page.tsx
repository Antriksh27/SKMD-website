import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Skin Treatments Mumbai | Acne, Pigmentation, Ageing | Dr. Shrea Kapoor – SK|MD',
  description: 'Advanced skin treatments in Juhu, Mumbai. Acne, acne scars, pigmentation, dark circles, open pores, skin tightening & more. Dr. Shrea Kapoor, MD Dermatologist.',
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
    { title: "Acne", href: "/services/skin/acne", desc: "Control breakouts, oiliness and future pimples." },
    { title: "Acne Scars", href: "/services/skin/acne-scars", desc: "Smoothen marks and improve uneven skin texture." },
    { title: "Dull Skin & Pigmentation", href: "/services/skin/pigmentation", desc: "Brighten skin tone and reduce dark spots and patches." },
    { title: "Dark Circles", href: "/services/skin/dark-circles", desc: "Reduce under-eye tiredness and restore a fresher look" },
    { title: "Open Pores", href: "/services/skin/open-pores", desc: "Minimize pores, get brighter skin" },
    { title: "Skin Tightening & Aging", href: "/services/skin/skin-tightening", desc: "Firm, lift and improve early signs of aging without surgery" },
    { title: "Other Concerns We Treat", href: "/services/skin", desc: "Quick, safe solutions for common skin issues" }
  ];

  const noticingList = [
    "Breakouts that just won't settle?",
    "Pigmentation or dark circles that keep coming back?",
    "Visible pores or uneven skin texture?",
    "Early signs of aging or dull-looking skin?"
  ];

  const approachList = [
    "Personalized treatment plans for every skin type",
    "Focus on root cause, not quick fixes",
    "Combination of medical and aesthetic expertise",
    "Honest guidance—no unnecessary treatments"
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      {/* 1. HEADLINE */}
      <PageHero 
        title="Clear, Healthy Skin Starts Here"
        subtitle="Personalized treatments for acne, pigmentation, dark circles, and aging—designed for real, lasting results."
        breadcrumbs={breadcrumbs}
      />

      {/* 1.5 INTRO TEXT */}
      <section className="py-16 lg:py-24 bg-white relative border-b border-accent/10">
        <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-light text-foreground mb-8">Evidence-Based Dermatology. Structured Plan. Long-Term Skin Health.</h2>
          <div className="space-y-6 text-foreground/80 font-light text-lg leading-relaxed">
            <p>Your skin is not a surface. It is a living organ — responsive to hormones, stress and daily habits.</p>
            <p>At SK|MD, we practice precision dermatology with an integrated psychodermatology perspective. Our work is not trend-driven. It is structured, strategic and rooted in medical science.</p>
            <p>Consultations are conducted online and in person, procedures are performed at our clinic in Mumbai.</p>
          </div>
        </div>
      </section>

      {/* 2. ARE YOU NOTICING */}
      <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] w-full rounded-tr-[100px] rounded-bl-[100px] rounded-tl-xl rounded-br-xl overflow-hidden bg-accent/5 shadow-2xl">
              {/* Placeholder for Dr SK treating image */}
              <Image 
                src="/Screenshot 2026-01-16 at 10_02_06 AM.avif"
                alt="Dr. Shrea Kapoor Treatment"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
                style={{ objectPosition: 'center 30%' }}
              />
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {conditions.map((item, idx) => (
              <Link key={idx} href={item.href} className="group p-10 bg-white border border-accent/10 rounded-tr-[60px] rounded-bl-[60px] rounded-tl-lg rounded-br-lg shadow-2xl shadow-foreground/[0.02] hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-700 flex flex-col justify-between h-full">
                <div>
                  <h3 className="text-2xl font-light text-foreground mb-4 group-hover:text-accent transition-colors uppercase tracking-tight">{item.title}</h3>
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
                <h2 className="font-serif text-3xl md:text-4xl italic text-accent leading-tight">
                  "Your skin is a mirror to your internal health."
                </h2>
                <p className="uppercase tracking-[0.2em] text-sm font-bold">— Dr Shrea Kapoor</p>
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
                <h3 className="text-xl font-light mb-2">Not sure what your skin needs?</h3>
                <p className="text-foreground/80 font-light mb-6">Book a consultation and get a personalized plan.</p>
                <Link href="/contact" className="inline-block px-8 py-4 bg-foreground text-background text-sm tracking-widest uppercase hover:bg-accent hover:text-white transition-colors duration-300">
                  Book Consultation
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
             Visible improvement in acne, pigmentation, and overall skin texture with consistent, guided treatment.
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
