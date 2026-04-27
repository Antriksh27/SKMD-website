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
    <section id="services" className="py-24 md:py-32 bg-offwhite border-t border-foreground/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-l-2 border-sage/20 pl-8">
          <div className="space-y-4 max-w-2xl">

            <h2 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.1] tracking-tighter">The Three Pillars of <br /><span className="italic">Mindful Care</span></h2>
          </div>
          <p className="font-sans text-sm text-foreground/50 max-w-xs leading-relaxed pb-2 uppercase tracking-widest">
            A curated integration of clinical science, aesthetic art, and psychological wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] as any }}
              whileHover={{ y: -5 }}
              className={`
                relative group overflow-hidden bg-white border-t-4 border-sage p-8 md:p-10 flex flex-col
                ${service.size === 'large' ? 'md:col-span-2 md:row-span-2 min-h-[350px] justify-end' : 'min-h-[180px] justify-between'}
                hover:border-accent transition-all duration-500 shadow-sm hover:shadow-xl
              `}
            >
              {service.size === 'large' && (
                <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
              )}
              
              <div className="relative z-10 space-y-3">
                <p className="font-sans text-[10px] tracking-widest text-sage uppercase font-bold group-hover:text-accent transition-colors">
                  {service.category}
                </p>
                <h3 className={`font-serif text-foreground group-hover:text-accent transition-colors ${service.size === 'large' ? 'text-4xl' : 'text-xl'}`}>
                  {service.title}
                </h3>
                {service.description && (
                  <p className="font-sans text-sm text-foreground/60 max-w-md leading-relaxed">
                    {service.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
