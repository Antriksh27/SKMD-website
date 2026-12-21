'use client';

import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import BreadcrumbBar from '@/components/ui/BreadcrumbBar';
import BookingCTA from '@/components/ui/BookingCTA';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';

export default function AboutPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'About' }
  ];

  const credentials = [
    { title: "Harvard Mind-Body Institute", desc: "Training in Stress Management & Resiliency" },
    { title: "Johns Hopkins University", desc: "Researchship" },
    { title: "Wellman Lab Harvard", desc: "Research Presenter" },
    { title: "ESDaP Diploma", desc: "Level 1 Diploma in Psychodermatology, European Society" },
    { title: "Cosmetic Laser Dermatology, San Diego", desc: "Advanced laser observership" },
    { title: "Policlinico Umberto Hospital, Rome", desc: "Aesthetic dermatology observership" },
    { title: "Psychodermatology Association of India", desc: "Active member" }
  ];

  const presentations = [
    "Paper presentation, APMNA, San Diego (2024)",
    "Wellman Lab Harvard - Research Presenter (2024)",
    "Paper presentation, 5CC, Portugal (2024)",
    "Lectures, World Psychodermatology Day (2023)",
    "Poster, World Congress of Dermatology WCD (2023 & 2019, scholarship awardee)"
  ];

  const timeline = [
    { year: "2026", title: "Diploma Clinical Hypnotherapy", subtitle: "Clinical Hypnotherapy & Mind-Body Integration" },
    { year: "2026", title: "Harvard SMART Certification", subtitle: "Benson-Henry Institute at Harvard" },
    { year: "2025", title: "Harvard Mind Body Program", subtitle: "Stress Management and Resiliency Training" },
    { year: "2024", title: "Aesthetic Laser Training, USA & Korea", subtitle: "Advanced Energy-Based Devices & Clinical Lasers" },
    { year: "2023", title: "ESDaP Level 1 Diploma", subtitle: "European Society for Dermatology and Psychiatry" },
    { year: "2020", title: "MD, Dermatology", subtitle: "DY Patil University, Pune" },
    { year: "2020", title: "MA, Psychology", subtitle: "IGNOU" },
    { year: "2016", title: "MBBS", subtitle: "MGM University, Navi Mumbai" },
    { year: "2014", title: "BSL LLB", subtitle: "Government Law College, Mumbai" },
    { year: "2013", title: "Researchship", subtitle: "Johns Hopkins University" }
  ];

  const physicianSchema = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": "Dr. Shrea Kapoor",
    "description": "Harvard-trained consultant dermatologist and psychodermatologist in Juhu, Mumbai. MD, MA Psychology, ESDaP Diploma.",
    "medicalSpecialty": ["Dermatology", "Psychodermatology"],
    "worksFor": {
      "@type": "MedicalClinic",
      "name": "SK|MD Clinic",
      "url": "https://www.skmdclinic.com"
    },
    "alumniOf": [
      { "@type": "EducationalOrganization", "name": "DY Patil University" },
      { "@type": "EducationalOrganization", "name": "Harvard Mind-Body Institute" },
      { "@type": "EducationalOrganization", "name": "Johns Hopkins University" },
      { "@type": "EducationalOrganization", "name": "IGNOU" },
      { "@type": "EducationalOrganization", "name": "MGM University" }
    ],
    "hasCredential": [
      { "@type": "EducationalOccupationalCredential", "name": "MD, Dermatology" },
      { "@type": "EducationalOccupationalCredential", "name": "MA, Psychology" },
      { "@type": "EducationalOccupationalCredential", "name": "Level 1 Diploma in Psychodermatology, ESDaP" }
    ]
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(physicianSchema) }} />
      <Navbar1 />

      {/* Compact Editorial Profile Header */}
      <section className="pt-24 pb-10 sm:pt-28 lg:pt-32 lg:pb-12 bg-pearl relative overflow-hidden border-b border-accent/15">
        <div
          className="absolute inset-0 z-0 opacity-15 grayscale"
          style={{
            backgroundImage: 'url("/hero-bg.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-accent opacity-10 z-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-pearl/90 via-pearl/30 to-transparent z-0" />

        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative z-10">
          <BreadcrumbBar items={breadcrumbs} className="mb-5 sm:mb-6" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-[10px] md:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-accent">
                <span className="w-6 sm:w-7 h-[1px] bg-accent/60" />
                <span>Founder &amp; Consultant Dermatologist</span>
                <span className="text-foreground/25 hidden sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5 text-foreground/65">
                  <MapPin className="w-3 h-3 text-accent" />
                  Juhu, Mumbai
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground font-light leading-[1.05] uppercase tracking-tight">
                Dr. Shrea Kapoor
              </h1>

              <p className="text-foreground/75 text-[11px] sm:text-xs md:text-sm font-medium uppercase tracking-[0.14em] sm:tracking-[0.18em]">
                MD (Dermatology) &nbsp;·&nbsp; MA Psychology &nbsp;·&nbsp; LLB
              </p>

              <p className="font-serif italic text-base sm:text-lg md:text-xl text-foreground/75 leading-relaxed max-w-xl pt-1">
                Integrating medical dermatology, clinical psychology, and evidence-based aesthetic science.
              </p>

              <div className="pl-4 border-l-2 border-accent/45 max-w-xl space-y-1.5 my-2">
                <p className="font-sans text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] text-accent">
                  The Name
                </p>
                <p className="font-serif italic text-sm sm:text-base text-foreground/85 leading-relaxed">
                  SK is me, Shrea Kapoor, and it&rsquo;s skin. MD is the medical degree behind every treatment, and it&rsquo;s Mindful Dermatology.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-accent/15 max-w-xl">
                {[
                  { label: 'Philosophy', href: '#philosophy' },
                  { label: 'Timeline', href: '#timeline' },
                  { label: 'Credentials', href: '#credentials' },
                  { label: 'Presentations', href: '#presentations' },
                ].map((nav) => (
                  <a
                    key={nav.href}
                    href={nav.href}
                    className="group relative py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-foreground/60 hover:text-accent transition-colors duration-300"
                  >
                    {nav.label}
                    <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-accent group-hover:w-full transition-all duration-300" />
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative bg-background/85 backdrop-blur-md border border-accent/20 rounded-tr-[36px] rounded-bl-[36px] sm:rounded-tr-[48px] sm:rounded-bl-[48px] rounded-tl-xl rounded-br-xl p-5 sm:p-6 md:p-7 shadow-[0_20px_50px_rgba(49,49,48,0.06)]">
                <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-5 h-[1px] bg-accent" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-foreground/60">
                      Clinical Pedigree
                    </span>
                  </div>
                  <span className="font-serif italic text-sm text-accent">
                    Mind–Skin Specialist
                  </span>
                </div>

                <ul className="space-y-3.5 mb-6">
                  <li className="flex items-start gap-3">
                    <span className="text-accent text-xs mt-1 shrink-0">✦</span>
                    <div>
                      <p className="text-sm font-medium text-foreground leading-snug">
                        Harvard Mind-Body Institute
                      </p>
                      <p className="text-xs font-light text-foreground/65">
                        SMART Certification &amp; Stress Resiliency
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent text-xs mt-1 shrink-0">✦</span>
                    <div>
                      <p className="text-sm font-medium text-foreground leading-snug">
                        Johns Hopkins University
                      </p>
                      <p className="text-xs font-light text-foreground/65">
                        Clinical Dermatology Researchship
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-accent text-xs mt-1 shrink-0">✦</span>
                    <div>
                      <p className="text-sm font-medium text-foreground leading-snug">
                        ESDaP Europe
                      </p>
                      <p className="text-xs font-light text-foreground/65">
                        Diploma in Psychodermatology
                      </p>
                    </div>
                  </li>
                </ul>

                <div className="pt-4 border-t border-accent/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-light text-foreground/60">
                      In-Clinic · Juhu, Mumbai
                    </p>
                    <p className="text-[11px] font-medium text-foreground/75 tracking-wide">
                      MMC Reg. 2017/01/0053
                    </p>
                  </div>
                  <a
                    href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-accent text-background text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-accent/90 transition-all duration-300 shadow-md shadow-accent/15"
                  >
                    Book Visit
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="philosophy" className="scroll-mt-24 py-12 sm:py-16 lg:py-24 bg-offwhite relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24 items-center">
          <div className="flex flex-col items-center text-center space-y-5 sm:space-y-6 w-full">
            <div className="relative aspect-[3/4] w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[460px] rounded-t-full overflow-hidden bg-accent/5 border border-accent/10 shadow-2xl">
              <Image
                src="/dr-shrea-office.jpg"
                alt="Dr. Shrea Kapoor in clinic"
                fill
                className="object-cover transition-transform duration-1000 hover:scale-105"
                style={{ objectPosition: 'center center' }}
                priority
              />
            </div>
            <p className="font-serif italic text-base sm:text-lg md:text-xl text-foreground/80 leading-relaxed max-w-md">
              &ldquo;I want you to have the healthiest skin you’ve ever had, and that starts with understanding what’s happening within.&rdquo;
            </p>
          </div>
          <div className="space-y-6 sm:space-y-8">

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-foreground">Skin Health From the Inside Out</h2>
            <div className="space-y-5 sm:space-y-6 text-sm sm:text-base text-foreground/90 leading-relaxed font-light">
              <p>I came to medicine knowing one thing: that the people who show up when someone is unwell, really show up, are remembered for decades. That kind of care seemed worth building a life around.</p>
              <p>Dermatology chose me as much as I chose it, because the skin, it turns out, is the least superficial organ in the body. It is the first thing that signals internal disease. It reflects hormonal shifts, nutritional deficiencies, autoimmune activity, and psychological stress before most other systems do. Every condition I treat (whether it's acne, psoriasis, pigmentation, or hair loss) is a conversation the body is having with itself, made visible. Learning to read that conversation properly, and then respond to what's actually being said, is what drew me deeper into this field, and eventually into psychodermatology, where the conversation becomes explicit.</p>
              <p>The case that stayed with me was a young girl with psoriasis who had been asked to leave her school. We treated the skin. We worked with the school. She went back. She called me every year for six or seven years after that, just to say hello and thank me. That call taught me more about what dermatology can be than any training did.</p>
              <p>I pursued my MA in Psychology, trained with ESDaP in psychodermatology, and completed the SMART programme at the Benson-Henry Institute at Harvard because I kept seeing the same thing in practice: the mind-skin connection doesn't announce itself dramatically. It works in small boluses: a flare up before an exam, hair fall that began three months after a loss, eczema that clears on holiday and returns on Monday. The pattern is always there. Most consultations just aren't long enough to find it.</p>
              <p>I want my patients to feel their best in their own skin- healthy, clear and one that ages well. That's the practice I wanted to build in Mumbai.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="timeline" className="scroll-mt-24 py-14 sm:py-20 lg:py-28 bg-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.3] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative">
          <div className="max-w-5xl mx-auto">
            <div className="space-y-3 mb-10 sm:mb-14 text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-foreground">Qualifications & Evolution</h2>
              <p className="text-foreground/70 font-light text-sm md:text-base max-w-xl mx-auto">
                A timeline of advanced clinical degrees, specialized diplomas, and international research fellowships.
              </p>
            </div>

            {/* Compact Single-Track Vertical Timeline */}
            <div className="relative pl-6 sm:pl-8 border-l-2 border-accent/25 ml-2 sm:ml-8 space-y-6 lg:space-y-7">
              {timeline.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 cursor-default"
                >
                  {/* Subtle Node on the left line */}
                  <div className="absolute -left-[32px] sm:-left-[40px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-accent/40 group-hover:border-accent group-hover:bg-accent transition-all duration-300 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent opacity-0 group-hover:opacity-100 group-hover:bg-background transition-all duration-300" />
                  </div>

                  {/* Year Tag */}
                  <div className="shrink-0 w-20">
                    <span className="font-serif italic text-xl sm:text-2xl text-accent/90 group-hover:text-accent font-normal leading-none transition-colors duration-300">
                      {item.year}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-medium text-foreground group-hover:text-accent transition-colors duration-300 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-light text-foreground/70 leading-relaxed mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Video Feature */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="mt-14 sm:mt-20 lg:mt-28 pt-10 sm:pt-14 border-t border-accent/15"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-center">

                {/* Content Column */}
                <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                  <div className="w-12 h-[1px] bg-accent/40" />

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-light text-foreground leading-tight">
                    Stage Presentations <br />
                    <span className="font-serif italic text-accent font-normal">& Discussion Panels</span>
                  </h3>

                  <p className="text-foreground/80 font-light leading-relaxed text-sm sm:text-base md:text-lg">
                    Regularly presenting on stage at scientific symposiums and contributing to expert discussion panels, sharing clinical insights, discussing challenging cases, and collaborating with peers across the dermatology community.
                  </p>
                </div>

                {/* Video Column (9:16 Portrait Reel) */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[360px] aspect-[9/16] rounded-3xl overflow-hidden shadow-2xl shadow-foreground/10 border border-accent/15 bg-black">
                    <video
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      poster="/video-poster.jpg"
                      className="w-full h-full object-cover"
                    >
                      <source src="/video-optimized.mp4" type="video/mp4" />
                      <source src="/video.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="credentials" className="scroll-mt-24 py-14 sm:py-20 lg:py-32 bg-pearl relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.4] mix-blend-soft-light pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/natural-paper.png")' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-center mb-10 sm:mb-16">Global Training & Credentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">
            {credentials.map((cred, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="p-6 sm:p-8 lg:p-10 border border-accent/10 rounded-tr-[36px] rounded-bl-[36px] sm:rounded-tr-[60px] sm:rounded-bl-[60px] rounded-tl-lg rounded-br-lg bg-white shadow-2xl shadow-foreground/[0.03] hover:border-accent/30 transition-all duration-700 group"
              >
                <div className="w-10 h-[1px] bg-accent/30 group-hover:w-16 group-hover:bg-accent mb-5 sm:mb-8 transition-all duration-700" />
                <h3 className="text-lg sm:text-xl font-light text-foreground mb-3 sm:mb-4 leading-tight uppercase tracking-tight group-hover:text-accent transition-colors duration-500">{cred.title}</h3>
                <p className="text-foreground/90 text-sm font-light leading-relaxed">{cred.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scientific Presentations */}
      <section id="presentations" className="scroll-mt-24 py-14 sm:py-20 lg:py-32 bg-foreground text-background">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light mb-8 sm:mb-12">Scientific Contributions</h2>
            <ul className="space-y-5 sm:space-y-6">
              {presentations.map((item, idx) => (
                <li key={idx} className="flex gap-4 items-start border-b border-background/10 pb-5 sm:pb-6">
                  <span className="text-accent shrink-0 mt-1">✦</span>
                  <span className="text-sm sm:text-base text-background/80 font-light leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 sm:py-24 lg:py-32 bg-accent text-background text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 mix-blend-multiply" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-5 sm:px-6 relative z-10">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light italic leading-tight max-w-4xl mx-auto">
            &ldquo;Not every patient comes with a complex condition. Some come wanting great skin. That goal deserves the same clinical rigour.&rdquo;
          </h2>
          <p className="mt-6 sm:mt-8 font-sans text-[11px] uppercase tracking-[0.3em] font-bold">Dr. Shrea Kapoor</p>
        </div>
      </section>

      <BookingCTA />
      <Footer />
    </main>
  );
}
