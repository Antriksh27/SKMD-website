'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const Footer = () => {
  const bezier = [0.22, 1, 0.36, 1];

  return (
    <footer className="bg-charcoal text-offwhite py-16 md:py-24 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row justify-between items-start gap-16 md:gap-0 border-b border-white/10 pb-20"
        >
          <div className="space-y-8">
            <h2 className="font-serif text-4xl font-bold tracking-[0.2em]">SK|MD</h2>
            <p className="max-w-xs font-sans text-sm text-offwhite/50 leading-relaxed font-light">
              Redefining the skin health dialogue through clinical science and psychodermatological mindfulness. Mumbai / Juhu.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-24">
            <div className="space-y-6">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Practice</h4>
              <ul className="space-y-4 text-[11px] uppercase tracking-[0.15em] text-offwhite/40">
                <li><Link href="#about" className="hover:text-accent transition-colors duration-300">Dr. Shrea Kapoor</Link></li>
                <li><Link href="#services" className="hover:text-accent transition-colors duration-300">The Three Pillars</Link></li>
                <li><Link href="#results" className="hover:text-accent transition-colors duration-300">Clinical Archive</Link></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Connect</h4>
              <ul className="space-y-4 text-[11px] uppercase tracking-[0.15em] text-offwhite/40">
                <li><Link href="#workshop" className="hover:text-accent transition-colors duration-300">Mind-Body Series</Link></li>
                <li><Link href="https://www.instagram.com/dr.shreakapoor" target="_blank" className="hover:text-accent transition-colors duration-300">Instagram</Link></li>
                <li><Link href="mailto:shrea.kapoor@gmail.com" className="hover:text-accent transition-colors duration-300">Consultation</Link></li>
              </ul>
            </div>
            <div className="space-y-6 col-span-2 md:col-span-1">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.3em] font-bold text-accent">Location</h4>
              <p className="text-[11px] uppercase tracking-[0.15em] text-offwhite/40 leading-relaxed">
                503-504 Royal Chambers<br />
                Gulmohar Rd, Juhu<br />
                Mumbai 400049
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="pt-12 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="flex gap-10">
            <Link href="/privacy" className="text-[10px] font-sans uppercase tracking-[0.2em] text-offwhite/20 hover:text-offwhite transition-colors duration-300">Privacy</Link>
            <Link href="/terms" className="text-[10px] font-sans uppercase tracking-[0.2em] text-offwhite/20 hover:text-offwhite transition-colors duration-300">Terms</Link>
          </div>
          
          <div className="flex flex-col md:items-end gap-2">
            <p className="text-[9px] font-sans uppercase tracking-[0.3em] text-offwhite/20">
              © 2026 SK|MD CLINIC. REFINING THE ART OF CLINICAL CARE.
            </p>

          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
