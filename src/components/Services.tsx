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
    <section id="services" className="min-h-screen py-24 lg:py-40 bg-background text-foreground relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="max-w-4xl mb-24 lg:mb-32 relative">
          <div className="absolute -top-10 left-0 w-20 h-[1px] bg-accent/40" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <h2 className="text-foreground mb-8">
              Therapeutic <br />
              <span className="text-accent/90 font-accent">Portfolio</span>
            </h2>
            <p className="text-body text-foreground/70 max-w-md">
              A bespoke integration of clinical science, aesthetic refinement, and holistic mental wellness.
            </p>
          </motion.div>
        </div>

        {/* Staggered Editorial Blocks */}
        <div className="max-w-7xl mx-auto space-y-32 lg:space-y-48">
          {/* Block 1 */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-[45%] aspect-[4/5] relative overflow-hidden rounded-sm border border-accent/10 shadow-sm"
            >
              <img src={services[0].image} className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000" alt="" />
              <div className="absolute top-8 left-8 text-white z-20">
                <span className="text-[10px] uppercase tracking-[0.4em] font-medium opacity-80">01</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-[45%] space-y-10"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center bg-white rounded-full px-5 py-2 shadow-sm border border-accent/5">
                   <span className="text-[10px] text-accent font-heading">Skin Health</span>
                </div>
                <h3 className="text-foreground">
                  Clinical <br /> <span className="text-accent font-accent">Dermatology</span>
                </h3>
                <div className="w-12 h-[1px] bg-accent/40" />
              </div>
              <p className="text-body text-foreground/70 max-w-sm">
                Expert management of complex skin conditions with a rigorous focus on clinical resilience and long-term health.
              </p>
              <div className="pt-4">
                <button className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background font-sans text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-accent transition-all duration-500">Explore Treatments</button>
              </div>
            </motion.div>
          </div>

          {/* Block 2 */}
          <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-12 lg:gap-24 relative">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-[45%] aspect-[4/5] relative overflow-hidden rounded-sm border border-accent/10 shadow-sm"
            >
              <img src={services[1].image} className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000" alt="" />
              <div className="absolute top-8 right-8 text-white z-20 text-right">
                <span className="text-[10px] uppercase tracking-[0.4em] font-medium opacity-80">02</span>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-[45%] space-y-10 lg:text-right flex flex-col lg:items-end"
            >
              <div className="space-y-6">
                <div className="inline-flex items-center bg-white rounded-full px-5 py-2 shadow-sm border border-accent/5">
                   <span className="text-[10px] text-accent font-heading">Advanced Tech</span>
                </div>
                <h3 className="text-foreground">
                  Aesthetic <br /> <span className="text-accent font-accent">Artistry</span>
                </h3>
                <div className="w-12 h-[1px] bg-accent/40 lg:ml-auto" />
              </div>
              <p className="text-body text-foreground/70 max-w-sm">
                Bespoke laser therapies and structural rejuvenation protocols designed to refine your unique features with clinical precision.
              </p>
              <div className="pt-4">
                <button className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background font-sans text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-accent transition-all duration-500">View Procedures</button>
              </div>
            </motion.div>
          </div>

          {/* Block 3 - Specialized Modalities */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 relative pb-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-[45%] aspect-[4/5] relative overflow-hidden rounded-sm border border-accent/10 bg-accent/5 shadow-sm"
            >
              <img src="https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1200" className="w-full h-full object-cover opacity-80 grayscale" alt="" />
              <div className="absolute inset-0 bg-accent/10 mix-blend-multiply" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="w-full lg:w-[45%] space-y-12"
            >
              <div className="space-y-6">
                <h3 className="text-foreground">
                  Specialized <br /> <span className="text-accent font-accent">Modalities</span>
                </h3>
                <div className="w-12 h-[1px] bg-accent/40" />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16">
                <div className="space-y-3">
                  <h4 className="text-sm text-foreground font-heading">Psychodermatology</h4>
                  <p className="text-xs text-foreground/60 font-body">The Mind-Skin Connection</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm text-foreground font-heading">Hair Restoration</h4>
                  <p className="text-xs text-foreground/60 font-body">Follicular Health</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm text-foreground font-heading">Skin Resilience</h4>
                  <p className="text-xs text-foreground/60 font-body">Barrier Optimization</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-sm text-foreground font-heading">Acne Scarring</h4>
                  <p className="text-xs text-foreground/60 font-body">Texture Correction</p>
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
