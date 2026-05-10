'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-12 lg:py-16 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative h-[40vh] lg:h-[55vh] max-h-[550px] w-full"
          >
            <div className="relative w-full h-full overflow-hidden rounded-sm shadow-2xl shadow-foreground/10 border border-accent/5">
              <motion.div
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full relative"
              >
                <Image 
                  src="/1430ab23-a736-4ca5-a367-2e43ab5bf0dd.jpg" 
                  alt="Dr. Shrea Kapoor"
                  fill
                  className="object-cover transition-all duration-1000 hover:scale-110"
                  style={{ objectPosition: 'center 25%' }}
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col"
          >
            <div className="max-w-3xl space-y-8">
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center gap-3">
                <div className="w-8 h-[1px] bg-accent" />
                <h4 className="text-accent text-[10px] uppercase tracking-widest">The Founder</h4>
              </motion.div>

              <h2 className="text-3xl lg:text-4xl xl:text-5xl text-foreground leading-[1.1]">
                The Science of <br />
                <span className="text-accent">Mind–Skin Connection</span>
              </h2>
              
              <div className="space-y-4 pt-1">
                <p className="text-sm lg:text-base text-foreground/90 leading-relaxed max-w-2xl">
                  Dr. Shrea Kapoor is a pioneer in <span className="text-accent font-medium">Psychodermatology</span> — holding a Level 1 Diploma from ESDaP and training at Harvard’s Mind-Body Institute for Stress Management.
                </p>
                
                <div className="py-1">
                  <blockquote className="border-l-2 border-accent/40 pl-5 max-w-2xl">
                    <p className="italic text-lg lg:text-xl text-foreground/80 leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
                      &ldquo;Skin health is a dialogue between the internal and the external. We listen to both.&rdquo;
                    </p>
                  </blockquote>
                </div>
                
                <p className="text-xs lg:text-sm text-foreground/80 leading-relaxed max-w-2xl">
                  At SK|MD, we move beyond surface-level aesthetics. Our practice integrates clinical dermatology with psychological well-being. Trained across Harvard, Rome, and San Diego, Dr. Kapoor brings global clinical rigor to Mumbai.
                </p>

                <div className="pt-8 border-t border-foreground/10">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                      <div className="space-y-2">
                        <h4 className="text-lg lg:text-xl text-accent font-medium">Academic Excellence</h4>
                        <p className="text-xs text-foreground/80 leading-relaxed">
                          Research contributor at Johns Hopkins and Wellman Laboratory, Harvard.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-lg lg:text-xl text-accent font-medium">Global Expertise</h4>
                        <p className="text-xs text-foreground/80 leading-relaxed">
                          International training in laser surgery and advanced aesthetics across Europe and the USA.
                        </p>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
