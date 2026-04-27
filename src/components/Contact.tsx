'use client';

import { useIntersection } from '../hooks/useIntersection';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Youtube, ExternalLink } from 'lucide-react';

const hours = [
  { day: 'Monday – Saturday', time: '10:00 AM – 8:00 PM' },
  { day: 'Sunday', time: 'Closed' },
];

export function Contact() {
  const ref = useIntersection();

  return (
    <section id="contact" className="py-28 md:py-36 bg-cream-200" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="reveal mb-16">

          <h2 className="font-serif text-4xl md:text-5xl text-charcoal-900 mt-4 font-light leading-tight">
            Find us in <em className="italic text-sage-600">Juhu, Mumbai</em>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info panel */}
          <div className="space-y-6 reveal">
            {/* Address */}
            <div className="bg-white rounded-3xl p-8 border border-cream-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} className="text-sage-600" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-charcoal-800 mb-1">Clinic Address</h3>
                  <p className="font-sans text-sm text-charcoal-500 leading-relaxed">
                    503–504 Royal Chambers<br />
                    Gulmohar Road, Juhu<br />
                    Mumbai – 400049
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <a
                  href="tel:+919084700127"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 bg-cream-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-sage-100 transition-colors duration-200">
                    <Phone size={16} className="text-charcoal-500 group-hover:text-sage-600 transition-colors duration-200" />
                  </div>
                  <div>
                    <p className="font-sans text-[10px] text-charcoal-400 uppercase tracking-widest">Phone</p>
                    <p className="font-sans text-sm text-charcoal-700 font-medium group-hover:text-sage-700 transition-colors duration-200">
                      +91 90847 00127
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:shrea.kapoor@gmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 bg-cream-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-sage-100 transition-colors duration-200">
                    <Mail size={16} className="text-charcoal-500 group-hover:text-sage-600 transition-colors duration-200" />
                  </div>
                  <div>
                    <p className="font-sans text-[10px] text-charcoal-400 uppercase tracking-widest">Email</p>
                    <p className="font-sans text-sm text-charcoal-700 font-medium group-hover:text-sage-700 transition-colors duration-200">
                      shrea.kapoor@gmail.com
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-3xl p-8 border border-cream-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-sage-100 rounded-xl flex items-center justify-center">
                  <Clock size={18} className="text-sage-600" />
                </div>
                <h3 className="font-sans text-sm font-semibold text-charcoal-800">Hours of Operation</h3>
              </div>
              <div className="space-y-3">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex justify-between items-center text-sm">
                    <span className="font-sans text-charcoal-600">{day}</span>
                    <span className={`font-sans font-medium ${time === 'Closed' ? 'text-charcoal-400' : 'text-sage-700'}`}>
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social & Booking */}
            <div className="bg-charcoal-900 rounded-3xl p-8">
              <h3 className="font-sans text-sm font-semibold text-white mb-4">Book Online</h3>
              <p className="font-sans text-xs text-charcoal-400 mb-5">
                Appointments available via Docterz or by phone.
              </p>
              <a
                href="https://www.docterz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center mb-6"
              >
                Book on Docterz <ExternalLink size={14} />
              </a>
              <div className="border-t border-charcoal-700 pt-5">
                <p className="font-sans text-[10px] text-charcoal-500 uppercase tracking-widest mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: Instagram, label: 'Instagram', href: '#' },
                    { icon: Facebook, label: 'Facebook', href: '#' },
                    { icon: Youtube, label: 'YouTube', href: '#' },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-9 h-9 rounded-xl bg-charcoal-800 flex items-center justify-center text-charcoal-400 hover:text-white hover:bg-sage-700 transition-all duration-200"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="reveal" style={{ transitionDelay: '150ms' }}>
            <div className="rounded-3xl overflow-hidden h-full min-h-[500px] border border-cream-300 shadow-lg">
              <iframe
                title="SK|MD Clinic location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.5!2d72.8251!3d19.1075!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b7e15f7f7f7f%3A0x0!2sJuhu%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '500px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
