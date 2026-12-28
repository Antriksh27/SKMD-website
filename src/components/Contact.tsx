'use client';

import { motion } from 'framer-motion';

const hours = [
  { day: 'Monday – Saturday', time: '11:00 AM – 7:00 PM' },
  { day: 'Sunday', time: 'By Appointment' },
];

export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-40 bg-background relative z-10">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Header & Map Area */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="text-foreground">
                Find us in <br />
                <span className="text-accent font-accent">Juhu, Mumbai</span>
              </h2>
              <p className="text-foreground/70 text-body max-w-sm pt-6">
                A serene space dedicated to mindful dermatology and clinical excellence.
              </p>
            </motion.div>

            {/* Minimalist Map Container */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 1.5 }}
              className="space-y-3"
            >
              <div className="w-full aspect-[4/3] bg-white shadow-2xl shadow-foreground/5 relative overflow-hidden rounded-sm border border-accent/5 p-3">
                <div className="relative w-full h-full">
                  <iframe
                    title="SK|MD Clinic location map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.8!2d72.837503!3d19.1111767!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9441a228b03%3A0xf88b9904d74e35a1!2sSK%20%7C%20MD%20-%20Mindful%20Dermatology%20by%20Dr%20Shrea%20Kapoor!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(0.35) contrast(1.05) brightness(1.03)' }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
              <div className="text-right">
                <a
                  href="https://www.google.com/maps/place/SK+%7C+MD+-+Mindful+Dermatology+by+Dr+Shrea+Kapoor/@19.1111767,72.837503,783m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3be7c9441a228b03:0xf88b9904d74e35a1!8m2!3d19.1111767!4d72.837503!16s%2Fg%2F11q9461sl_?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-accent hover:text-foreground transition-colors"
                >
                  Open in Google Maps ↗
                </a>
              </div>
            </motion.div>
          </div>

          {/* Contact Details */}
          <div className="lg:pt-12 space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white p-12 md:p-16 shadow-2xl shadow-foreground/[0.03] rounded-sm border border-accent/5"
            >
              {/* Address */}
              <div className="mb-12">
                <h3 className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-accent mb-6">Clinic Address</h3>
                <p className="font-sans text-xl md:text-2xl text-foreground leading-relaxed font-light tracking-wide">
                  503–504 Royal Chambers<br />
                  Gulmohar Road, Juhu<br />
                  Mumbai – 400049
                </p>
              </div>

              {/* Contact Links */}
              <div className="space-y-6 border-t border-accent/10 pt-10 mb-12">
                <div className="flex flex-col">
                  <h4 className="text-accent">Direct Line</h4>
                  <a href="tel:+919084700127" className="text-body text-foreground hover:text-accent transition-colors">+91 90847 00127</a>
                </div>

                <div className="flex flex-col">
                  <h4 className="text-accent">Digital Presence</h4>
                  <a href="https://www.skmdclinic.com" className="text-body text-foreground hover:text-accent transition-colors">www.skmdclinic.com</a>
                </div>
                <p className="text-xs text-foreground/60 font-light mt-4 leading-relaxed">
                  For appointments before or after clinic hours and on Sundays, please contact the clinic.
                </p>
              </div>

              {/* Hours */}
              <div className="border-t border-accent/10 pt-10 mb-12">
                <h3 className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-accent mb-6">Hours of Operation</h3>
                <div className="space-y-4">
                  {hours.map(({ day, time }) => (
                    <div key={day} className="flex justify-between items-center border-b border-accent/5 pb-3">
                      <span className="font-sans text-xs md:text-sm text-foreground/70 uppercase tracking-widest">{day}</span>
                      <span className={`font-sans text-xs md:text-sm tracking-widest uppercase ${time === 'Closed' ? 'text-foreground/30' : 'text-foreground font-bold'}`}>
                        {time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-foreground/60 font-light mt-4 leading-relaxed">
                  For appointments before or after clinic hours and on Sundays, please contact the clinic.
                </p>
              </div>

              {/* Booking Button */}
              <a
                href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full text-center bg-accent text-background px-10 py-5 rounded-full font-sans uppercase text-[10px] tracking-[0.3em] font-bold shadow-xl shadow-accent/10 hover:bg-accent/90 transition-all duration-500"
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
