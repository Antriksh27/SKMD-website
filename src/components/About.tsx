'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            className="md:col-span-5 relative"
          >
            <div className="relative z-10 aspect-[3/4] overflow-hidden bg-offwhite shadow-2xl">
              <Image 
                src="https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1200" 
                alt="Dr. Shrea Kapoor"
                fill
                className="object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative Sage Border */}
            <div className="absolute top-8 left-8 -right-4 -bottom-4 border border-sage z-0" />
            
            {/* Decorative Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-6 -right-6 bg-white p-6 shadow-xl max-w-[200px] z-20"
            >
              <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-accent mb-2">Established MMXXIV</p>
              <p className="font-serif text-lg italic leading-tight text-foreground">
                Clinical science meets mindful beauty.
              </p>
            </motion.div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
            className="md:col-span-7 flex flex-col space-y-10"
          >
            <div className="max-w-xl">

              <h2 className="font-serif text-5xl md:text-6xl leading-[1.1] text-foreground mb-10 tracking-tighter">
                The Science of the<br />Mind–Skin Connection
              </h2>
              
              <div className="space-y-8">
                <p className="font-sans text-lg md:text-xl leading-relaxed text-foreground/80 font-light">
                  Dr. Kapoor is a pioneer in <span className="italic font-medium">Psychodermatology</span> — holding a Level 1 Diploma from ESDaP and training at Harvard’s Mind-Body Institute for Stress Management.
                </p>
                
                <div className="pl-8 border-l border-accent/20 py-4">
                  <blockquote className="font-serif italic text-3xl md:text-4xl text-foreground/90 leading-snug">
                    "Skin health is a dialogue between the internal and the external."
                  </blockquote>
                </div>
                
                <p className="font-sans text-base leading-loose text-foreground/70">
                  At SK|MD, we move beyond surface-level aesthetics. Our practice integrates clinical dermatology with psychological well-being, acknowledging that the skin you see reflects the stress you carry. Trained across Harvard, Rome, and San Diego, Dr. Kapoor brings global clinical rigor to Mumbai.
                </p>
              </div>
            </div>

            {/* Feature Mini-Grid */}
            <div className="grid grid-cols-2 gap-8 pt-10 border-t border-foreground/10">
              <div className="space-y-3">
                <h4 className="font-serif text-xl">Academic Excellence</h4>
                <p className="font-sans text-xs text-foreground/60 leading-relaxed uppercase tracking-wider">
                  Research contributor at Johns Hopkins and Wellman Laboratory, Harvard.
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-serif text-xl">Global Expertise</h4>
                <p className="font-sans text-xs text-foreground/60 leading-relaxed uppercase tracking-wider">
                  International training in laser surgery and advanced aesthetics across Europe and the USA.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
