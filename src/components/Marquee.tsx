'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const logos = [
  { src: '/logos/1.png', alt: 'Logo 1', className: 'scale-110' },
  { src: '/logos/2.png', alt: 'Logo 2', className: 'scale-90' },
  { src: '/logos/3.png', alt: 'Logo 3', className: 'scale-90' },
  { src: '/logos/4.png', alt: 'Logo 4', className: 'scale-90' },
  { src: '/logos/5.png', alt: 'Logo 5', className: 'scale-110' },
  { src: '/logos/6.png', alt: 'Logo 6', className: 'scale-90' },
  { src: '/logos/7.png', alt: 'Logo 7', className: 'scale-90' },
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
          duration: 40, 
          ease: "linear" 
        }}
      >
        {logos.map((logo, index) => (
          <div key={index} className="flex items-center justify-center mx-8 md:mx-16 hover:scale-105 transition-transform duration-500">
            <div className="relative w-32 h-16 md:w-40 md:h-20 lg:w-48 lg:h-24 flex items-center justify-center">
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className={`object-contain w-full h-full filter contrast-125 brightness-95 ${logo.className || ''}`} 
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
          duration: 40, 
          ease: "linear" 
        }}
      >
        {logos.map((logo, index) => (
          <div key={`duplicate-${index}`} className="flex items-center justify-center mx-8 md:mx-16 hover:scale-105 transition-transform duration-500">
            <div className="relative w-32 h-16 md:w-40 md:h-20 lg:w-48 lg:h-24 flex items-center justify-center">
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className={`object-contain w-full h-full filter contrast-125 brightness-95 ${logo.className || ''}`} 
              />
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
