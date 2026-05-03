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
  return (
    <section
      id="philosophy"
      className="min-h-screen flex items-center py-24 bg-background text-foreground relative overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left Column: Asymmetric Sticky Header */}
          <div className="lg:col-span-5 relative">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="mb-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-6 h-[1px] bg-accent" />
                  <p className="font-sans text-[10px] md:text-[11px] tracking-[0.4em] uppercase text-accent font-medium">
                  The SK|MD Approach
                </p>
                </div>
                <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl text-foreground font-light leading-[1.1] tracking-[0.05em] uppercase mb-8">
                  Skin health is
                  <br />
                  <span className="text-accent italic normal-case">whole-body health</span>
                </h2>
                <p className="font-sans text-foreground/70 leading-[1.6] text-sm md:text-base font-light max-w-sm">
                  Psychodermatology is the bridge between the mind and the skin. At SK|MD Clinic,
                  it is not a specialty add-on — it is the foundation of every consultation.
                </p>
              </motion.div>

              {/* Quote positioned asymmetrically */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 pt-6 border-t border-charcoal/10 max-w-sm hidden lg:block"
              >
                <blockquote className="relative">
                  <span className="absolute -top-4 -left-4 font-serif text-5xl text-accent/20">"</span>
                  <p className="font-serif text-lg text-charcoal font-light italic leading-snug relative z-10">
                    The skin speaks the language the mind cannot always articulate. We listen to both.
                  </p>
                  <footer className="mt-4 font-sans text-[8px] uppercase tracking-[0.2em] text-foreground/40 font-bold">
                    — Dr. Shrea Kapoor
                  </footer>
                </blockquote>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Premium Editorial List */}
          <div className="lg:col-span-7 pt-4 lg:pt-0">
            <div className="flex flex-col">
              {pillars.map(({ number, title, body }, i) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: i * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className={`group flex flex-col md:flex-row gap-6 md:gap-10 items-start py-6 md:py-8 border-t border-charcoal/10 transition-colors duration-500 hover:bg-[#F4F3F0]/40 px-4 -mx-4 rounded-sm ${i === pillars.length - 1 ? 'border-b' : ''}`}
                >
                  {/* Numeral */}
                  <div className="font-serif text-2xl text-accent/50 group-hover:text-accent transition-colors duration-500 min-w-[2.5rem] pt-1">
                    {number}
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-2 flex-1">
                    <h3 className="font-serif text-xl md:text-2xl text-charcoal tracking-tight group-hover:text-accent transition-colors duration-500">
                      {title}
                    </h3>
                    <p className="font-sans text-xs md:text-sm text-foreground/60 leading-relaxed font-light">
                      {body}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile Quote */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="mt-12 pt-8 border-t border-charcoal/10 lg:hidden px-4"
            >
              <blockquote className="relative">
                <span className="absolute -top-6 -left-4 font-serif text-6xl text-accent/20">"</span>
                <p className="font-serif text-xl text-charcoal font-light italic leading-snug relative z-10">
                  The skin speaks the language the mind cannot always articulate. We listen to both.
                </p>
                <footer className="mt-4 font-sans text-[9px] uppercase tracking-[0.2em] text-foreground/40 font-bold">
                  — Dr. Shrea Kapoor
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
