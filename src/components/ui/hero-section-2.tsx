import React, { useRef } from 'react';
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';

interface HeroSectionProps {
  className?: string;
  title: React.ReactNode;
  subtitle?: string;
  description?: string;
  benefits: string[];
  callToAction: {
    text: string;
    href: string;
  };
  backgroundImage: string;
  sectionBackgroundImage?: string;
}

const HeroSection = React.forwardRef<HTMLElement, HeroSectionProps>(
  ({ className, title, subtitle, description, benefits, callToAction, backgroundImage, sectionBackgroundImage }, ref) => {
    const internalRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
      target: internalRef,
      offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    
    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.1,
          delayChildren: 0.3,
        },
      },
    };

    const itemVariants = {
      hidden: { y: 20, opacity: 0 },
      visible: {
        y: 0,
        opacity: 1,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
      },
    };
    
    return (
      <motion.section
        ref={(node) => {
            // Support both internal and external refs
            (internalRef as any).current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) (ref as any).current = node;
        }}
        className={cn(
          "relative flex w-full flex-col lg:flex-row h-screen min-h-[700px] bg-background overflow-hidden",
          className
        )}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Full Section Background Image with Parallax */}
        {sectionBackgroundImage && (
          <motion.div 
            className="absolute inset-0 z-0 opacity-40 scale-125"
            style={{ 
              backgroundImage: `url(${sectionBackgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              y
            }}
          />
        )}

        {/* Optional: Add a light overlay if legibility becomes an issue */}

        {/* Left Side: Content */}
        <div className="flex w-full lg:w-[65%] flex-col justify-center px-6 md:px-12 lg:pl-32 lg:pr-12 pt-32 pb-8 relative z-10 h-1/2 lg:h-full">
            <div className="max-w-2xl">
                {subtitle && (
                  <motion.div variants={itemVariants} className="mb-4 lg:mb-4">
                     <h4 className="text-foreground leading-relaxed text-xs lg:text-sm">
                        {subtitle}
                     </h4>
                  </motion.div>
                )}

                <motion.h1 
                   className="text-foreground mb-4 lg:mb-6"
                   variants={itemVariants}
                >
                    {title}
                </motion.h1>

                {description && (
                  <motion.div
                    variants={itemVariants}
                    className="relative mb-8 pl-5 border-l-2 border-accent/40"
                  >
                    <p className="italic text-xl lg:text-2xl text-foreground/80 leading-snug max-w-[90%] lg:max-w-md" style={{ fontFamily: 'var(--font-display)' }}>
                      "{description}"
                    </p>
                  </motion.div>
                )}

                {/* Benefits Pills */}
                <div className="flex flex-wrap gap-3 mb-4 lg:mb-6">
                    {benefits.map((benefit, index) => (
                        <motion.div 
                          key={index}
                          variants={itemVariants}
                          className="inline-flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-[#2D4A23]/10 hover:shadow-md transition-shadow cursor-default"
                        >
                            <div className="w-4 h-4 rounded-full bg-[#2D4A23]/10 flex items-center justify-center mr-2.5">
                                <Check className="w-2.5 h-2.5 text-[#2D4A23]" />
                            </div>
                            <span className="text-xs lg:text-sm text-foreground font-bold">
                                {benefit}
                            </span>
                        </motion.div>
                    ))}
                </div>

                <motion.div variants={itemVariants}>
                    <motion.a 
                      href={callToAction.href} 
                      className="inline-flex items-center justify-center px-6 py-3 bg-accent text-background font-sans text-[9px] md:text-[10px] font-bold uppercase tracking-[0.3em] rounded-full hover:bg-accent/90 transition-all duration-500 shadow-xl shadow-accent/20"
                    >
                        {callToAction.text}
                    </motion.a>
                </motion.div>
            </div>
        </div>

        {/* Right Side: Image with Arch Frame */}
        <motion.div 
          className="w-full lg:w-[35%] relative h-1/2 lg:h-full flex items-center justify-center lg:-ml-32"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        >
            <div className="relative aspect-[3/4] w-full max-w-[360px] mx-auto z-10 translate-y-8 lg:translate-y-12">
              {/* Clean, architectural offset frame for sensible 3D depth */}
              <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-accent/30 bg-accent/5 -z-10 transition-transform duration-700" />
              <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-full border border-accent/10 bg-white/50 -z-10" />
              
              {/* Main Image Container */}
              <div 
                className="w-full h-full bg-cover rounded-t-full shadow-xl border border-foreground/5 overflow-hidden"
                style={{ 
                  backgroundImage: `url(${backgroundImage})`,
                  backgroundPosition: 'center -100px',
                  backgroundSize: '130%',
                }}
              />
            </div>
        </motion.div>
      </motion.section>
    );
  }
);

HeroSection.displayName = "HeroSection";

export { HeroSection };
