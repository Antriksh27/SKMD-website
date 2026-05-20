'use client';

import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';
import BookingCTA from '@/components/ui/BookingCTA';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About' }
  ];

  const credentials = [
    { title: "Harvard Mind-Body Institute", desc: "Training in Stress Management & Resiliency" },
    { title: "ESDaP Diploma", desc: "Level 1 Diploma in Psychodermatology — European Society" },
    { title: "Cosmetic Laser Dermatology, San Diego", desc: "Advanced laser observership" },
    { title: "Policlinico Umberto Hospital, Rome", desc: "Aesthetic dermatology observership" },
    { title: "Wellman Laboratory, Harvard", desc: "Research contributor" },
    { title: "Psychodermatology Association of India", desc: "Active member" }
  ];

  const presentations = [
    "Paper presentation — APMNA, San Diego (2024)",
    "Presentation — Wellman Laboratory, Harvard (2024)",
    "Paper presentation — 5CC, Portugal (2024)",
    "Lectures — World Psychodermatology Day (2023)",
    "Poster — World Congress of Dermatology WCD (2023 & 2019, scholarship awardee)"
  ];

  const timeline = [
    { year: "2020", title: "MD, Dermatology", subtitle: "DY Patil University, Pune" },
    { year: "2020", title: "MA, Clinical Psychology", subtitle: "IGNOU" },
    { year: "2016", title: "MBBS", subtitle: "MGM University, Navi Mumbai" },
    { year: "2014", title: "BSL LLB", subtitle: "Government Law College, Mumbai" },
    { year: "2013", title: "Research Project", subtitle: "Johns Hopkins University" }
  ];

  const physicianSchema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": "Dr. Shrea Kapoor",
    "description": "Harvard-trained consultant dermatologist and psychodermatologist in Juhu, Mumbai. MD, MA Clinical Psychology, ESDaP Diploma.",
    "medicalSpecialty": ["Dermatology", "Psychodermatology"],
    "worksFor": {
      "@type": "MedicalClinic",
      "name": "SK|MD Clinic",
      "url": "https://www.skmdclinic.com"
    },
    "alumniOf": [
      { "@type": "EducationalOrganization", "name": "DY Patil University" },
      { "@type": "EducationalOrganization", "name": "Harvard Mind-Body Institute" },
      { "@type": "EducationalOrganization", "name": "IGNOU" },
      { "@type": "EducationalOrganization", "name": "MGM University" }
    ],
    "hasCredential": [
      { "@type": "EducationalOccupationalCredential", "name": "MD, Dermatology" },
      { "@type": "EducationalOccupationalCredential", "name": "MA, Clinical Psychology" },
      { "@type": "EducationalOccupationalCredential", "name": "Level 1 Diploma in Psychodermatology, ESDaP" }
    ]
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }} />
      <Navbar1 />
      
      <PageHero 
        title="Dr. Shrea Kapoor"
        subtitle="MD · MA Clinical Psychology · LLB"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative aspect-[3/4] w-full rounded-t-full overflow-hidden bg-accent/5 border border-accent/10 shadow-2xl">
            <Image 
              src="/Screenshot 2026-01-16 at 10_02_06 AM.avif"
              alt="Dr. Shrea Kapoor"
              fill
              className="object-cover transition-transform duration-1000 hover:scale-110"
              style={{ objectPosition: 'center 25%' }}
            />
          </div>
          <div className="space-y-8">

            <h2 className="text-4xl md:text-5xl font-light text-foreground">Skin Health From the Inside Out</h2>
            <div className="space-y-6 text-foreground/90 leading-relaxed font-light">
              <p>Dr. Shrea Kapoor is a consultant dermatologist based in Juhu, Mumbai, with a practice uniquely built at the intersection of clinical dermatology and psychology.</p>
              <p>She holds an MD in Dermatology from DY Patil University, an MA in Clinical Psychology from IGNOU, and a Level 1 Diploma in Psychodermatology from ESDaP — the European Society of Dermatology and Psychiatry. She has trained at Harvard's Mind-Body Institute for Stress Management and Resiliency, attended laser observerships at Cosmetic Laser Dermatology in San Diego and Policlinico Umberto Hospital in Rome, and contributed to research at the Wellman Laboratory, Harvard and Johns Hopkins.</p>
              <p>Her clinical philosophy is grounded in one belief: that skin is a reflection of what the body and mind are processing. Every treatment at SK|MD begins with understanding not just the skin, but the person inside it.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-40 bg-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.3] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20 relative">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4 mb-20 text-center">

                <h2 className="text-4xl md:text-5xl font-light text-foreground">Qualifications & Evolution</h2>
            </div>
            
            <div className="relative">
              {/* Dynamic Progress Line - Higher Visibility */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent/20 via-accent/50 to-accent/20 md:-translate-x-1/2" />
              
              <div className="space-y-12 lg:space-y-16 relative">
                {timeline.map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className={`relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-0 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    {/* Stylized Milestone Node */}
                    <div className="absolute left-4 md:left-1/2 w-6 h-6 md:-translate-x-1/2 z-20 flex items-center justify-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_15px_rgba(143,169,133,0.6)]" />
                    </div>

                    {/* Content Card - Editorial Pebble Shape */}
                    <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <motion.div 
                        initial={{ scale: 0.95, filter: 'blur(4px)', opacity: 0.5 }}
                        whileInView={{ scale: 1, filter: 'blur(0px)', opacity: 1 }}
                        viewport={{ once: false, margin: "-20%" }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="group relative p-10 bg-white border border-accent/10 rounded-tr-[60px] rounded-bl-[60px] rounded-tl-lg rounded-br-lg shadow-2xl shadow-foreground/[0.03] hover:shadow-accent/10 transition-all duration-700 cursor-default overflow-hidden"
                      >
                        {/* Internal decorative glow */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        
                        <div className={`flex items-baseline gap-4 mb-6 ${idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                           <span className="font-serif text-5xl italic text-accent transition-all duration-700 leading-none">{item.year}</span>
                        </div>
                        
                        <h3 className="text-2xl font-light text-foreground mb-4 leading-tight uppercase tracking-tight group-hover:text-accent transition-colors duration-500">
                          {item.title}
                        </h3>
                        
                        <p className="text-foreground text-base font-light leading-relaxed mb-8 max-w-sm ml-auto mr-0 group-odd:mr-auto group-odd:ml-0">
                          {item.subtitle}
                        </p>
                        
                        {/* Architectural Line Detail */}
                        <div className={`flex ${idx % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                           <div className="w-16 h-[1px] bg-accent/30 group-hover:w-24 group-hover:bg-accent transition-all duration-700 origin-right" />
                        </div>
                      </motion.div>
                    </div>

                    {/* Desktop spacer */}
                    <div className="hidden md:block w-[45%]" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <h2 className="text-3xl md:text-4xl font-light text-center mb-16">Global Training & Credentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {credentials.map((cred, idx) => (
              <motion.div 
                key={idx} 
                whileHover={{ scale: 1.02 }}
                className="p-10 border border-accent/10 rounded-tr-[60px] rounded-bl-[60px] rounded-tl-lg rounded-br-lg bg-white shadow-2xl shadow-foreground/[0.03] hover:border-accent/30 transition-all duration-700 group"
              >
                <div className="w-10 h-[1px] bg-accent/30 group-hover:w-16 group-hover:bg-accent mb-8 transition-all duration-700" />
                <h3 className="text-xl font-light text-foreground mb-4 leading-tight uppercase tracking-tight group-hover:text-accent transition-colors duration-500">{cred.title}</h3>
                <p className="text-foreground/90 text-sm font-light leading-relaxed">{cred.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scientific Presentations */}
      <section className="py-20 lg:py-32 bg-foreground text-background">
        <div className="container mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-light mb-12">Scientific Contributions</h2>
            <ul className="space-y-6">
              {presentations.map((item, idx) => (
                <li key={idx} className="flex gap-4 items-start border-b border-background/10 pb-6">
                  <span className="text-accent shrink-0 mt-1">✦</span>
                  <span className="text-background/80 font-light leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-32 bg-accent text-background text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-multiply" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-light italic leading-tight max-w-4xl mx-auto">
            "Skin health is a dialogue between the internal and the external. We listen to both."
          </h2>
          <p className="mt-8 font-sans text-[11px] uppercase tracking-[0.3em] font-bold">— Dr. Shrea Kapoor</p>
        </div>
      </section>

      <BookingCTA />
      <Footer />
    </main>
  );
}
