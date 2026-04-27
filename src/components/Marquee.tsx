'use client';

import { motion } from 'framer-motion';

const credentials = [
  "HARVARD MIND-BODY INSTITUTE TRAINED",
  "ESDaP PSYCHODERMATOLOGY DIPLOMA",
  "JOHNS HOPKINS RESEARCH CONTRIBUTOR",
  "CONSULTANT DERMATOLOGIST [MD, MA, LLB]",
  "JUHU, MUMBAI",
  "MINDFUL DERMATOLOGY SPECIALIST",
  "COSMETIC LASER DERMATOLOGY [SAN DIEGO]",
  "5CC PORTUGAL PRESENTER"
];

const Marquee = () => {
  return (
    <div className="bg-sage py-6 overflow-hidden border-y border-white/5 relative">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none contrast-125 brightness-110 z-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/p6.png")' }}></div>
      <motion.div 
        className="flex whitespace-nowrap relative z-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ 
          repeat: Infinity, 
          duration: 30, 
          ease: "linear" 
        }}
      >
        {[...credentials, ...credentials].map((text, index) => (
          <div key={index} className="flex items-center mx-8">
            <span className="text-[10px] md:text-xs font-sans font-bold tracking-[0.3em] text-white uppercase">
              {text}
            </span>
            <div className="w-1 h-1 rounded-full bg-accent mx-8"></div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default Marquee;
