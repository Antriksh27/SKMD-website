'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  // Asymmetric parallax
  const yImage1 = useTransform(scrollY, [0, 1000], [0, -100]);
  const yImage2 = useTransform(scrollY, [0, 1000], [0, 80]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[100dvh] flex items-center pt-28 pb-10 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Content - Asymmetric typographic tension */}
          <div className="lg:col-span-6 flex flex-col items-start lg:pl-10 xl:pl-16">
            
            {/* Trust Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 1 }}
              className="mb-4"
            >
              <p className="font-sans text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-accent font-medium">
                Harvard Mind-Body Institute Clinical Excellence
              </p>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl md:text-[60px] lg:text-[70px] leading-[0.9] text-foreground tracking-tight mb-6 font-light"
            >
              The Science Of <br />
              <span className="italic text-accent/90">Mindful</span><br />
              Dermatology
            </motion.h1>

            {/* Subtitle */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1.8 }}
              className="max-w-md"
            >
              <p className="font-sans text-foreground/60 text-sm md:text-base leading-[1.6] font-light mb-8">
                Treating the skin you see and the stress you carry. Dr. Shrea Kapoor (MD, MA, LLB) pioneers a clinical approach that respects the biology of the self.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <motion.a
                  href="#book"
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-[#d1b058] to-[#ab8732] text-white px-8 py-3 rounded-sm font-sans uppercase text-[10px] tracking-[0.2em] font-medium shadow-[0_10px_40px_rgba(201,164,74,0.15)] transition-all duration-500"
                >
                  Book Consultation
                </motion.a>
                <a 
                  href="#philosophy" 
                  className="font-sans text-[10px] uppercase tracking-[0.2em] text-foreground/50 hover:text-accent transition-colors pb-1 border-b border-transparent hover:border-accent/30"
                >
                  Our Philosophy
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Asymmetric Imagery & White Space */}
          <div className="lg:col-span-6 relative h-[300px] lg:h-[450px] w-full flex justify-end items-center mt-6 lg:mt-0 lg:-ml-10 xl:-ml-16">
            
            {/* Main Portrait Container */}
            <motion.div 
              style={{ y: yImage1 }}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6, duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[70%] lg:w-[60%] aspect-[3/4] z-10 overflow-hidden"
            >
              <Image 
                src="https://images.pexels.com/photos/3985329/pexels-photo-3985329.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Mindful Dermatology Clinic"
                fill
                className="object-cover object-center shadow-[0_40px_80px_-15px_rgba(0,0,0,0.05)] contrast-[0.95] sepia-[0.03] grayscale-[0.1]"
                priority
              />
            </motion.div>

            {/* Overlapping Glass Detail */}
            <motion.div 
              style={{ y: yImage2 }}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute bottom-6 left-6 lg:left-12 w-[220px] lg:w-[260px] aspect-[4/5] z-20 shadow-[0_30px_60px_rgba(0,0,0,0.08)] p-2 bg-white/30 backdrop-blur-2xl"
            >
              <div className="relative w-full h-full overflow-hidden">
                <Image 
                  src="https://images.pexels.com/photos/7578803/pexels-photo-7578803.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Clinical Environment"
                  fill
                  className="object-cover contrast-[0.95] sepia-[0.05] grayscale-[0.2] scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
