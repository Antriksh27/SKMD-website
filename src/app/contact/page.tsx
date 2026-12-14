import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'Contact SK|MD Clinic | Dermatologist Juhu Mumbai | Book Appointment',
  description: 'Contact SK|MD Clinic in Juhu, Mumbai. Book a consultation with Dr. Shrea Kapoor. Call 9084700127 or visit 503-504 Royal Chambers, Gulmohar Rd, Juhu.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/contact',
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Contact' }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      <PageHero 
        title="Get in Touch"
        subtitle="We're available Monday to Saturday, 10am to 8pm."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-12 sm:py-20 lg:py-32 relative z-10 bg-pearl overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#313130 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-16 lg:gap-24">
            
            {/* Left: Contact Details */}
            <div className="space-y-8 sm:space-y-12">
              <div className="bg-white p-6 sm:p-10 md:p-14 shadow-2xl shadow-foreground/[0.03] rounded-tr-[40px] rounded-bl-[40px] sm:rounded-tr-[80px] sm:rounded-bl-[80px] rounded-tl-lg rounded-br-lg border border-accent/10">
                <div className="space-y-7 sm:space-y-10">
                  {/* Address */}
                  <div>
                    <h3 className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-accent mb-3 sm:mb-4">Clinic Address</h3>
                    <p className="font-sans text-base sm:text-lg text-foreground leading-relaxed font-light tracking-wide">
                      503-504 Royal Chambers<br />
                      Gulmohar Rd, Juhu<br />
                      Mumbai 400049
                    </p>
                  </div>

                  {/* Connect */}
                  <div>
                    <h3 className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-accent mb-3 sm:mb-4">Connect</h3>
                    <div className="space-y-2 font-sans font-light text-base sm:text-lg">
                      <p>Phone: <a href="tel:+919084700127" className="hover:text-accent transition-colors inline-block py-0.5">+91 90847 00127</a></p>
                      <p className="break-words">Email: <a href="mailto:shrea.kapoor@gmail.com" className="hover:text-accent transition-colors inline-block py-0.5 break-all sm:break-normal">shrea.kapoor@gmail.com</a></p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div>
                    <h3 className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-accent mb-3 sm:mb-4">Hours</h3>
                    <p className="font-sans font-light text-base sm:text-lg">
                      Monday – Saturday<br />
                      10:00 AM – 8:00 PM
                    </p>
                  </div>

                  {/* Socials */}
                  <div>
                    <h3 className="font-sans text-[10px] tracking-[0.3em] uppercase font-bold text-accent mb-3 sm:mb-4">Social</h3>
                    <div className="flex flex-wrap gap-4 sm:gap-6">
                      <a href="https://www.instagram.com/dr.shreakapoor" target="_blank" rel="noopener noreferrer" className="font-sans text-xs sm:text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors py-1">Instagram</a>
                      <a href="#" className="font-sans text-xs sm:text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors py-1">Facebook</a>
                      <a href="#" className="font-sans text-xs sm:text-sm font-bold uppercase tracking-widest hover:text-accent transition-colors py-1">YouTube</a>
                    </div>
                  </div>

                  {/* Booking */}
                  <div className="pt-6 border-t border-accent/10">
                    <a
                      href="https://web.docterz.in/#/clinics/5263/book_online_appointment"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block w-full sm:w-auto text-center bg-accent text-background px-8 sm:px-10 py-4 rounded-full font-sans uppercase text-[10px] tracking-[0.3em] font-bold shadow-xl shadow-accent/10 hover:bg-accent/90 transition-all duration-500"
                    >
                      Book Appointment
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Map & Form */}
            <div className="space-y-8 sm:space-y-12">
              <div className="w-full aspect-[4/3] sm:aspect-video md:aspect-[4/3] lg:aspect-video bg-white shadow-2xl shadow-foreground/5 relative overflow-hidden rounded-t-[3rem] sm:rounded-t-[5rem] md:rounded-t-[8rem] border border-accent/10 p-2">
                <iframe
                  title="SK|MD Clinic location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.5!2d72.8251!3d19.1075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7e15f7f7f7f%3A0x0!2sJuhu%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(1) contrast(1.1)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              {/* Contact Form */}
              <div className="bg-white p-6 sm:p-10 shadow-2xl shadow-foreground/[0.03] rounded-tl-[40px] rounded-br-[40px] sm:rounded-tl-[80px] sm:rounded-br-[80px] rounded-tr-lg rounded-bl-lg border border-accent/10">
                <h3 className="text-xl sm:text-2xl font-light mb-6 sm:mb-8">Send an Enquiry</h3>
                <form action="https://formspree.io/f/placeholder" method="POST" className="space-y-5 sm:space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block">Name</label>
                      <input type="text" id="name" name="name" required className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 focus:outline-none focus:border-accent transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block">Phone</label>
                      <input type="tel" id="phone" name="phone" required className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 focus:outline-none focus:border-accent transition-colors" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block">Email</label>
                    <input type="email" id="email" name="email" required className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 focus:outline-none focus:border-accent transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="concern" className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block">Area of Concern</label>
                    <div className="relative">
                      <select id="concern" name="concern" required defaultValue="" className="w-full text-base bg-background/50 border border-accent/20 rounded-full px-5 sm:px-6 py-3 pr-10 focus:outline-none focus:border-accent transition-colors appearance-none">
                        <option value="" disabled>Select an option</option>
                        <option value="Skin">Skin</option>
                        <option value="Hair">Hair</option>
                        <option value="Mind-Skin">Mind-Skin</option>
                        <option value="General">General Enquiry</option>
                      </select>
                      <span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-foreground/50 text-xs">▼</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-[10px] font-sans font-bold uppercase tracking-widest text-foreground/60 block">Message</label>
                    <textarea id="message" name="message" rows={4} required className="w-full text-base bg-background/50 border border-accent/20 rounded-3xl px-5 sm:px-6 py-4 focus:outline-none focus:border-accent transition-colors resize-none"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-foreground text-background font-sans font-bold uppercase text-[10px] tracking-[0.3em] py-4 rounded-full hover:bg-accent transition-colors duration-300">
                    Submit Enquiry
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
