'use client';

import { motion } from 'framer-motion';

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
  return (
    <section id="testimonials" className="min-h-[70vh] flex flex-col justify-center py-16 bg-white overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 mb-8 md:mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            className="max-w-2xl"
          >

            <h2 className="font-serif text-5xl md:text-[60px] lg:text-[70px] text-charcoal leading-[0.9] tracking-tight font-light">
              The Clinical <br />
              <span className="italic text-accent">Gallery Experience</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
            className="hidden md:block max-w-xs text-charcoal/50 font-sans text-xs leading-[1.6]"
          >
            At SK|MD, we believe clinical results should be delivered with the warmth of a concierge and the eye of a curator.
          </motion.div>
        </div>
      </div>

      {/* Auto Scroll Area */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="flex w-max animate-scroll-x hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials, ...testimonials].map((item, index) => (
            <div
              key={index}
              className="flex-none w-[85vw] md:w-[450px] mx-4 bg-white p-6 md:p-8 flex flex-col justify-between min-h-[250px] border border-charcoal/5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              {/* Decorative Quote Mark */}
              <span className="absolute -top-6 -left-4 font-serif text-[180px] text-accent/[0.08] pointer-events-none select-none group-hover:text-accent/[0.12] transition-colors duration-700">
                &ldquo;
              </span>

              <div className="relative z-10">
                <p className="font-serif italic text-xl md:text-2xl leading-[1.4] text-charcoal font-light">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-charcoal/5 pt-6">
                <div className="flex flex-col">
                  <span className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-accent">{item.author}</span>
                  <span className="font-sans text-[9px] uppercase tracking-[0.15em] text-charcoal/40 mt-1">{item.role}</span>
                </div>
                <div className="w-8 h-px bg-accent/40 group-hover:w-16 transition-all duration-700 ease-in-out" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
