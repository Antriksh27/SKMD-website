import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Link from 'next/link';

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
    { title: "Acne", href: "/services/skin/acne", desc: "Chronic inflammatory condition. Medical + psychological root-cause management." },
    { title: "Acne Scars", href: "/services/skin/acne-scars", desc: "Structural collagen loss. Laser, microneedling, and resurfacing protocols." },
    { title: "Pigmentation", href: "/services/skin/pigmentation", desc: "Melasma, dark spots, post-inflammatory hyperpigmentation." },
    { title: "Dark Circles", href: "/services/skin/dark-circles", desc: "Multifactorial diagnosis. Vascular, pigmented, structural." },
    { title: "Skin Tags & Warts", href: "/services/skin/skin-tags-warts", desc: "Benign growths. Accurate diagnosis before safe removal." },
    { title: "Open Pores", href: "/services/skin/open-pores", desc: "Collagen and sebum regulation. Peels and laser protocols." },
    { title: "Skin Tightening & Lifting", href: "/services/skin/skin-tightening", desc: "Non-invasive collagen stimulation and lifting." },
    { title: "Healthy Skin Ageing", href: "/services/skin/skin-ageing", desc: "Preventive ageing and regenerative dermatology." }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      <PageHero 
        title="Skin Services"
        subtitle="Medical and aesthetic dermatology focused on achieving optimal, healthy skin at a cellular level."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {conditions.map((item, idx) => (
              <Link key={idx} href={item.href} className="group p-10 bg-white border border-accent/10 rounded-tr-[60px] rounded-bl-[60px] rounded-tl-lg rounded-br-lg shadow-2xl shadow-foreground/[0.02] hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-700">
                <h3 className="text-2xl font-light text-foreground mb-4 group-hover:text-accent transition-colors uppercase tracking-tight">{item.title}</h3>
                <p className="text-foreground/90 text-sm leading-relaxed mb-8 font-light">{item.desc}</p>
                <div className="w-10 h-[1px] bg-accent/20 group-hover:w-16 group-hover:bg-accent transition-all duration-700" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '30px 30px' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20 max-w-4xl">
          <div className="bg-white p-12 lg:p-16 rounded-tl-[100px] rounded-br-[100px] rounded-tr-xl rounded-bl-xl shadow-2xl shadow-foreground/[0.03] border border-accent/10">
            <h2 className="text-3xl font-light mb-8">Are you noticing…</h2>
            <ul className="space-y-6">
              {[
                "Breakouts that won't settle?",
                "Pigmentation or dark spots that keep returning?",
                "Visible pores or uneven texture?",
                "Early signs of ageing or persistently dull skin?"
              ].map((symptom, idx) => (
                <li key={idx} className="flex gap-4 items-start">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                  <span className="text-foreground/90 font-light text-lg">{symptom}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <BookingCTA />
      <Footer />
    </main>
  );
}
