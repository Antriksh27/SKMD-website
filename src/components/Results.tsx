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
    <section id="results" className="min-h-[100dvh] flex flex-col justify-center pt-32 pb-12 bg-[#F4F3F0] text-foreground">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-8 relative">
          <div className="absolute top-0 left-0 w-[1px] h-12 bg-accent/40 hidden md:block" />
          <div className="space-y-4 md:pl-8 py-2">
            <h2 className="text-5xl md:text-[60px] lg:text-[70px] font-serif text-foreground leading-[1.1] tracking-tight font-light">
              Clinical <br />
              <span className="italic text-accent/90">Transformations</span>
            </h2>
          </div>
          <div className="max-w-sm space-y-6 pt-2">
            <p className="font-sans text-[9px] md:text-[10px] text-foreground/50 leading-[2] uppercase tracking-[0.25em]">
              A curated study of precision aesthetic interventions and dermal evolution at SK|MD.
            </p>
          </div>
        </div>

        {/* Asymmetric Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {results.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative flex flex-col ${result.translateY ? 'md:mt-12' : ''}`}
            >
              {/* Image Container with Subtle Shadow */}
              <div className="aspect-square w-[80%] overflow-hidden bg-white relative mb-6 shadow-[0_30px_60px_rgba(77,70,55,0.06)]">
                <motion.div
                  initial={{ scale: 1.1 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <Image 
                    src={result.image} 
                    alt={`Result ${result.id}`}
                    fill
                    className="object-cover contrast-[0.95] sepia-[0.05] grayscale-[0.1] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-1000 ease-out"
                  />
                </motion.div>
              </div>
              
              {/* Details */}
              <div className="space-y-2">
                <div className="h-[1px] w-8 bg-accent group-hover:w-16 transition-all duration-700 origin-left" />
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-accent text-[8px] tracking-[0.2em] uppercase font-medium">
                    Patient No. {result.id}
                  </span>
                  <h3 className="font-serif text-charcoal text-base tracking-tight">
                    {result.treatment}
                  </h3>
                  <p className="font-sans text-foreground/50 text-[9px] tracking-[0.15em] uppercase pt-1">
                    {result.timeline}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Area */}
        <div className="mt-12 pt-6 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="max-w-md">
            <h4 className="font-serif text-xl text-charcoal italic mb-2">A Methodical Approach</h4>
            <p className="text-foreground/70 text-sm font-light leading-[1.6]">
              Each case is a testament to our philosophy of 'The Golden Offset'—balancing medical science with the natural proportions of the individual.
            </p>
          </div>
          <motion.a 
            href="#gallery"
            whileHover={{ x: 10 }}
            className="flex items-center gap-4 group pb-1"
          >
            <span className="font-sans text-charcoal text-[9px] tracking-[0.2em] uppercase font-medium group-hover:text-accent transition-colors duration-300">
              View Full Archive
            </span>
            <div className="w-6 h-[1px] bg-charcoal group-hover:bg-accent transition-colors duration-300 relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-charcoal group-hover:border-accent rotate-45 transition-colors duration-300" />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Results;
