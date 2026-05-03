import React from 'react';
import { cn } from "@/lib/utils";
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface HeroSectionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  subtitle: string;
  benefits: string[];
  callToAction: {
    text: string;
    href: string;
  };
  backgroundImage: string;
}

const HeroSection = React.forwardRef<HTMLDivElement, HeroSectionProps>(
  ({ className, title, subtitle, benefits, callToAction, backgroundImage, ...props }, ref) => {
    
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
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
      },
    };
    
    return (
      <motion.section
        ref={ref}
        className={cn(
          "relative flex w-full flex-col lg:flex-row h-screen min-h-[700px] bg-background overflow-hidden",
          className
        )}
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        {...props}
      >
        {/* Left Side: Content */}
        <div className="flex w-full lg:w-[65%] flex-col justify-start px-6 md:px-12 lg:pl-32 lg:pr-12 pt-32 pb-12 relative z-10 h-1/2 lg:h-full">
            <div className="max-w-2xl">
                <motion.div variants={itemVariants} className="mb-4 lg:mb-6">
                   <h4 className="text-foreground leading-relaxed">
                      {subtitle}
                   </h4>
                </motion.div>

                <motion.h1 
                   className="text-foreground mb-6 lg:mb-10"
                   variants={itemVariants}
                >
                    {title}
                </motion.h1>

                {/* Benefits Pills */}
                <div className="flex flex-wrap gap-2.5 mb-6 lg:mb-10">
                    {benefits.map((benefit, index) => (
                        <motion.div 
                          key={index}
                          variants={itemVariants}
                          className="inline-flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-[#2D4A23]/10 hover:shadow-md transition-shadow cursor-default"
                        >
                            <div className="w-3.5 h-3.5 rounded-full bg-[#2D4A23]/10 flex items-center justify-center mr-2">
                                <Check className="w-2 h-2 text-[#2D4A23]" />
                            </div>
                            <span className="text-micro text-foreground font-bold">
                                {benefit}
                            </span>
                        </motion.div>
                    ))}
                </div>

                <motion.div variants={itemVariants}>
                    <motion.a 
                      href={callToAction.href} 
                      className="inline-flex items-center justify-center px-8 py-4 bg-accent text-background font-sans text-[10px] md:text-[11px] font-bold uppercase tracking-[0.3em] rounded-full hover:bg-accent/90 transition-all duration-500 shadow-xl shadow-accent/20"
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
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="relative aspect-[3/4] w-full max-w-[360px] mx-auto z-10">
              {/* Clean, architectural offset frame for sensible 3D depth */}
              <div className="absolute inset-0 translate-x-5 translate-y-5 rounded-t-full border border-accent/30 bg-accent/5 -z-10 transition-transform duration-700" />
              <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-t-full border border-accent/10 bg-white/50 -z-10" />
              
              {/* Main Image Container */}
              <div 
                className="w-full h-full bg-cover bg-top rounded-t-full shadow-xl border border-foreground/5 overflow-hidden"
                style={{ 
                  backgroundImage: `url(${backgroundImage})`,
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
