'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Workshop = () => {
  return (
    <section id="workshop" className="relative h-[100dvh] flex items-center pt-24 pb-8 bg-[#F4F3F0] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative z-10 aspect-square overflow-hidden bg-[#F4F3F0] shadow-[0_40px_80px_rgba(0,0,0,0.05)]">
              <motion.div
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full"
              >
                <Image 
                  src="https://images.pexels.com/photos/5938437/pexels-photo-5938437.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                  alt="Apothecary Clinic"
                  fill
                  className="object-cover contrast-[0.95] sepia-[0.05] grayscale-[0.1]"
                />
              </motion.div>
            </div>
            {/* Minimal Accent */}
            <div className="absolute -left-4 top-8 bottom-8 w-[1px] bg-accent/20 hidden md:block" />
          </motion.div>

          {/* Right Column: Text */}
          <div className="lg:col-span-7 space-y-8 lg:pl-10">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-[1px] bg-accent" />
                <span className="font-sans tracking-[0.3em] text-[9px] md:text-[10px] uppercase text-accent font-medium">
                  The Harvard-Inspired Series
                </span>
              </div>
              <h2 className="font-serif text-5xl md:text-[60px] lg:text-[70px] text-charcoal leading-[0.9] tracking-tight font-light">
                Mind-Body <br /><span className="italic text-accent/90">Resiliency</span>
              </h2>
              
              <p className="font-sans text-sm md:text-base text-foreground/60 max-w-lg leading-[1.6] font-light pt-2">
                Join Dr. Kapoor for a curated masterclass on the biology of stress and skin health—based on her clinical training at Harvard’s Mind-Body Institute.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-8 pt-4"
            >
              <motion.a 
                href="#reserve"
                whileHover={{ scale: 1.02 }}
                className="border border-charcoal text-charcoal px-8 py-3 rounded-sm font-sans uppercase text-[9px] tracking-[0.25em] font-medium hover:bg-charcoal hover:text-white transition-all duration-500"
              >
                Reserve Your Seat
              </motion.a>
              <a 
                href="#curriculum"
                className="font-sans text-[9px] uppercase tracking-[0.25em] text-foreground/50 hover:text-accent transition-colors pb-1 border-b border-transparent hover:border-accent/30"
              >
                View Curriculum
              </a>
            </motion.div>

            {/* Details List */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="pt-8 border-t border-charcoal/10 grid grid-cols-1 sm:grid-cols-3 gap-6"
            >
              <div className="space-y-2">
                <p className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold text-accent">Capacity</p>
                <p className="font-serif text-lg text-charcoal">Twelve Seats</p>
              </div>
              <div className="space-y-2">
                <p className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold text-accent">Location</p>
                <p className="font-serif text-lg text-charcoal">Mayfair Suite</p>
              </div>
              <div className="space-y-2">
                <p className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase font-bold text-accent">Inclusion</p>
                <p className="font-serif text-lg text-charcoal">Apothecary Kit</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Workshop;
