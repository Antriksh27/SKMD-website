'use client';

import { motion } from 'framer-motion';

const pillars = [
  {
    number: '01',
    title: 'Medical Diagnosis',
    body: "Every treatment begins with a thorough clinical assessment — understanding your skin's history, triggers, and systemic patterns.",
  },
  {
    number: '02',
    title: 'Psychological Context',
    body: 'Stress, anxiety, and emotions directly affect skin. Dr. Kapoor uniquely incorporates psychodermatological evaluation into every care plan.',
  },
  {
    number: '03',
    title: 'Lifestyle Integration',
    body: 'Nutrition, sleep, and daily habits are addressed as first-line factors — not afterthoughts — in your personalised treatment journey.',
  },
  {
    number: '04',
    title: 'Advanced Intervention',
    body: 'Where needed, state-of-the-art laser, medical, and aesthetic procedures deliver precise, evidence-based results.',
  },
];

export function Philosophy() {
  const bezier = [0.22, 1, 0.36, 1];

  return (
    <section
      id="philosophy"
      className="py-24 md:py-32 bg-charcoal relative overflow-hidden"
    >
      {/* Decorative background circles */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-sage/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[400px] h-[400px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative">
        {/* Header */}
        <div className="max-w-2xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
          >

            <h2 className="font-serif text-4xl md:text-6xl text-offwhite mt-6 mb-8 font-light leading-tight tracking-tight">
              Skin health is
              <br />
              <span className="italic text-accent">whole-body health</span>
            </h2>
            <p className="font-sans text-offwhite/60 leading-relaxed text-base md:text-lg">
              Psychodermatology is the bridge between the mind and the skin. At SK|MD Clinic,
              it is not a specialty add-on — it is the foundation of every consultation.
            </p>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-start">
          {pillars.map(({ number, title, body }, i) => (
            <motion.div
              key={number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: i * 0.15, 
                ease: [0.22, 1, 0.36, 1] as any 
              }}
              whileHover={{ y: -8 }}
              className={`relative p-8 md:p-12 rounded-[2.5rem] bg-offwhite/[0.03] backdrop-blur-xl border border-offwhite/10 group overflow-hidden transition-all duration-500 hover:bg-offwhite/[0.05] hover:border-accent/30 ${
                i % 2 !== 0 ? 'md:mt-24' : ''
              }`}
            >
              {/* Gold Top Accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              
              {/* Large Watermark Number */}
              <span className="absolute -right-6 -bottom-10 font-serif text-[180px] text-offwhite/[0.02] group-hover:text-accent/[0.04] transition-all duration-700 pointer-events-none select-none italic font-light">
                {number}
              </span>

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <span className="w-10 h-px bg-accent/30 group-hover:w-16 transition-all duration-700" />
                  <span className="font-serif text-accent text-xl italic">{number}</span>
                </div>
                
                <h3 className="font-sans text-lg md:text-xl font-bold text-offwhite uppercase tracking-[0.2em] mb-6 group-hover:text-accent transition-colors duration-500">
                  {title}
                </h3>
                
                <p className="font-sans text-offwhite/50 text-base md:text-lg leading-relaxed max-w-[90%]">
                  {body}
                </p>
              </div>

              {/* Interactive Corner Detail */}
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-700 translate-x-4 group-hover:translate-x-0">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-accent/40">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] as any }}
          className="mt-24"
        >
          <blockquote className="border-l border-accent/30 pl-8 md:pl-12 max-w-3xl">
            <p className="font-serif text-2xl md:text-4xl text-offwhite/90 font-light italic leading-snug">
              "The skin speaks the language the mind cannot always articulate. We listen to both."
            </p>
            <footer className="mt-6 font-sans text-[10px] uppercase tracking-[0.2em] text-offwhite/30">
              — Dr. Shrea Kapoor
            </footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
}
