'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="min-h-[100dvh] flex items-center pt-24 pb-32 bg-[#F4F3F0] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 relative h-[60vh] lg:h-[80vh] max-h-[800px] w-full"
          >
            <div className="relative w-full h-full overflow-hidden">
              <motion.div
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full relative"
              >
                <Image 
                  src="/dr-kapoor.avif" 
                  alt="Dr. Shrea Kapoor"
                  fill
                  className="object-cover object-top contrast-[0.95] sepia-[0.05] grayscale-[0.1] hover:grayscale-0 transition-all duration-1000"
                />
              </motion.div>
              
              {/* Minimal Fade Overlays */}
              {/* Right Fade (Towards text) */}
              <div className="absolute inset-y-0 right-0 w-12 md:w-16 bg-gradient-to-r from-transparent to-[#F4F3F0] z-10" />
              {/* Bottom Fade */}
              <div className="absolute inset-x-0 bottom-0 h-12 md:h-16 bg-gradient-to-t from-[#F4F3F0] to-transparent z-10" />
              {/* Top Fade */}
              <div className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[#F4F3F0] to-transparent z-10" />
              {/* Left Fade */}
              <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-l from-transparent to-[#F4F3F0] z-10" />
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 flex flex-col space-y-12"
          >
            <div className="max-w-3xl">

              <h2 className="font-serif text-5xl md:text-[60px] lg:text-[70px] leading-[0.9] text-foreground mb-12 tracking-tight font-light">
                The Science of the <span className="italic text-accent/90 md:block">Mind–Skin Connection</span>
              </h2>
              
              <div className="space-y-10">
                <p className="font-sans text-sm md:text-base leading-[1.8] text-foreground/80 font-light max-w-2xl">
                  Dr. Kapoor is a pioneer in <span className="italic font-medium text-charcoal">Psychodermatology</span> — holding a Level 1 Diploma from ESDaP and training at Harvard’s Mind-Body Institute for Stress Management.
                </p>
                
                <div className="py-2">
                  <blockquote className="font-serif italic text-xl md:text-2xl text-foreground/90 leading-snug border-l-2 border-accent/40 pl-8 max-w-2xl">
                    "Skin health is a dialogue between the internal and the external. We listen to both."
                  </blockquote>
                </div>
                
                <p className="font-sans text-sm md:text-base leading-[1.8] text-foreground/70 font-light max-w-2xl">
                  At SK|MD, we move beyond surface-level aesthetics. Our practice integrates clinical dermatology with psychological well-being, acknowledging that the skin you see reflects the stress you carry. Trained across Harvard, Rome, and San Diego, Dr. Kapoor brings global clinical rigor to Mumbai.
                </p>
              </div>
            </div>

            {/* Feature Mini-Grid - Elegant Asymmetric List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 pt-12 border-t border-foreground/5 relative max-w-3xl">
              <div className="space-y-3">
                <h4 className="font-serif text-xl md:text-2xl text-charcoal">Academic Excellence</h4>
                <p className="font-sans text-[9px] md:text-[10px] text-foreground/60 leading-relaxed uppercase tracking-[0.15em]">
                  Research contributor at Johns Hopkins and Wellman Laboratory, Harvard.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-serif text-xl md:text-2xl text-charcoal">Global Expertise</h4>
                <p className="font-sans text-[9px] md:text-[10px] text-foreground/60 leading-relaxed uppercase tracking-[0.15em]">
                  International training in laser surgery and advanced aesthetics across Europe and the USA.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
