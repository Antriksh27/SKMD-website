'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const pillars = [
  {
    number: '01',
    title: 'Medical Diagnosis',
    body: "Every treatment begins with a thorough clinical assessment, understanding your skin's history, triggers, and systemic patterns.",
  },
  {
    number: '02',
    title: 'Psychological Context',
    body: 'Stress, anxiety, grief, hormones, and sleep all show up on your skin. Dr. Kapoor is one of the few dermatologists in India trained to treat this formally.',
  },
  {
    number: '03',
    title: 'Lifestyle Integration',
    body: 'Nutrition, sleep, and daily habits are addressed as first-line factors, not afterthoughts, in your personalised treatment journey.',
  },
  {
    number: '04',
    title: 'Advanced Targeted Treatment',
    body: 'Where needed, state-of-the-art laser, medical, and aesthetic procedures deliver precise, evidence-based results.',
  },
];

export function Philosophy() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const springProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  // Parallax for the header content
  const headerY = useTransform(springProgress, [0, 0.5], [50, 0]);
  const headerOpacity = useTransform(springProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      className="py-14 sm:py-16 lg:py-24 bg-offwhite text-foreground relative overflow-hidden"
    >
      {/* Dynamic Background Element */}
      <motion.div 
        style={{ 
            scale: useTransform(springProgress, [0, 1], [0.8, 1.2]),
            opacity: useTransform(springProgress, [0, 0.5, 1], [0.03, 0.07, 0.03])
        }}
        className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] border border-accent rounded-full -z-0 pointer-events-none"
      />

      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          
          {/* Left Column: Asymmetric Sticky Header */}
          <div className="lg:col-span-5 relative">
            <div className="lg:sticky lg:top-32">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5 }}
                className="mb-6"
              >

                <h2 className="font-sans text-3xl md:text-4xl lg:text-5xl text-foreground font-light leading-[1.05] tracking-[0.05em] uppercase mb-6">
                  The Mindful Dermatology
                  <br />
                  <span className="text-accent italic normal-case block mt-1">Approach</span>
                </h2>
                <div className="space-y-4">
                    <p className="font-sans text-foreground/70 leading-[1.6] text-xs md:text-sm font-light max-w-sm">
                    Psychodermatology is the bridge between the mind and the skin. At SK|MD Clinic,
                    it is not a specialty add-on; it is the foundation of every consultation.
                    </p>
                    <motion.div 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.8 }}
                        className="w-16 h-[1px] bg-accent/30 origin-left"
                    />
                </div>
              </motion.div>

              {/* Quote positioned asymmetrically */}
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 pt-6 border-t border-accent/10 max-w-sm hidden lg:block"
              >
                <blockquote className="relative">
                  <span className="absolute -top-3 -left-4 font-serif text-5xl text-accent/10">"</span>
                  <p className="font-serif text-lg text-foreground font-light italic leading-relaxed relative z-10">
                    The skin speaks the language the mind cannot always articulate. We listen to both.
                  </p>
                  <footer className="mt-4 flex items-center gap-3">
                    <div className="w-3 h-[1px] bg-accent/40" />
                    <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-foreground/40 font-bold">
                        Dr. Shrea Kapoor
                    </span>
                  </footer>
                </blockquote>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Premium Editorial List */}
          <div className="lg:col-span-7 pt-2 lg:pt-0">
            <div className="flex flex-col">
              {pillars.map(({ number, title, body }, i) => (
                <motion.div
                  key={number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex flex-col md:flex-row gap-3 md:gap-8 items-start py-6 md:py-10 border-t border-accent/5 transition-all duration-700 hover:bg-accent/[0.02] px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-sm ${i === pillars.length - 1 ? 'border-b' : ''}`}
                >
                  {/* Numeral with hover effect */}
                  <div className="relative pt-1">
                    <span className="font-serif text-2xl text-accent/30 group-hover:text-accent group-hover:scale-110 transition-all duration-500 block">
                        {number}
                    </span>
                    <motion.div 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                        className="absolute -bottom-1 left-0 h-[1px] bg-accent origin-left"
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="space-y-2.5 sm:space-y-3 flex-1">
                    <motion.h3 
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      className="font-sans uppercase tracking-[0.1em] text-lg md:text-xl text-foreground font-light group-hover:text-accent transition-colors duration-500"
                    >
                      {title}
                    </motion.h3>
                    <motion.p 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.15 }}
                      className="font-sans text-xs md:text-sm text-foreground/65 leading-relaxed font-light max-w-xl"
                    >
                      {body}
                    </motion.p>
                  </div>

                  {/* Geometric accent */}
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none hidden md:block">
                     <div className="w-1 h-1 rounded-full bg-accent/40" />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Mobile Quote */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mt-10 pt-8 border-t border-accent/10 lg:hidden px-2"
            >
              <blockquote className="relative pl-3">
                <span className="absolute -top-5 left-0 font-serif text-6xl text-accent/10">&ldquo;</span>
                <p className="font-serif text-xl sm:text-2xl text-foreground font-light italic leading-snug relative z-10">
                  The skin speaks the language the mind cannot always articulate. We listen to both.
                </p>
                <footer className="mt-5 flex items-center gap-4">
                  <div className="w-4 h-[1px] bg-accent/40" />
                  <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-foreground/40 font-bold">
                    Dr. Shrea Kapoor
                  </span>
                </footer>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

