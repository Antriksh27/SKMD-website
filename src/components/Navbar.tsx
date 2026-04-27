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
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Results', href: '#results' },
    { name: 'Workshop', href: '#workshop' }
  ];

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-offwhite/95 backdrop-blur-md py-3 shadow-sm' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link 
            href="/" 
            className="font-serif font-bold text-xl tracking-[0.2em] text-charcoal z-50"
          >
            SK|MD
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal/70 hover:text-charcoal transition-colors duration-300"
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="#book"
              className="bg-accent text-white px-8 py-3 rounded-sm font-sans text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-charcoal z-50 relative p-2"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5 w-6">
              <motion.span 
                animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as any }}
                className="w-full h-px bg-charcoal block"
              />
              <motion.span 
                animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full h-px bg-charcoal block"
              />
              <motion.span 
                animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as any }}
                className="w-full h-px bg-charcoal block"
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as any }}
            className="fixed inset-0 bg-offwhite z-[40] flex flex-col md:hidden"
          >
            <div className="flex-1 flex flex-col justify-center px-10 gap-12">
              <div className="space-y-8">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as any }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="font-serif text-5xl text-charcoal hover:italic transition-all duration-300 block"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5, ease: [0.22, 1, 0.36, 1] as any }}
                className="pt-12 border-t border-charcoal/10"
              >
                <Link
                  href="#book"
                  onClick={() => setIsOpen(false)}
                  className="bg-accent text-white px-10 py-5 rounded-sm font-sans text-xs font-bold uppercase tracking-[0.2em] inline-block shadow-2xl"
                >
                  Book Consultation
                </Link>
              </motion.div>
            </div>

            <div className="p-10 text-charcoal/30 font-sans text-[10px] uppercase tracking-[0.2em]">
              © 2026 SK|MD Clinic. Mumbai / Juhu.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
