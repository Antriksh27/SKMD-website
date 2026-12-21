'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-foreground text-background pt-14 sm:pt-20 lg:pt-24 pb-10 sm:pb-12 overflow-hidden border-t border-accent/10">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row justify-between items-start gap-10 lg:gap-16 pb-12 sm:pb-16"
        >
          {/* Brand Column */}
          <div className="space-y-5 sm:space-y-8 max-w-sm">
            <div className="space-y-1.5">
              <h2 className="font-ovo text-3xl sm:text-4xl tracking-[0.2em] uppercase text-background leading-none">
                SK<span className="text-accent/60 mx-1">|</span>MD
              </h2>
              <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-accent font-semibold">
                Mindful Dermatology
              </p>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <p className="font-sans text-[11px] text-background/50 leading-relaxed font-light tracking-[0.14em] sm:tracking-widest uppercase">
                Redefining the skin health dialogue through clinical science and psychodermatological mindfulness.
              </p>
              <p className="font-sans text-[11px] text-background/60 tracking-[0.14em] sm:tracking-widest uppercase font-medium">
                MMC Registration No: 2017 / 01 / 0053
              </p>
            </div>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 sm:gap-10 lg:gap-16 w-full lg:w-auto">
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <h4 className="font-sans text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.4em] font-bold text-accent">Practice</h4>
              <ul className="space-y-3 sm:space-y-4 text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.25em] lg:tracking-[0.3em] text-background/60 font-medium">
                <li><Link href="/about" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Dr. Shrea Kapoor</Link></li>
                <li><Link href="/services" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">The Three Pillars</Link></li>
                <li><Link href="/results" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Clinical Archive</Link></li>
              </ul>
            </div>
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <h4 className="font-sans text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.4em] font-bold text-accent">Services</h4>
              <ul className="space-y-3 sm:space-y-4 text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.25em] lg:tracking-[0.3em] text-background/60 font-medium">
                <li><Link href="/services/skin" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Skin</Link></li>
                <li><Link href="/services/hair" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Hair</Link></li>
                <li><Link href="/services/mind-skin" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Mind-Skin</Link></li>
              </ul>
            </div>
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <h4 className="font-sans text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.4em] font-bold text-accent">Connect</h4>
              <ul className="space-y-3 sm:space-y-4 text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.25em] lg:tracking-[0.3em] text-background/60 font-medium">
                <li><Link href="/contact" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Contact Clinic</Link></li>
                <li><Link href="https://www.instagram.com/dr.shreakapoor" target="_blank" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Instagram</Link></li>
                <li><Link href="https://web.docterz.in/#/clinics/5263/book_online_appointment" target="_blank" rel="noopener noreferrer" className="inline-block py-0.5 hover:text-accent transition-colors duration-500">Book Appointment</Link></li>
              </ul>
            </div>
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <h4 className="font-sans text-[11px] uppercase tracking-[0.25em] sm:tracking-[0.4em] font-bold text-accent">Location</h4>
              <p className="font-sans text-[11px] tracking-[0.16em] sm:tracking-[0.25em] lg:tracking-[0.3em] text-background/60 leading-relaxed uppercase">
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
          className="pt-8 sm:pt-10 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-10 relative border-t border-background/10 text-center md:text-left"
        >
          <div className="flex gap-8 sm:gap-12">
            <Link href="/privacy" className="text-[10px] font-sans uppercase tracking-[0.25em] sm:tracking-[0.4em] text-background/40 hover:text-background transition-colors duration-500 py-1">Privacy</Link>
            <Link href="/terms" className="text-[10px] font-sans uppercase tracking-[0.25em] sm:tracking-[0.4em] text-background/40 hover:text-background transition-colors duration-500 py-1">Terms</Link>
          </div>

          <div className="flex flex-col md:items-end gap-2">
            <p className="text-[10px] font-sans uppercase tracking-[0.2em] sm:tracking-[0.4em] text-background/40 font-bold">
              © {new Date().getFullYear()} SK|MD CLINIC. THE ART OF CLINICAL CARE.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
