'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Parallax effects
  const y1 = useTransform(scrollY, [0, 500], [0, -50]);
  const y2 = useTransform(scrollY, [0, 500], [0, 50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const headline = "The Science Of Mindful Dermatology";
  const words = headline.split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 40, rotateX: 45 },
    visible: { 
      opacity: 1, 
      y: 0, 
      rotateX: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }
    },
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-background"
    >
      {/* Texture & Light */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] contrast-150 brightness-100" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/p6.png")' }}></div>
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-sage/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-center relative z-10">
        
        {/* Left Content: Structured Text Stack */}
        <div className="lg:col-span-7 flex flex-col items-start md:pl-16">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="perspective-1000 space-y-12"
          >
            <div className="space-y-10">
              <h1 className="font-serif text-5xl md:text-7xl lg:text-[88px] font-light text-foreground leading-[1.1] max-w-4xl tracking-[-0.04em]">
                {words.map((word, i) => (
                  <span key={i} className="inline-block pb-1 mr-[0.25em]">
                    <motion.span 
                      variants={wordVariants}
                      className={`inline-block ${i === 2 || i === 3 ? 'italic text-accent/80' : ''}`}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 1 }}
                className="max-w-lg border-l border-sage/30 pl-12 space-y-8"
              >
                <p className="font-sans text-foreground/70 text-base md:text-lg leading-relaxed font-light">
                  Treating the skin you see and the stress you carry. Dr. Shrea Kapoor (MD, MA, LLB) pioneers a clinical approach that respects the biology of the self.
                </p>
                
                <div className="flex flex-wrap items-center gap-8">
                  <motion.a
                    href="#book"
                    whileHover={{ scale: 1.02, backgroundColor: 'var(--accent)' }}
                    className="bg-charcoal text-offwhite px-10 py-5 rounded-sm font-sans uppercase text-[10px] tracking-[0.2em] font-bold transition-colors duration-500"
                  >
                    Book Consultation
                  </motion.a>
                  <a 
                    href="#about" 
                    className="font-sans text-[10px] uppercase tracking-[0.2em] text-foreground/30 hover:text-accent transition-colors border-b border-transparent hover:border-accent/30 pb-1"
                  >
                    Our Philosophy
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>


        {/* Right Content: Asymmetric Dual Images (Aligned to Grid) */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end pr-4">
          <motion.div 
            style={{ y: y1 }}
            className="relative z-10 w-full lg:w-[420px] aspect-[4/5] rounded-lg overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] border border-foreground/5"
          >
            <Image 
              src="https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200" 
              alt="Elite Dermatology"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-accent/5 mix-blend-overlay"></div>
          </motion.div>

          {/* Floating Inset Image (More Structured Placement) */}
          <motion.div 
            style={{ y: y2 }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
            className="absolute -bottom-8 lg:-bottom-16 -left-4 lg:-left-20 w-[180px] lg:w-[240px] aspect-square rounded-lg overflow-hidden shadow-2xl z-20 border-[6px] border-background"
          >
            <Image 
              src="https://images.pexels.com/photos/7578803/pexels-photo-7578803.jpeg?auto=compress&cs=tinysrgb&w=1200" 
              alt="Clinical Detail"
              fill
              className="object-cover grayscale-[0.2]"
            />
          </motion.div>

          {/* Philosophy Badge 2.0 (Aligned to Image) */}
          <motion.div 
            style={{ y: y1 }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute top-12 -right-2 lg:-right-8 z-30 bg-white/40 backdrop-blur-md p-6 rounded-sm border border-foreground/5 max-w-[200px] hidden xl:block"
          >
            <div className="flex flex-col gap-3">
              <div className="w-12 h-px bg-accent"></div>
              <p className="font-serif italic text-2xl text-accent">Harvard</p>
              <p className="font-sans text-[9px] tracking-[0.2em] uppercase text-foreground/80 leading-relaxed">
                Mind-Body Institute <br />Clinical Excellence
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator (Structured) */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-12 left-6 md:left-16 flex flex-col items-center gap-6"
      >

        <div className="w-px h-24 bg-foreground/10 relative overflow-hidden">
          <motion.div 
            animate={{ y: [-96, 96] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-12 bg-accent/40"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
