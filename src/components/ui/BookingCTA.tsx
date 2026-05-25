'use client';

import { motion } from 'framer-motion';

const BookingCTA = () => {
  return (
    <section className="py-24 bg-background relative border-t border-accent/10">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl mx-auto space-y-8"
        >
          <h2 className="text-3xl md:text-5xl text-foreground font-light leading-tight">
            Begin Your <br />
            <span className="text-accent font-accent italic">Consultation</span>
          </h2>
          <p className="text-foreground/60 text-sm md:text-base max-w-md mx-auto leading-relaxed">
            Ready to understand your skin? — Your first consultation is a conversation, not a procedure. Dr. Kapoor will listen to your history, examine your skin, and build a plan that treats the cause — not just the surface.
          </p>
          <div className="pt-8">
            <a 
              href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-background px-10 py-4 rounded-full font-sans uppercase text-[10px] tracking-[0.3em] font-bold shadow-xl hover:bg-accent/90 transition-all duration-500"
            >
              Book Consultation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BookingCTA;
