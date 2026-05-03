'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="min-h-screen flex items-center py-24 lg:py-40 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative h-[60vh] lg:h-[85vh] max-h-[900px] w-full"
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
                  src="/pexels-anastasia-ilina-makarova-140436704-14187891.jpg" 
                  alt="Dr. Shrea Kapoor"
                  fill
                  className="object-cover object-top grayscale-[0.2] contrast-[1.05] hover:grayscale-0 transition-all duration-1000"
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
            <div className="max-w-3xl space-y-12">
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} className="flex items-center gap-4">
                <div className="w-10 h-[1px] bg-accent" />
                <h4 className="text-accent">The Founder</h4>
              </motion.div>

              <h2 className="text-4xl lg:text-5xl xl:text-6xl text-foreground leading-[1.1]">
                The Science of <br />
                <span className="text-accent">Mind–Skin Connection</span>
              </h2>
              
              <div className="space-y-8 pt-4">
                <p className="text-lg lg:text-xl text-foreground/90 leading-relaxed max-w-2xl">
                  Dr. Shrea Kapoor is a pioneer in <span className="text-accent">Psychodermatology</span> — holding a Level 1 Diploma from ESDaP and training at Harvard’s Mind-Body Institute for Stress Management.
                </p>
                
                <div className="py-4">
                  <blockquote className="border-l-2 border-accent/40 pl-8 max-w-2xl">
                    <p className="italic text-2xl lg:text-3xl xl:text-4xl text-foreground/80 leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
                      &ldquo;Skin health is a dialogue between the internal and the external. We listen to both.&rdquo;
                    </p>
                  </blockquote>
                </div>
                
                <p className="text-base lg:text-lg text-foreground/80 leading-relaxed max-w-2xl">
                  At SK|MD, we move beyond surface-level aesthetics. Our practice integrates clinical dermatology with psychological well-being, acknowledging that the skin you see reflects the stress you carry. Trained across Harvard, Rome, and San Diego, Dr. Kapoor brings global clinical rigor to Mumbai.
                </p>

                <div className="pt-12 border-t border-foreground/10">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
                      <div className="space-y-3">
                        <h4 className="text-xl lg:text-2xl text-accent">Academic Excellence</h4>
                        <p className="text-base text-foreground/80 leading-relaxed">
                          Research contributor at Johns Hopkins and Wellman Laboratory, Harvard.
                        </p>
                      </div>
                      <div className="space-y-3">
                        <h4 className="text-xl lg:text-2xl text-accent">Global Expertise</h4>
                        <p className="text-base text-foreground/80 leading-relaxed">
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
