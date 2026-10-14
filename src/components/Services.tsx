'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { CompareDemo } from './CompareDemo';

const servicesData = [
  {
    title: 'Skin | Care & Dermatology',
    category: 'SKIN',
    description: 'Advanced medical, corrective, and aesthetic dermatology targeting acne, scarring, pigmentation, and chronic skin conditions with clinical precision.',
    image: '/pexels-denys-12115041.jpg',
    subServices: [
      { title: 'Medical Dermatology', desc: 'Psoriasis, vitiligo, eczema, urticaria, and autoimmune skin conditions' },
      { title: 'Acne & Scar Correction', desc: 'Chronic acne treated at its hormonal, dietary, and stress-related source.' },
      { title: 'Skin Longevity Science', desc: 'Keeping skin healthy, resilient, and functioning well through every decade of life.' },
      { title: 'Laser & Pigment Care', desc: 'Q-switch and targeted wavelength therapies for melasma, dark spots, and skin rejuvenation.' }
    ]
  },
  {
    title: 'Hair | Growth and Restoration',
    category: 'HAIR',
    description: 'Targeted and evidence-based clinical treatments to address hair loss, optimize scalp health, and promote cellular hair restoration.',
    image: '/hair-growth-restoration.png',
    objectPosition: '25% center',
    subServices: [
      { title: 'PRP & GFC Therapy', desc: 'Platelet-rich plasma & growth factor concentrates to boost hair growth.' },
      { title: 'Hair Fall Interventions', desc: 'Evidence based clinical treatments to stop hair fall.' },
      { title: 'Scalp Diagnostics', desc: 'Microscopic scalp analysis & follicle health mapping.' },
      { title: 'Nutrient Infusions', desc: 'Advanced mesotherapy & nourishing root treatments.' }
    ]
  },
  {
    title: 'Mind, Body | & Skin Integration',
    category: 'MIND-SKIN',
    description: 'Harvard-inspired stress management and psychodermatological therapies addressing the crucial connection between your mind, body and skin.',
    image: '/mind-skin-consultation.png',
    objectPosition: 'center center',
    noGrayscale: true,
    darkBadge: true,
    subServices: [
      { title: 'Psychodermatology', desc: 'Evaluation and resolution of mind-skin triggers' },
      { title: 'Stress & Skin Management', desc: 'Tools and techniques that build mind-skin resilience' },
      { title: 'Neuro-Skin Rebalancing', desc: 'Nervous system therapies to calm the skin' },
      { title: 'Systemic Skin Wellness', desc: 'Integrating sleep, nutrition and lifestyle changes' }
    ]
  }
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
                <h3 className="text-foreground leading-tight text-3xl md:text-4xl">
                  {service.title.split('|')[0]} <br /> <span className="text-accent font-accent">{service.title.split('|')[1]}</span>
                </h3>
                <div className="w-12 h-[1px] bg-accent/40" />
              </div>
              <p className="text-body text-foreground/70 max-w-sm leading-relaxed">
                {service.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 pt-4">
                {service.subServices.map((sub: any, idx: number) => (
                  <div key={idx} className="space-y-2 group/sub cursor-default">
                    <h4 className="text-sm text-foreground font-heading uppercase tracking-wide group-hover/sub:text-accent transition-colors duration-300">{sub.title}</h4>
                    <p className="text-xs text-foreground/60 font-body leading-relaxed">{sub.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Image Container (Right) */}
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
              <img 
                src={service.image} 
                className={`w-full h-full object-cover ${service.noGrayscale ? '' : 'grayscale-[0.3] hover:grayscale-0'} transition-all duration-1000`} 
                style={{ objectPosition: service.objectPosition || 'center' }}
                alt={service.title} 
              />
              <div className={`absolute top-12 right-12 text-right ${service.darkBadge ? 'text-foreground' : 'text-white'} z-20`}>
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
              <img 
                src={service.image} 
                className={`w-full h-full object-cover ${service.noGrayscale ? '' : 'grayscale-[0.3] hover:grayscale-0'} transition-all duration-1000`} 
                style={{ objectPosition: service.objectPosition || 'center' }}
                alt={service.title} 
              />
              <div className={`absolute top-12 left-12 ${service.darkBadge ? 'text-foreground' : 'text-white'} z-20`}>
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
                <h3 className="text-foreground leading-tight text-3xl md:text-4xl">
                  {service.title.split('|')[0]} <br /> <span className="text-accent font-accent">{service.title.split('|')[1]}</span>
                </h3>
                <div className="w-12 h-[1px] bg-accent/40" />
              </div>
              <p className="text-body text-foreground/90 max-w-sm leading-relaxed">
                {service.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 pt-4">
                {service.subServices.map((sub: any, idx: number) => (
                  <div key={idx} className="space-y-2 group/sub cursor-default">
                    <h4 className="text-sm text-foreground font-heading uppercase tracking-wide group-hover/sub:text-accent transition-colors duration-300">{sub.title}</h4>
                    <p className="text-xs text-foreground/60 font-body leading-relaxed">{sub.desc}</p>
                  </div>
                ))}
              </div>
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
              Clinical & Aesthetic <br />
              <span className="text-accent/90 font-accent">Services</span>
            </h2>
          </motion.div>
        </div>

        {/* Staggered Editorial Blocks with Parallax */}
        <div className="max-w-7xl mx-auto space-y-20 lg:space-y-32 pb-16">
            <PortfolioItem service={servicesData[0]} index={0} />
            <PortfolioItem service={servicesData[1]} index={1} isReversed />
            <PortfolioItem service={servicesData[2]} index={2} />
        </div>

        {/* Results: Before and After */}
        <div className="max-w-6xl mx-auto mt-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 mb-12 text-center"
          >
            <h2 className="text-foreground">
              Clinical Results <br />
              <span className="text-accent/90 font-accent">Before & After</span>
            </h2>
          </motion.div>
          
          <CompareDemo />
        </div>
      </div>
    </section>
  );
};

export default Services;
