'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const CTA = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section 
      ref={sectionRef}
      id="consultation-cta" 
      className="relative py-16 sm:py-24 lg:py-32 bg-accent overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 scale-110 opacity-50"
        style={{ 
          backgroundImage: 'url("/hero-bg.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y
        }}
      />

      {/* Sage Green Tint Overlay */}
      <div className="absolute inset-0 bg-accent opacity-40 z-0" />

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 opacity-10 mix-blend-multiply pointer-events-none z-10" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-background/20 to-transparent z-10" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-background/20 to-transparent z-10" />

      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-20 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 sm:space-y-8"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 sm:w-12 h-[1px] bg-background/60" />
                <h4 className="text-background tracking-[0.3em] sm:tracking-[0.4em] uppercase text-[10px] font-bold">
                  YOUR NEXT STEP
                </h4>
              </div>
              
              <h2 className="text-background leading-[1.05] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light uppercase">
                Elevate your <br />
                <span className="font-accent italic text-background/90 tracking-normal normal-case">Skin Health</span>
              </h2>
              
              <p className="text-sm lg:text-base text-background/85 max-w-md font-light leading-relaxed">
                Ready to understand your skin? Your first consultation is a conversation, not a procedure. Dr. Kapoor will listen to your history, examine your skin, and build a plan that treats the cause, not just the surface.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-5 sm:gap-8"
            >
              <motion.a 
                href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group relative overflow-hidden bg-background text-accent px-8 sm:px-10 py-4 rounded-full font-sans uppercase text-[10px] tracking-[0.3em] font-bold shadow-2xl transition-all duration-500 text-center"
              >
                <span className="relative z-10">Book Consultation</span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out" />
              </motion.a>
              <Link 
                href="/contact"
                className="font-sans text-[10px] uppercase tracking-[0.3em] text-background/80 hover:text-background transition-colors pb-1 border-b border-background/30 hover:border-background self-start sm:self-auto py-1"
              >
                View Contact Info
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Elegant Image Framing */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative hidden md:block"
          >
            <div className="w-4/5 lg:w-3/4 ml-auto relative">
              <div className="relative aspect-[3/4] rounded-t-full overflow-hidden border-[4px] border-background/20 shadow-2xl">
                <div className="absolute inset-0 bg-accent/20 mix-blend-overlay z-10" />
                <Image 
                  src="/pexels-shiny-diamond-3762876.jpg" 
                  alt="Clinical Consultation"
                  fill
                  className="object-cover contrast-[1.1] hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
              
              {/* Floating Decorative Elements */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-background p-4 rounded-full shadow-2xl border border-accent/10"
              >
                <div className="w-10 h-10 rounded-full border border-accent/30 flex items-center justify-center">
                  <span className="font-accent italic text-accent text-lg">SK</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default CTA;
