'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import BreadcrumbBar from './BreadcrumbBar';

interface PageHeroProps {
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; href?: string }[];
}

const PageHero = ({ title, subtitle, breadcrumbs }: PageHeroProps) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section 
      ref={sectionRef}
      className="pt-24 pb-12 sm:pt-32 sm:pb-20 lg:pt-44 lg:pb-28 bg-pearl relative overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-15 scale-110 grayscale"
        style={{ 
          backgroundImage: 'url("/hero-bg.png")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y
        }}
      />

      {/* Sage Green Tint Overlay */}
      <div className="absolute inset-0 bg-accent opacity-10 z-0" />

      {/* Decorative Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-pearl/80 via-transparent to-transparent z-0" />

      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative z-10">
        <BreadcrumbBar items={breadcrumbs} className="mb-5 sm:mb-8" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl text-foreground font-light leading-[1.1] mb-4 sm:mb-6 uppercase tracking-tight break-words">
            {title}
          </h1>
          {subtitle && (
            <p className="text-foreground/80 text-sm sm:text-base md:text-lg font-light tracking-wide max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default PageHero;
