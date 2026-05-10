'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Check } from 'lucide-react';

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

const PortfolioItem = ({ service, index, isReversed = false }: { service: any, index: number, isReversed?: boolean }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };
  
  // Parallax for image: moves slightly
  const yImage = useSpring(useTransform(scrollYProgress, [0, 1], [50, -50]), springConfig);
  // Parallax for text: moves in opposite direction
  const yText = useSpring(useTransform(scrollYProgress, [0, 1], [-30, 30]), springConfig);
  // Scale effect for image
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 0.95]), springConfig);
  // Opacity fade
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.6]);

  return (
    <div ref={containerRef} className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 lg:gap-32 relative">
      {isReversed ? (
        <>
          {/* Text Container (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full md:w-[45%] z-10"
          >
            <motion.div style={{ y: yText }} className="space-y-10">
                <div className="space-y-6">
                <div className="inline-flex items-center bg-white rounded-full px-5 py-2 shadow-sm border border-accent/5">
                    <span className="text-[10px] text-accent font-heading">{service.category || 'Specialized'}</span>
                </div>
                <h3 className="text-foreground leading-tight">
                    {service.title.split(' ')[0]} <br /> <span className="text-accent font-accent">{service.title.split(' ').slice(1).join(' ')}</span>
                </h3>
                <div className="w-12 h-[1px] bg-accent/40" />
                </div>
                <p className="text-body text-foreground/70 max-w-sm">
                {service.description || 'Advanced therapeutic approaches integrated with clinical precision and holistic wellness.'}
                </p>
                
                {index < 2 ? (
                    <div className="pt-4">
                        <button className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background font-sans text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-accent transition-all duration-500">
                            {index === 0 ? 'Explore Treatments' : 'View Procedures'}
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16 pt-4">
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
                )}
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full md:w-[45%] z-0"
          >
            <motion.div 
                style={{ y: yImage, scale, opacity }}
                className="aspect-[4/5] relative overflow-hidden rounded-t-[10rem] md:rounded-t-full border border-accent/10 shadow-2xl"
            >
                <img src={service.image || "https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1200"} className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000" alt="" />
                <div className="absolute top-12 right-12 text-right text-white z-20">
                <span className="text-[12px] uppercase tracking-[0.4em] font-medium opacity-80">0{index + 1}</span>
                </div>
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl -z-10" />
            </motion.div>
          </motion.div>
        </>
      ) : (
        <>
          {/* Image Container (Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full md:w-[45%] z-0"
          >
            <motion.div 
                style={{ y: yImage, scale, opacity }}
                className="aspect-[4/5] relative overflow-hidden rounded-t-[10rem] md:rounded-t-full border border-accent/10 shadow-2xl"
            >
                <img src={service.image || "https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1200"} className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000" alt="" />
                <div className="absolute top-12 left-12 text-white z-20">
                <span className="text-[12px] uppercase tracking-[0.4em] font-medium opacity-80">0{index + 1}</span>
                </div>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl -z-10" />
            </motion.div>
          </motion.div>
          
          {/* Text Container (Right) */}
          <motion.div 
            initial={{ opacity: 0, x: 50, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full md:w-[45%] z-10"
          >
            <motion.div style={{ y: yText }} className="space-y-10">
                <div className="space-y-6">
                <div className="inline-flex items-center bg-white rounded-full px-5 py-2 shadow-sm border border-accent/5">
                    <span className="text-[10px] text-accent font-heading">{service.category || 'Specialized'}</span>
                </div>
                <h3 className="text-foreground leading-tight">
                    {service.title.split(' ')[0]} <br /> <span className="text-accent font-accent">{service.title.split(' ').slice(1).join(' ')}</span>
                </h3>
                <div className="w-12 h-[1px] bg-accent/40" />
                </div>
                <p className="text-body text-foreground/90 max-w-sm">
                {service.description || 'Advanced therapeutic approaches integrated with clinical precision and holistic wellness.'}
                </p>
                
                {index < 2 ? (
                    <div className="pt-4">
                        <button className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background font-sans text-[10px] font-bold uppercase tracking-[0.2em] rounded-full hover:bg-accent transition-all duration-500">
                            {index === 0 ? 'Explore Treatments' : 'View Procedures'}
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-16 pt-4">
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
                )}
            </motion.div>
          </motion.div>
        </>
      )}
    </div>

  );
};

const Services = () => {
  return (
    <section id="services" className="min-h-[80vh] py-16 lg:py-24 bg-[#F7F8F9] text-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="max-w-4xl mb-16 lg:mb-20 relative">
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

        {/* Staggered Editorial Blocks with Parallax */}
        <div className="max-w-7xl mx-auto space-y-20 lg:space-y-32 pb-16">
            <PortfolioItem service={services[0]} index={0} />
            <PortfolioItem service={services[1]} index={1} isReversed />
            <PortfolioItem service={{ 
                title: 'Specialized Modalities', 
                category: 'Clinical Excellence',
                image: 'https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1200'
            }} index={2} />
        </div>
      </div>
    </section>
  );
};

export default Services;

