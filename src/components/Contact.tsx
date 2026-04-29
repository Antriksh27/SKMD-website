'use client';

import { motion } from 'framer-motion';

const hours = [
  { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-20 bg-white relative z-10">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Header & Map Area */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-serif text-4xl md:text-[50px] text-charcoal font-light leading-[1.0] tracking-tight mb-4">
                Find us in <br />
                <span className="italic text-accent/90">Juhu, Mumbai</span>
              </h2>
              <p className="font-sans text-foreground/60 text-sm leading-relaxed font-light max-w-sm">
                A serene space dedicated to mindful dermatology and clinical excellence.
              </p>
            </motion.div>

            {/* Minimalist Map Container */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 1 }}
              className="w-full aspect-video md:aspect-[2/1] lg:aspect-[5/3] bg-offwhite shadow-[0_20px_50px_rgba(77,70,55,0.06)] relative overflow-hidden p-2"
            >
              <div className="relative w-full h-full">
                <iframe
                  title="SK|MD Clinic location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.5!2d72.8251!3d19.1075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7e15f7f7f7f%3A0x0!2sJuhu%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(1) contrast(1.1) brightness(1.1)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>

          {/* Contact Details */}
          <div className="lg:pt-12 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1 }}
              className="bg-white p-8 md:p-10 shadow-[0_20px_50px_rgba(77,70,55,0.04)]"
            >
              {/* Address */}
              <div className="mb-8">
                <h3 className="font-sans text-[9px] tracking-[0.2em] uppercase font-medium text-accent mb-3">Clinic Address</h3>
                <p className="font-serif text-xl md:text-2xl text-charcoal leading-relaxed">
                  503–504 Royal Chambers<br />
                  Gulmohar Road, Juhu<br />
                  Mumbai – 400049
                </p>
              </div>

              {/* Contact Links */}
              <div className="space-y-4 border-t border-foreground/10 pt-6 mb-8">
                <div className="flex flex-col gap-1 group cursor-pointer">
                  <p className="font-sans text-[9px] tracking-[0.2em] uppercase font-medium text-accent">Phone</p>
                  <a href="tel:+919084700127" className="font-serif text-xl md:text-2xl text-charcoal group-hover:text-accent transition-colors duration-300">
                    +91 90847 00127
                  </a>
                </div>
                <div className="flex flex-col gap-1 group cursor-pointer">
                  <p className="font-sans text-[9px] tracking-[0.2em] uppercase font-medium text-accent">Email</p>
                  <a href="mailto:shrea.kapoor@gmail.com" className="font-serif text-xl md:text-2xl text-charcoal group-hover:text-accent transition-colors duration-300">
                    shrea.kapoor@gmail.com
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="border-t border-foreground/10 pt-6 mb-8">
                <h3 className="font-sans text-[9px] tracking-[0.2em] uppercase font-medium text-accent mb-4">Hours of Operation</h3>
                <div className="space-y-3">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-center border-b border-foreground/5 pb-2">
                      <span className="font-sans text-xs md:text-sm text-foreground/70">{day}</span>
                      <span className={`font-sans text-xs md:text-sm tracking-wide ${time === 'Closed' ? 'text-foreground/40' : 'text-charcoal font-medium'}`}>
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Booking Button */}
              <a
                href="https://www.docterz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full text-center bg-charcoal text-white px-8 py-4 rounded-sm font-sans uppercase text-[10px] tracking-[0.2em] font-medium hover:bg-accent transition-colors duration-500"
              >
                Book on Docterz
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
