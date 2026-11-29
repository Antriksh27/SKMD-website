'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-24 pb-12 overflow-hidden border-t border-accent/10">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row justify-between items-start gap-16 pb-16"
        >
          {/* Brand Column */}
          <div className="space-y-8 max-w-sm">
            <h2 className="font-ovo text-4xl tracking-[0.2em] uppercase text-background">
              SK<span className="text-accent/60 mx-1">|</span>MD
            </h2>
            <div className="space-y-4">
              <p className="font-sans text-[11px] text-background/50 leading-relaxed font-light tracking-widest uppercase">
                Redefining the skin health dialogue through clinical science and psychodermatological mindfulness.
              </p>
              <p className="font-sans text-[11px] text-background/60 tracking-widest uppercase font-medium">
                MMC Registration No: 2017 / 01 / 0053
              </p>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 lg:gap-24">
            <div className="space-y-8">
              <h4 className="font-sans text-[11px] uppercase tracking-[0.4em] font-bold text-accent">Practice</h4>
              <ul className="space-y-4 text-[11px] uppercase tracking-[0.3em] text-background/60 font-medium">
                <li><Link href="/about" className="hover:text-accent transition-colors duration-500">Dr. Shrea Kapoor</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors duration-500">The Three Pillars</Link></li>
                <li><Link href="/results" className="hover:text-accent transition-colors duration-500">Clinical Archive</Link></li>
              </ul>
            </div>
            <div className="space-y-8">
              <h4 className="font-sans text-[11px] uppercase tracking-[0.4em] font-bold text-accent">Connect</h4>
              <ul className="space-y-4 text-[11px] uppercase tracking-[0.3em] text-background/60 font-medium">
                <li><Link href="/contact" className="hover:text-accent transition-colors duration-500">Contact Clinic</Link></li>
                <li><Link href="https://www.instagram.com/dr.shreakapoor" target="_blank" className="hover:text-accent transition-colors duration-500">Instagram</Link></li>
                <li><Link href="https://web.docterz.in/#/clinics/5263/book_online_appointment" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors duration-500">Book Appointment</Link></li>
              </ul>
            </div>
            <div className="space-y-8 col-span-2 md:col-span-1">
              <h4 className="font-sans text-[11px] uppercase tracking-[0.4em] font-bold text-accent">Location</h4>
              <p className="font-sans text-[11px] tracking-[0.3em] text-background/60 leading-relaxed uppercase">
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
          transition={{ delay: 0.4, duration: 1.5 }}
          className="pt-10 flex flex-col md:flex-row justify-between items-center gap-10 relative border-t border-background/10"
        >
          <div className="flex gap-12">
            <Link href="/privacy" className="text-[10px] font-sans uppercase tracking-[0.4em] text-background/30 hover:text-background transition-colors duration-500">Privacy</Link>
            <Link href="/terms" className="text-[10px] font-sans uppercase tracking-[0.4em] text-background/30 hover:text-background transition-colors duration-500">Terms</Link>
          </div>
          
          <div className="flex flex-col md:items-end gap-2">
            <p className="text-[10px] font-sans uppercase tracking-[0.4em] text-background/30 font-bold">
              © {new Date().getFullYear()} SK|MD CLINIC. THE ART OF CLINICAL CARE.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
