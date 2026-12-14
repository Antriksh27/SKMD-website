'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const About = () => {
  return (
    <section id="about" className="py-12 lg:py-16 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* Left Column: Image */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative aspect-[4/5] w-full max-w-[340px] sm:max-w-md mx-auto lg:max-w-none min-h-[360px] sm:min-h-[460px] lg:min-h-[560px]"
          >
            <div className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl shadow-foreground/10 border border-accent/5">
              <motion.div
                initial={{ scale: 1.05 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full relative"
              >
                <Image 
                  src="/dr-shrea-kapoor.png" 
                  alt="Dr. Shrea Kapoor"
                  fill
                  priority
                  className="object-cover transition-all duration-1000 hover:scale-105"
                  style={{ objectPosition: 'center center' }}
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
              <h2 className="text-3xl lg:text-4xl xl:text-5xl text-foreground leading-[1.1]">
                The Science of <br />
                <span className="text-accent">Mind–Skin Connection</span>
              </h2>
              
              <div className="space-y-4 pt-1">
                <p className="text-sm lg:text-base text-accent font-medium leading-relaxed max-w-2xl">
                  A Globally Trained Dermatologist Specializing In The Mind–Skin Connection
                </p>
                <p className="text-sm lg:text-base font-light text-foreground/80 leading-relaxed max-w-2xl">
                  Dr. Shrea Kapoor combines advanced dermatology with clinical psychology to treat skin concerns holistically, addressing both visible symptoms and their underlying causes. At SK|MD, her globally trained approach brings together clinical precision, aesthetics, and overall well-being.
                </p>
                
                <div className="py-1 mb-6">
                  <blockquote className="border-l-2 border-accent/40 pl-5 max-w-2xl">
                    <p className="italic text-lg lg:text-xl text-foreground/80 leading-snug" style={{ fontFamily: 'var(--font-display)' }}>
                      &ldquo;Your skin is a mirror to your internal health&rdquo;
                    </p>
                  </blockquote>
                </div>

                <div className="pt-8 border-t border-foreground/10">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                      <div className="space-y-2">
                        <h4 className="text-base lg:text-lg font-medium text-foreground">Academic Excellence</h4>
                        <p className="text-sm lg:text-base font-light text-foreground/80 leading-relaxed">
                          Researchship at Johns Hopkins, Wellman Lab Harvard- Research Presenter
                        </p>
                      </div>
                      <div className="space-y-2">
                        <h4 className="text-base lg:text-lg font-medium text-foreground">Global Expertise</h4>
                        <p className="text-sm lg:text-base font-light text-foreground/80 leading-relaxed">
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
