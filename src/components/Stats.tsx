'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 6000, suffix: '+', label: 'Patients Treated', desc: 'Across all skin types and psychodermatological conditions.' },
  { value: 7, suffix: '+', label: 'Years of Practice', desc: 'Building trust through clinical and mindful excellence.' },
  { value: 4, suffix: '', label: 'Countries Trained', desc: 'India · USA · Italy · South Korea' },
  { value: 100, suffix: '%', label: 'Personalised Care', desc: 'No two patients, no two skin plans, are ever alike.' },
];

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const frameDuration = 1000 / 60;
          const totalFrames = Math.round(duration / frameDuration);
          let frame = 0;

          const counter = setInterval(() => {
            frame++;
            const progress = frame / totalFrames;
            const easedProgress = 1 - Math.pow(1 - progress, 4); // Ease out quartic
            const current = Math.round(target * easedProgress);
            
            setCount(current);

            if (frame === totalFrames) {
              setCount(target);
              clearInterval(counter);
            }
          }, frameDuration);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export function Stats() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const yValue = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const y = useSpring(yValue, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <section 
      ref={sectionRef}
      className="py-12 lg:py-20 bg-[#FDF9F6] relative z-10 overflow-hidden"
    >
      {/* Background Image (scroll on mobile/iOS to avoid fixed-attachment zoom bug, fixed on desktop) */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center bg-no-repeat bg-scroll lg:bg-fixed"
        style={{ 
          backgroundImage: 'url("/Image May 10, 2026, 12_52_54 PM.png")',
        }}
      />

      {/* Sage Green Tint Overlay */}
      <div className="absolute inset-0 bg-accent opacity-10 z-0" />

      <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none z-10">
         <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent rounded-full blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent rounded-full blur-[120px]" />
      </div>
      
      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 sm:gap-10 lg:gap-12">
          {stats.map(({ value, suffix, label, desc }, i) => (
            <motion.div 
              key={label} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.0, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center text-center group"
            >
              <div className="text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-heading text-foreground">
                <AnimatedNumber target={value} suffix={suffix} />
              </div>
              <h4 className="text-accent mt-2 mb-2 sm:mb-4 font-bold">
                {label}
              </h4>
              <p className="text-foreground/75 text-body max-w-[180px] sm:max-w-[200px]">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
