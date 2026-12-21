'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const bezier = [0.22, 1, 0.36, 1];

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Results', href: '/results' },
    { name: 'Contact', href: '/contact' }
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-md py-4 shadow-xl shadow-foreground/[0.03] border-b border-accent/5' 
            : 'bg-transparent py-8'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 lg:px-20 flex justify-between items-center">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex flex-col items-start leading-none z-50"
          >
            <span className="font-ovo text-2xl tracking-[0.3em] text-foreground">
              SK<span className="text-accent/60 mx-0.5">|</span>MD
            </span>
            <span className="font-sans text-[8px] uppercase tracking-[0.28em] text-accent font-semibold mt-1 whitespace-nowrap">
              Mindful Dermatology
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-12">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-sans text-[11px] font-bold uppercase tracking-[0.3em] text-foreground/60 hover:text-accent transition-all duration-500"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-foreground text-background px-10 py-4 rounded-full font-sans text-[11px] font-bold uppercase tracking-[0.3em] transition-all duration-500 hover:bg-accent hover:scale-105 active:scale-95 shadow-xl shadow-foreground/10"
            >
              Consultation
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-foreground z-50 relative p-2"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-2 w-7">
              <motion.span 
                animate={isOpen ? { rotate: 45, y: 10 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-[1.5px] bg-foreground block origin-center"
              />
              <motion.span 
                animate={isOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full h-[1.5px] bg-foreground block"
              />
              <motion.span 
                animate={isOpen ? { rotate: -45, y: -10 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-[1.5px] bg-foreground block origin-center"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-background z-[40] flex flex-col lg:hidden"
          >
            <div className="flex-1 flex flex-col justify-center px-12 gap-16">
              <div className="space-y-12">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="font-sans text-6xl text-foreground font-light tracking-tight uppercase hover:text-accent transition-all duration-500"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="pt-16 border-t border-accent/10"
              >
                <Link
                  href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="bg-foreground text-background px-12 py-6 rounded-full font-sans text-sm font-bold uppercase tracking-[0.3em] inline-block shadow-2xl shadow-foreground/20"
                >
                  Book Consultation
                </Link>
              </motion.div>
            </div>

            <div className="p-12 text-foreground/30 font-sans text-[10px] uppercase tracking-[0.4em] font-bold">
              © 2026 SK|MD Clinic. Mumbai / Juhu.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
