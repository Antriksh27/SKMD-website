'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    quote: "Dr. Shrea Kapoor provides amazing guidance for both skin and hair. The team’s support truly helps you regain your confidence.",
    author: "Ananya S.",
    role: "Dermatology Patient"
  },
  {
    quote: "The clinical expertise here is unparalleled. My skin has never looked more luminous.",
    author: "Julianne M.",
    role: "Aesthetic Client"
  },
  {
    quote: "The concierge service made the entire experience feel like a retreat rather than a procedure.",
    author: "David H.",
    role: "Concierge Wellness"
  },
  {
    quote: "A transformative approach to skincare. The mind-body connection is handled with such elegance and medical rigor.",
    author: "Riya K.",
    role: "Holistic Health Advocate"
  }
];

const Testimonials = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollXProgress } = useScroll({
    container: containerRef
  });

  const scaleX = useTransform(scrollXProgress, [0, 1], [0, 1]);

  const bezier = [0.22, 1, 0.36, 1];

  return (
    <section id="results" className="py-24 md:py-32 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-16 md:mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            className="max-w-2xl"
          >

            <h2 className="font-serif text-5xl md:text-7xl text-charcoal leading-tight tracking-tight">
              The Clinical <br />
              <span className="italic">Gallery Experience</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
            className="hidden md:block max-w-xs text-charcoal/50 font-sans text-sm leading-relaxed"
          >
            At SK|MD, we believe clinical results should be delivered with the warmth of a concierge and the eye of a curator.
          </motion.div>
        </div>
      </div>

      {/* Horizontal Scroll Area */}
      <div className="relative">
        <motion.div 
          ref={containerRef}
          className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-8 px-6 md:px-[12.5vw] cursor-grab active:cursor-grabbing pb-12"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              className="flex-none w-[85vw] md:w-[600px] snap-center bg-white p-10 md:p-16 flex flex-col justify-between min-h-[450px] shadow-[0_20px_40px_rgba(26,26,26,0.03)] relative overflow-hidden group"
            >
              {/* Decorative Quote Mark */}
              <span className="absolute -top-10 -left-6 font-serif text-[240px] text-charcoal/[0.03] pointer-events-none select-none">
                &ldquo;
              </span>

              <div className="relative z-10">
                <p className="font-serif italic text-3xl md:text-4xl leading-[1.4] text-charcoal font-light">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-charcoal/5 pt-8">
                <div className="flex flex-col">
                  <span className="font-sans text-sm font-bold uppercase tracking-[0.2em] text-charcoal">{item.author}</span>
                  <span className="font-sans text-[10px] uppercase tracking-[0.15em] text-charcoal/40 mt-1">{item.role}</span>
                </div>
                <div className="w-12 h-px bg-accent/30 group-hover:w-20 transition-all duration-700 ease-in-out" />
              </div>
            </motion.div>
          ))}
          
          {/* Spacer for end of scroll */}
          <div className="flex-none w-[10vw] md:w-[12.5vw]" />
        </motion.div>

        {/* Progress Bar Container */}
        <div className="container mx-auto px-6 md:px-12 mt-8">
          <div className="flex items-center gap-12">
            <div className="relative w-48 h-[1px] bg-charcoal/10">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-accent"
                style={{ scaleX, originX: 0 }}
              />
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => containerRef.current?.scrollBy({ left: -400, behavior: 'smooth' })}
                className="text-charcoal/40 hover:text-accent transition-colors p-2"
                aria-label="Previous testimonial"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button 
                onClick={() => containerRef.current?.scrollBy({ left: 400, behavior: 'smooth' })}
                className="text-charcoal/40 hover:text-accent transition-colors p-2"
                aria-label="Next testimonial"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
