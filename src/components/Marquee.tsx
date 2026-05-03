'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const logos = [
  "/logos/1.png",
  "/logos/2.png",
  "/logos/3.png",
  "/logos/4.png",
  "/logos/5.png",
  "/logos/6.png",
  "/logos/7.png",
];

const Marquee = () => {
  return (
    <div className="bg-[#FDF9F6] py-8 overflow-hidden border-y border-foreground/5 relative flex w-full">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/p6.png")' }}></div>
      
      {/* First track */}
      <motion.div 
        className="flex whitespace-nowrap relative z-10 items-center shrink-0"
        animate={{ x: ['0%', '-100%'] }}
        transition={{ 
          repeat: Infinity, 
          duration: 35, 
          ease: "linear" 
        }}
      >
        {logos.map((logo, index) => (
          <div key={index} className="flex items-center mx-8 md:mx-12 hover:scale-105 transition-transform duration-500">
            <div className="relative h-20 w-32 md:h-28 md:w-44">
              <Image 
                src={logo} 
                alt={`Partner Logo ${index + 1}`}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        ))}
      </motion.div>

      {/* Second track for seamless looping */}
      <motion.div 
        className="flex whitespace-nowrap relative z-10 items-center shrink-0"
        animate={{ x: ['0%', '-100%'] }}
        transition={{ 
          repeat: Infinity, 
          duration: 35, 
          ease: "linear" 
        }}
      >
        {logos.map((logo, index) => (
          <div key={`duplicate-${index}`} className="flex items-center mx-8 md:mx-12 hover:scale-105 transition-transform duration-500">
            <div className="relative h-20 w-32 md:h-28 md:w-44">
              <Image 
                src={logo} 
                alt={`Partner Logo Duplicate ${index + 1}`}
                fill
                className="object-contain"
                unoptimized
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
