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
    <section id="results" className="min-h-screen py-24 lg:py-40 bg-background text-foreground">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 lg:mb-20 gap-8 relative">
          <div className="absolute top-0 left-0 w-[1px] h-12 bg-accent/40 hidden md:block" />
          <div className="space-y-6 md:pl-10">
            <h2 className="text-foreground">
              Clinical <br />
              <span className="text-accent font-accent">Transformations</span>
            </h2>
          </div>
          <div className="max-w-sm space-y-6 pt-2">
            <h4 className="text-foreground/60">
              A curated study of precision aesthetic interventions and dermal evolution at SK|MD.
            </h4>
          </div>
        </div>

        {/* Asymmetric Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {results.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative flex flex-col ${result.translateY ? 'md:mt-16' : ''}`}
            >
              {/* Image Container with Subtle Shadow */}
              <div className="aspect-[4/5] w-full overflow-hidden bg-white relative mb-8 shadow-xl shadow-foreground/5 rounded-sm border border-accent/5">
                <motion.div
                  initial={{ scale: 1.05 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <Image 
                    src={result.image} 
                    alt={`Result ${result.id}`}
                    fill
                    className="object-cover contrast-[1.05] grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-[1.05] transition-all duration-1000 ease-out"
                  />
                </motion.div>
              </div>
              
              {/* Details */}
              <div className="space-y-4">
                <div className="h-[1px] w-12 bg-accent group-hover:w-20 transition-all duration-700 origin-left" />
                <div className="flex flex-col gap-2">
                  <span className="text-accent text-micro">
                    Patient No. {result.id}
                  </span>
                  <h4 className="text-foreground text-lg">
                    {result.treatment}
                  </h4>
                  <p className="text-foreground/50 text-micro pt-1">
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
