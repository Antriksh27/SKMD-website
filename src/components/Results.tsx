'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const results = [
  {
    id: '001',
    treatment: 'Advanced Laser Rejuvenation',
    timeline: 'Post-3 Sessions',
    image: 'https://images.pexels.com/photos/3762466/pexels-photo-3762466.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    id: '014',
    treatment: 'Sculptural Dermal Refinement',
    timeline: 'Post-1 Session',
    image: 'https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=1200',
    translateY: true,
  },
  {
    id: '032',
    treatment: 'Cellular Hydration Protocol',
    timeline: 'Post-4 Sessions',
    image: 'https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

const Results = () => {
  return (
    <section id="results" className="py-24 md:py-32 bg-charcoal text-offwhite overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-12 border-l border-white/20 pl-8">
          <div className="space-y-4">

            <h2 className="text-5xl md:text-7xl font-serif text-white leading-tight tracking-tighter">Clinical <br /><span className="italic">Transformations</span></h2>
          </div>
          <div className="max-w-sm space-y-6 pt-2">
            <p className="font-sans text-sm text-white/50 leading-relaxed uppercase tracking-widest">
              A curated study of precision aesthetic interventions and dermal evolution at SK|MD.
            </p>
            <div className="h-px w-full bg-white/10"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {results.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
              className={`group relative flex flex-col ${result.translateY ? 'md:translate-y-12' : ''}`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-foreground/10 relative mb-8">
                <Image 
                  src={result.image} 
                  alt={`Result ${result.id}`}
                  fill
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent" />
              </div>
              
              <div className="space-y-4">
                <div className="h-px w-12 bg-accent group-hover:w-full transition-all duration-500 origin-left" />
                <div className="flex flex-col gap-2">
                  <span className="font-sans text-accent text-[11px] tracking-[0.2em] uppercase font-bold">Patient No. {result.id}</span>
                  <h3 className="font-serif text-offwhite text-sm tracking-wide">{result.treatment}</h3>
                  <p className="font-sans text-offwhite/40 text-[10px] tracking-[0.15em] uppercase">{result.timeline}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-40 flex flex-col md:flex-row justify-between items-end gap-10">
          <div className="max-w-sm">
            <h4 className="font-serif text-3xl text-offwhite italic mb-4">A Methodical Approach</h4>
            <p className="text-offwhite/50 text-sm font-light leading-relaxed">
              Each case is a testament to our philosophy of 'The Golden Offset'—balancing medical science with the natural proportions of the individual.
            </p>
          </div>
          <motion.a 
            href="#gallery"
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 group border-b border-accent/30 pb-2"
          >
            <span className="font-sans text-accent text-xs tracking-widest uppercase">View Full Archive</span>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
              className="text-accent"
            >
              <path d="M5 12h14m-7-7 7 7-7 7"/>
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Results;
