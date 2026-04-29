'use client';

import { motion } from 'framer-motion';

const services = [
  {
    title: 'Clinical Dermatology',
    category: 'Skin Health',
    description: 'Expert management of acne, pigmentation, psoriasis, and pediatric dermatology with a focus on long-term clinical health.',
    size: 'large',
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    title: 'Aesthetic Rejuvenation',
    category: 'Advanced Tech',
    description: 'Bespoke laser therapies, structural lifting, and anti-aging protocols designed for subtle, natural refinement.',
    size: 'large',
    image: 'https://images.pexels.com/photos/7578803/pexels-photo-7578803.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    title: 'Hair Restoration',
    category: 'Clinical Hair Care',
    size: 'small',
  },
  {
    title: 'Psychodermatology',
    category: 'Mind & Body',
    size: 'small',
  },
  {
    title: 'Acne Scar Correction',
    category: 'Corrective Care',
    size: 'small',
  },
  {
    title: 'Skin Resilience',
    category: 'Harvard-Inspired',
    size: 'small',
  },
];

const Services = () => {
  return (
    <section id="services" className="min-h-[100dvh] pt-32 lg:pt-48 pb-32 bg-[#F4F3F0] relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="max-w-4xl mb-32 relative">
          <div className="absolute -top-10 left-0 w-20 h-[1px] bg-accent/40" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
            <h2 className="text-5xl md:text-[60px] lg:text-[70px] font-serif text-charcoal leading-[0.8] tracking-tight font-light">
              Therapeutic <br />
              <span className="italic text-accent/90">Portfolio</span>
            </h2>
            <p className="font-sans text-sm md:text-base text-foreground/60 leading-relaxed font-light max-w-md">
              A bespoke integration of clinical science, aesthetic refinement, and holistic mental wellness.
            </p>
          </motion.div>
        </div>

        {/* Staggered Editorial Blocks */}
        <div className="max-w-6xl mx-auto space-y-24 lg:space-y-32">
          {/* Block 1 */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[40%] aspect-square relative overflow-hidden rounded-sm border border-charcoal/5 shadow-sm"
            >
              <img src={services[0].image} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000" alt="" />
              <div className="absolute top-6 left-6 text-white z-20">
                <span className="text-[8px] uppercase tracking-[0.4em] font-medium opacity-80">01</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[45%] space-y-8"
            >
              <div className="space-y-4">
                <h3 className="text-4xl md:text-5xl font-serif text-charcoal leading-[1] tracking-tight">
                  Clinical <br /> <span className="italic text-accent">Dermatology</span>
                </h3>
                <div className="w-10 h-[1px] bg-accent/40" />
              </div>
              <p className="text-sm text-foreground/70 leading-relaxed font-light max-w-sm">
                Expert management of complex skin conditions with a rigorous focus on clinical resilience and long-term health.
              </p>
              <div className="pt-2">
                <button className="text-[9px] uppercase tracking-[0.3em] text-accent border-b border-accent/20 pb-1 hover:border-accent transition-all">Explore Treatments</button>
              </div>
            </motion.div>
          </div>

          {/* Block 2 */}
          <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-12 lg:gap-20 relative">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[40%] aspect-square relative overflow-hidden rounded-sm border border-charcoal/5 shadow-sm"
            >
              <img src={services[1].image} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-1000" alt="" />
              <div className="absolute top-6 right-6 text-white z-20 text-right">
                <span className="text-[8px] uppercase tracking-[0.4em] font-medium opacity-80">02</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[45%] space-y-8 lg:text-right flex flex-col lg:items-end"
            >
              <div className="space-y-4">
                <h3 className="text-4xl md:text-5xl font-serif text-charcoal leading-[1] tracking-tight">
                  Aesthetic <br /> <span className="italic text-accent">Artistry</span>
                </h3>
                <div className="w-10 h-[1px] bg-accent/40 lg:ml-auto" />
              </div>
              <p className="text-sm text-foreground/70 leading-relaxed font-light max-w-sm">
                Bespoke laser therapies and structural rejuvenation protocols designed to refine your unique features with clinical precision.
              </p>
              <div className="pt-2">
                <button className="text-[9px] uppercase tracking-[0.3em] text-accent border-b border-accent/20 pb-1 hover:border-accent transition-all">View Procedures</button>
              </div>
            </motion.div>
          </div>

          {/* Block 3 - Mental Wellness & Specialties */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[40%] aspect-square relative overflow-hidden rounded-sm border border-charcoal/5 bg-charcoal/5 shadow-sm"
            >
              <img src="https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1200" className="w-full h-full object-cover opacity-80" alt="" />
              <div className="absolute inset-0 bg-gradient-to-br from-charcoal/40 to-transparent" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full lg:w-[45%] space-y-12"
            >
              <div className="space-y-4">
                <h3 className="text-4xl md:text-5xl font-serif text-charcoal leading-[1] tracking-tight">
                  Specialized <br /> <span className="italic text-accent">Modalities</span>
                </h3>
                <div className="w-10 h-[1px] bg-accent/40" />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
                <div className="space-y-2">
                  <h4 className="font-serif text-lg text-charcoal">Psychodermatology</h4>
                  <p className="text-[9px] text-foreground/50 uppercase tracking-[0.1em]">The Mind-Skin Connection</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-lg text-charcoal">Hair Restoration</h4>
                  <p className="text-[9px] text-foreground/50 uppercase tracking-[0.1em]">Follicular Health</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-lg text-charcoal">Skin Resilience</h4>
                  <p className="text-[9px] text-foreground/50 uppercase tracking-[0.1em]">Barrier Optimization</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-lg text-charcoal">Acne Scarring</h4>
                  <p className="text-[9px] text-foreground/50 uppercase tracking-[0.1em]">Texture Correction</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
