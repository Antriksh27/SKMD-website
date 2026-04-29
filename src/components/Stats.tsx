'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 6000, suffix: '+', label: 'Patients Treated', desc: 'Across all skin types and psychodermatological conditions.' },
  { value: 5, suffix: '+', label: 'Years of Practice', desc: 'Building trust through clinical and mindful excellence.' },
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
              clearInterval(counter);
            }
          }, frameDuration);
        }
      },
      { threshold: 0.5 }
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
  const bezier = [0.22, 1, 0.36, 1];

  return (
    <section className="py-16 bg-sage relative z-10">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-12">
          {stats.map(({ value, suffix, label, desc }, i) => (
            <motion.div 
              key={label} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as any }}
              className="flex flex-col items-center text-center"
            >
              <p className="font-serif text-5xl md:text-[60px] lg:text-[70px] text-white font-light mb-3">
                <AnimatedNumber target={value} suffix={suffix} />
              </p>
              <h4 className="font-sans text-[9px] md:text-[10px] font-bold text-darkgreen uppercase tracking-[0.2em] mb-2">
                {label}
              </h4>
              <p className="font-sans text-[10px] md:text-xs text-darkgreen/60 leading-relaxed max-w-[200px]">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
