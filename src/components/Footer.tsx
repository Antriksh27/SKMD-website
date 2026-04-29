'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row justify-between items-start gap-12 pb-12"
        >
          {/* Brand Column */}
          <div className="space-y-6 max-w-sm">
            <h2 className="font-serif text-4xl tracking-wide font-light text-white">
              SK<span className="text-accent/60 mx-1">|</span>MD
            </h2>
            <p className="font-sans text-[11px] text-white/50 leading-[2] font-light tracking-wide">
              Redefining the skin health dialogue through clinical science and psychodermatological mindfulness.
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-20">
            <div className="space-y-8">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-accent">Practice</h4>
              <ul className="space-y-4 text-[11px] uppercase tracking-[0.2em] text-white/50 font-medium">
                <li><Link href="#about" className="hover:text-white transition-colors duration-300">Dr. Shrea Kapoor</Link></li>
                <li><Link href="#services" className="hover:text-white transition-colors duration-300">The Three Pillars</Link></li>
                <li><Link href="#results" className="hover:text-white transition-colors duration-300">Clinical Archive</Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-accent">Connect</h4>
              <ul className="space-y-4 text-[11px] uppercase tracking-[0.2em] text-white/50 font-medium">
                <li><Link href="#workshop" className="hover:text-white transition-colors duration-300">Mind-Body Series</Link></li>
                <li><Link href="https://www.instagram.com/dr.shreakapoor" target="_blank" className="hover:text-white transition-colors duration-300">Instagram</Link></li>
                <li><Link href="mailto:shrea.kapoor@gmail.com" className="hover:text-white transition-colors duration-300">Consultation</Link></li>
              </ul>
            </div>
            <div className="space-y-8 col-span-2 md:col-span-1">
              <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] font-medium text-accent">Location</h4>
              <p className="font-sans text-[11px] tracking-[0.2em] text-white/50 leading-[2.5] uppercase">
                503-504 Royal Chambers<br />
                Gulmohar Rd, Juhu<br />
                Mumbai 400049
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1 }}
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-8 relative"
        >
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          
          <div className="flex gap-10">
            <Link href="/privacy" className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/30 hover:text-white transition-colors duration-300">Privacy</Link>
            <Link href="/terms" className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/30 hover:text-white transition-colors duration-300">Terms</Link>
          </div>
          
          <div className="flex flex-col md:items-end gap-2">
            <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-white/30 font-medium">
              © {new Date().getFullYear()} SK|MD CLINIC. REFINING THE ART OF CLINICAL CARE.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
