'use client';

import { motion } from 'framer-motion';

const Workshop = () => {
  const bezier = [0.22, 1, 0.36, 1];

  return (
    <section id="workshop" className="relative py-24 md:py-32 bg-sage overflow-hidden">
      {/* Noise Texture & Background Decorative Elements */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none contrast-125 brightness-110" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/p6.png")' }}></div>
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-48 h-48 border border-white rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 border border-white rounded-full opacity-50"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Harmony Icon Decoration */}
          <div className="flex justify-center mb-4">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as any }}
              className="w-px bg-white/30"
            />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            className="space-y-6"
          >
            <span className="font-sans tracking-[0.4em] text-[10px] uppercase text-white/80 block font-bold">
              The Harvard-Inspired Series
            </span>
            <h2 className="font-serif text-4xl md:text-7xl text-white leading-tight font-light tracking-tighter">
              Mind-Body <br /><span className="italic">Resiliency</span>
            </h2>
            
            <div className="flex justify-center items-center gap-4 py-4">
              <div className="h-px w-8 bg-white/20"></div>
              <div className="w-2 h-2 rounded-full bg-accent"></div>
              <div className="h-px w-8 bg-white/20"></div>
            </div>

            <p className="font-sans text-base md:text-xl text-offwhite max-w-2xl mx-auto leading-relaxed font-light opacity-90">
              Join Dr. Kapoor for a curated masterclass on the biology of stress and skin health—based on her clinical training at Harvard’s Mind-Body Institute.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            className="flex flex-col sm:flex-row items-center justify-center gap-10 pt-8"
          >
            <motion.a 
              href="#reserve"
              whileHover={{ scale: 1.05, backgroundColor: '#FAF8F5' }}
              whileTap={{ scale: 0.95 }}
              className="bg-offwhite text-charcoal px-12 py-6 rounded-sm font-sans uppercase text-[10px] tracking-[0.2em] font-bold shadow-2xl transition-all duration-500"
            >
              Reserve Your Seat
            </motion.a>
            <a 
              href="#curriculum"
              className="text-white border-b border-white/20 pb-1 font-sans uppercase text-[10px] tracking-[0.2em] hover:border-white transition-all duration-300"
            >
              View Curriculum
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 1 }}
            className="pt-24 grid grid-cols-1 md:grid-cols-3 gap-16 text-white/60"
          >
            <div className="space-y-3">
              <p className="text-[9px] tracking-[0.3em] uppercase font-bold text-white/30">Limited Capacity</p>
              <p className="font-serif italic text-xl text-white">Twelve Seats Only</p>
            </div>
            <div className="space-y-3">
              <p className="text-[9px] tracking-[0.3em] uppercase font-bold text-white/30">Location</p>
              <p className="font-serif italic text-xl text-white">Mayfair Gallery Suite</p>
            </div>
            <div className="space-y-3">
              <p className="text-[9px] tracking-[0.3em] uppercase font-bold text-white/30">Inclusion</p>
              <p className="font-serif italic text-xl text-white">Curated Apothecary Kit</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Workshop;
