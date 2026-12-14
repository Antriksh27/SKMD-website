'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const logos = [
  { src: '/logos/1.png', alt: 'University of Mumbai', name: 'University of Mumbai', className: 'scale-110' },
  { src: '/logos/2.png', alt: 'IADVL', name: 'IADVL', className: 'scale-90' },
  { src: '/logos/3.png', alt: 'Cosmectic Dermetaology Society (INDIA)', name: 'Cosmectic Dermetaology Society (INDIA)', className: 'scale-90' },
  { src: '/logos/4.png', alt: 'DY Patil University', name: 'DY Patil University', className: 'scale-90' },
  { src: '/logos/5.png', alt: 'Harvard University', name: 'Harvard University', className: 'scale-110' },
  { src: '/logos/6.png', alt: 'Psychodermatology assoc. of India', name: 'Psychodermatology assoc. of India', className: 'scale-90' },
  { src: '/logos/7.png', alt: 'MGM University', name: 'MGM University', className: 'scale-90' },
  { src: '/logos/46d481606600f7e858b063a110c64a46.png', alt: 'Johns Hopkins University', name: 'Johns Hopkins University', className: 'scale-90' },
];

const Marquee = () => {
  return (
    <div className="bg-[#FDF9F6] py-6 sm:py-8 overflow-hidden border-y border-foreground/5 relative flex w-full">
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
          <div key={index} className="flex flex-col items-center justify-center mx-6 sm:mx-8 md:mx-16 hover:scale-105 transition-transform duration-500">
            <div className="relative h-12 sm:h-16 md:h-20 lg:h-24 flex items-center justify-center">
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className={`object-contain w-auto h-full max-w-[140px] sm:max-w-[200px] md:max-w-[250px] lg:max-w-[300px] filter contrast-125 brightness-95 ${logo.className || ''}`} 
              />
            </div>
            {logo.name && (
              <span className="text-[10px] sm:text-xs font-semibold text-foreground/80 tracking-wider sm:tracking-widest uppercase mt-3 sm:mt-4 text-center">
                {logo.name}
              </span>
            )}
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
          <div key={`duplicate-${index}`} className="flex flex-col items-center justify-center mx-6 sm:mx-8 md:mx-16 hover:scale-105 transition-transform duration-500">
            <div className="relative h-12 sm:h-16 md:h-20 lg:h-24 flex items-center justify-center">
              <img 
                src={logo.src} 
                alt={logo.alt} 
                className={`object-contain w-auto h-full max-w-[140px] sm:max-w-[200px] md:max-w-[250px] lg:max-w-[300px] filter contrast-125 brightness-95 ${logo.className || ''}`} 
              />
            </div>
            {logo.name && (
              <span className="text-[10px] sm:text-xs font-semibold text-foreground/80 tracking-wider sm:tracking-widest uppercase mt-3 sm:mt-4 text-center">
                {logo.name}
              </span>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
