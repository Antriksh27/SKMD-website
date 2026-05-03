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
    <section id="testimonials" className="min-h-[70vh] flex flex-col justify-center py-24 lg:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 mb-12 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h2 className="font-sans text-5xl md:text-[65px] lg:text-[80px] text-foreground leading-[1] tracking-[0.05em] uppercase font-light">
              The Patient <br />
              <span className="text-accent italic normal-case font-serif">Experience</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1 }}
            className="hidden lg:block max-w-xs text-foreground/60 font-sans text-xs leading-relaxed uppercase tracking-widest"
          >
            At SK|MD, results are delivered with medical precision and the warmth of a concierge retreat.
          </motion.div>
        </div>
      </div>

      {/* Auto Scroll Area */}
      <div className="relative w-full overflow-hidden py-8">
        <div className="flex w-max animate-scroll-x hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials, ...testimonials].map((item, index) => (
            <div
              key={index}
              className="flex-none w-[85vw] md:w-[480px] mx-6 bg-white p-10 md:p-12 flex flex-col justify-between min-h-[300px] border border-accent/5 shadow-xl shadow-foreground/[0.03] hover:shadow-2xl hover:shadow-foreground/[0.05] transition-all duration-700 relative overflow-hidden group rounded-sm"
            >
              {/* Decorative Quote Mark */}
              <span className="absolute -top-10 -left-6 font-serif text-[240px] text-accent/[0.05] pointer-events-none select-none group-hover:text-accent/[0.08] transition-colors duration-1000">
                &ldquo;
              </span>

              <div className="relative z-10">
                <p className="font-serif italic text-2xl md:text-3xl leading-relaxed text-foreground font-light">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-accent/10 pt-8">
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-accent">{item.author}</span>
                  <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-foreground/40 font-medium">{item.role}</span>
                </div>
                <div className="w-10 h-px bg-accent/30 group-hover:w-20 transition-all duration-1000 ease-in-out" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
