'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "From the moment I stepped into Dr. Shrea's clinic, I felt an overwhelming sense of care, competence, and compassion. She listens attentively, explains every detail with clarity, and never rushes through appointments. What truly sets her apart is the way she sees the person beyond the patient. In a world where healthcare can sometimes feel impersonal, Dr. Shrea is a shining example of what medicine should be: kind, patient-centered, and deeply human.",
    author: "Mubina Bagdadi",
    role: "Google Review"
  },
  {
    quote: "Dr. Shrea Kapoor is an outstanding dermatologist known for her kindness and humility. Her gentle approach and genuine compassion make a world of difference; sometimes it's enough to start the healing process on its own. She takes the time to explain every aspect of treatment with care. I wholeheartedly recommend her; you won't be disappointed!",
    author: "Krishna Radhakrishnan",
    role: "Google Review"
  },
  {
    quote: "Excellent treatment. Extremely knowledgeable in her field. Soft spoken with a delicate hand. Dr Shrea works on a patient as a whole rather than just treatments and procedures. She understands your skin, your concern and your vision and gives the best advice. I have been consulting her for 3 years and I don't think I can go to anyone else.",
    author: "Shrishti Jadhav",
    role: "Google Review"
  },
  {
    quote: "She has helped with my child's teenage acne issue wonderfully. From sudden outburst of acne she has meticulously worked with my daughter over a year to an almost spotless skin. Very detailed and knowledgeable. We have changed cities in the last one year, but the doctor has not changed. My child only trusts Dr. Shrea.",
    author: "Jayata Jhaveri",
    role: "Google Review"
  },
  {
    quote: "I had a wonderful experience with Dr. Shrea Kapoor, a highly knowledgeable dermatologist. The consultation was detailed, and the treatment plan was explained clearly. She is polite, professional, and genuinely caring. I am very satisfied with the care received and would highly recommend her.",
    author: "Husna Ansari",
    role: "Google Review"
  },
  {
    quote: "I highly recommend visiting Dr. Kapoor for any dermatology needs. She is highly attentive, skilled and prioritizes patient, long-term solutions rather than quick fixes.",
    author: "Aman Mehta",
    role: "Google Review"
  },
  {
    quote: "I had an online session with Dr. Shrea Kapoor for my daughter who is 14 years old. Dr. Shrea spoke to her with a lot of patience, asked her so many questions, and gave her a diagnosis which was different from the earlier one. She gave advice on nutrition and patiently explained the do's and don'ts. Dr. Shrea handled her with a lot of sensitivity.",
    author: "Sunita B",
    role: "Google Review"
  },
  {
    quote: "Dr Shrea has been extremely helpful with my skin issues. She has been my go-to for a few years now. Definitely recommend!",
    author: "Urja Doshi",
    role: "Google Review"
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="min-h-[60vh] flex flex-col justify-center py-12 lg:py-20 bg-[#FCFBF9] overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 lg:px-20 mb-8 md:mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <h2 className="font-sans text-3xl md:text-5xl lg:text-6xl text-foreground leading-[1] tracking-[0.05em] uppercase font-light">
              The Patient <br />
              <span className="text-accent italic normal-case font-serif">Experience</span>
            </h2>
          </motion.div>
          

        </div>
      </div>

      {/* Auto Scroll Area */}
      <div className="relative w-full overflow-hidden py-4">
        <div className="flex w-max animate-scroll-x hover:[animation-play-state:paused]">
          {[...testimonials, ...testimonials, ...testimonials].map((item, index) => (
            <motion.div
              key={index}
              className="flex-none w-[82vw] max-w-[340px] sm:max-w-[400px] md:w-[450px] md:max-w-none mx-3 sm:mx-5 md:mx-6 bg-white/80 backdrop-blur-md p-7 sm:p-10 md:p-12 rounded-tl-[48px] rounded-br-[48px] sm:rounded-tl-[80px] sm:rounded-br-[80px] rounded-tr-lg rounded-bl-lg border border-accent/10 shadow-2xl shadow-foreground/[0.03] flex flex-col justify-between group hover:border-accent/30 transition-all duration-700 relative overflow-hidden"
            >
              {/* Decorative Quote Mark */}
              <span className="absolute -top-4 -left-2 sm:-top-6 sm:-left-4 font-serif text-[120px] sm:text-[180px] text-accent/[0.05] pointer-events-none select-none group-hover:text-accent/[0.08] transition-colors duration-1000">
                &ldquo;
              </span>

              <div className="relative z-10">
                {/* 5 Small Stars */}
                <div className="flex items-center gap-1 mb-3 sm:mb-4" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  ))}
                </div>
                <p className="font-serif italic text-lg sm:text-xl md:text-2xl leading-relaxed text-foreground font-light line-clamp-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 sm:mt-8 flex items-center justify-between border-t border-accent/10 pt-5 sm:pt-6">
                <div className="flex flex-col gap-1">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-accent">{item.author}</span>
                  <span className="font-sans text-[8px] uppercase tracking-[0.2em] text-foreground/40 font-medium">{item.role}</span>
                </div>
                <div className="w-8 h-px bg-accent/30 group-hover:w-14 transition-all duration-1000 ease-in-out" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
