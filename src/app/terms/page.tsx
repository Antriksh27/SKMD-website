import { Metadata } from 'next';
import Link from 'next/link';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'Terms of Use | SK|MD Clinic',
  description:
    'Terms of Use for SK|MD Clinic, Juhu, Mumbai. Review medical disclaimers, tele-consultation policies, appointment cancellation terms, and intellectual property rights.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/terms',
  },
};

const sections = [
  { id: 'acceptance', label: '1. Acceptance of Terms' },
  { id: 'educational', label: '2. Educational Content Only' },
  { id: 'emergencies', label: '3. Medical Emergencies' },
  { id: 'consultations', label: '4. Clinical & Tele-Consultations' },
  { id: 'results', label: '5. Results & Outcomes Disclaimer' },
  { id: 'appointments', label: '6. Appointments & Cancellations' },
  { id: 'mind-skin', label: '7. Mind–Skin Programme Scope' },
  { id: 'ip', label: '8. Intellectual Property' },
  { id: 'third-party', label: '9. Third-Party Links & Embeds' },
  { id: 'liability', label: '10. Limitation of Liability' },
  { id: 'governing-law', label: '11. Governing Law' },
  { id: 'contact', label: '12. Contact Information' },
];

export default function TermsPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Terms of Use' },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />

      <PageHero
        title="Terms of Use"
        subtitle="Terms governing the use of www.skmdclinic.com, educational content, and appointment bookings at SK|MD Clinic. Last updated: December 2026."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-12 sm:py-20 lg:py-28">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Quick Section Navigation */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28">
              <div className="p-5 sm:p-6 bg-pearl/70 border border-accent/15 rounded-2xl">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-accent mb-4">
                  Contents
                </p>
                <nav aria-label="Terms of use sections" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                  {sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="text-xs sm:text-sm text-foreground/75 hover:text-accent py-1 transition-colors font-light"
                    >
                      {sec.label}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            {/* Terms Content */}
            <div className="lg:col-span-8 space-y-10 sm:space-y-12 text-foreground/80 font-light text-sm sm:text-base leading-relaxed">
              {/* 1 */}
              <section id="acceptance" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  1. Acceptance of Terms
                </h2>
                <p>
                  Welcome to <span className="font-normal text-foreground">www.skmdclinic.com</span>, operated by{' '}
                  <strong className="font-medium text-foreground">SK|MD Clinic</strong> (503–504 Royal Chambers, Gulmohar Road, Juhu, Mumbai 400049), led by Dr. Shrea Kapoor (MMC Registration No. 2017 / 01 / 0053).
                </p>
                <p>
                  By accessing, browsing, submitting an enquiry, or scheduling a consultation through this website, you agree to comply with and be bound by these Terms of Use and our{' '}
                  <Link href="/privacy" className="text-accent font-normal hover:underline">
                    Privacy Policy
                  </Link>
                  . If you do not agree with any part of these terms, please discontinue use of this website.
                </p>
              </section>

              {/* 2 */}
              <section id="educational" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  2. Educational Information Only — No Doctor–Patient Relationship
                </h2>
                <p>
                  All text, condition guides, FAQs, infographics, and clinical videos published on this website are provided strictly for{' '}
                  <strong className="font-medium text-foreground">general patient education and informational purposes</strong>. They do not constitute medical advice, clinical diagnosis, prescription, or treatment recommendations.
                </p>
                <p>
                  Browsing this website, sending an enquiry via the Contact form, or messaging our clinic WhatsApp desk does{' '}
                  <strong className="font-medium text-foreground">not</strong> establish a doctor–patient relationship. Never disregard, delay, or alter prescribed medical care based on information read online.
                </p>
              </section>

              {/* 3 */}
              <section id="emergencies" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  3. Not for Medical Emergencies
                </h2>
                <p>
                  This website, its enquiry forms, email, and WhatsApp line are{' '}
                  <strong className="font-medium text-foreground">not monitored for medical or psychiatric emergencies</strong>. If you experience severe allergic reactions (such as facial/lip swelling, difficulty breathing, or anaphylaxis), widespread blistering skin eruptions, high fever with rash, or an acute mental health crisis, please seek immediate emergency medical attention at the nearest hospital emergency department.
                </p>
              </section>

              {/* 4 */}
              <section id="consultations" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  4. Clinical &amp; Tele-Dermatology Consultations
                </h2>
                <p>
                  Accurate dermatological diagnosis requires a formal consultation—either in person at our Juhu clinic or via a scheduled tele-dermatology session conducted in accordance with India&rsquo;s{' '}
                  <strong className="font-medium text-foreground">Telemedicine Practice Guidelines</strong>.
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-accent">
                  <li>Patients must provide complete, truthful medical histories, including known allergies, ongoing medications, pregnancy/lactation status, and prior procedures.</li>
                  <li>Certain conditions (such as suspicious pigmented lesions, deep cysts, or procedures requiring dermoscopy, biopsy, laser, or injectables) require mandatory in-person physical examination and cannot be diagnosed or treated solely online.</li>
                  <li>Clinical treatment plans and prescriptions are issued solely at the treating physician&rsquo;s professional discretion.</li>
                </ul>
              </section>

              {/* 5 */}
              <section id="results" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  5. Clinical Results &amp; Outcomes Disclaimer
                </h2>
                <p>
                  Before-and-after photographs displayed on this website (including on the{' '}
                  <Link href="/results" className="text-accent font-normal hover:underline">
                    Results
                  </Link>{' '}
                  page and Home page) depict real SK|MD Clinic patients shared with their explicit consent and have not been digitally altered in any way that misrepresents clinical outcomes.
                </p>
                <p>
                  However, dermatology and aesthetic medicine are not exact sciences. Individual outcomes vary substantially based on genetics, skin biology, underlying hormonal or stress factors, diagnosis severity, and adherence to prescribed home care and follow-up visits. Specific results cannot be guaranteed.
                </p>
              </section>

              {/* 6 */}
              <section id="appointments" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  6. Appointments, Cancellations &amp; Clinic Conduct
                </h2>
                <ul className="space-y-3 pl-5 list-disc marker:text-accent">
                  <li>
                    <strong className="font-medium text-foreground">Booking:</strong> Consultations may be booked via our Docterz online portal, phone (+91 90847 00127), or clinic desk during operating hours (Monday–Saturday, 11:00 AM – 7:00 PM; appointments outside these hours and on Sundays by prior arrangement with the clinic).
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Cancellations &amp; Rescheduling:</strong> We kindly request at least{' '}
                    <strong className="font-medium text-foreground">24 hours&rsquo; advance notice</strong> for cancellations or rescheduling so appointment slots can be offered to other patients requiring care.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Fees &amp; Procedures:</strong> Consultation fees and estimated procedural costs are communicated transparently before treatment begins. No cosmetic or clinical procedure is obligatory.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Right to Refuse or Defer Care:</strong> The clinic reserves the right to defer or decline elective aesthetic procedures if they are medically contraindicated or clinically inappropriate for a patient.
                  </li>
                </ul>
              </section>

              {/* 7 */}
              <section id="mind-skin" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  7. Mind–Skin &amp; Psychodermatology Programme Scope
                </h2>
                <p>
                  Participation in the{' '}
                  <Link href="/services/mind-skin/programme" className="text-accent font-normal hover:underline">
                    SK|MD Mind–Skin Programme
                  </Link>{' '}
                  is subject to an initial clinical evaluation to confirm suitability. Psychodermatological care integrates medical dermatology with evidence-based stress regulation and behavioral support; where specialized psychiatric or emergency psychological care is clinically indicated, appropriate specialist referrals will be advised.
                </p>
              </section>

              {/* 8 */}
              <section id="ip" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  8. Intellectual Property
                </h2>
                <p>
                  All content on this website—including the SK|MD Clinic name and brand marks, clinical copy, treatment frameworks, the Mind–Skin Axis educational materials, graphics, layout, and patient photographs—is the intellectual property of SK|MD Clinic or used under license/consent. You may view and print pages solely for personal, non-commercial use. Reproducing, scraping, republishing, or commercially exploiting any site content or clinical photography without prior written permission is strictly prohibited.
                </p>
              </section>

              {/* 9 */}
              <section id="third-party" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  9. Third-Party Platforms &amp; External Links
                </h2>
                <p>
                  This website links to or embeds external platforms including Docterz (appointment scheduling), WhatsApp (clinic inquiries), Instagram (educational videos), and Google Maps (clinic directions). These services are operated independently by third parties; SK|MD Clinic is not responsible for their availability, security practices, or external content.
                </p>
              </section>

              {/* 10 */}
              <section id="liability" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  10. Limitation of Liability
                </h2>
                <p>
                  While we strive to keep educational content accurate and up to date, this website is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis without warranties of any kind. To the fullest extent permitted under applicable Indian law, SK|MD Clinic and Dr. Shrea Kapoor shall not be liable for any indirect, incidental, or consequential damages arising from your access to, inability to access, or reliance on general informational material on this website.
                </p>
              </section>

              {/* 11 */}
              <section id="governing-law" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  11. Governing Law, Jurisdiction &amp; Changes
                </h2>
                <p>
                  These Terms of Use are governed by and construed in accordance with the laws of{' '}
                  <strong className="font-medium text-foreground">India</strong>. Any disputes arising out of or relating to the use of this website shall be subject to the exclusive jurisdiction of the competent courts in{' '}
                  <strong className="font-medium text-foreground">Mumbai, Maharashtra</strong>. We may revise these Terms of Use at any time by updating this page; continued use of the site constitutes acceptance of the revised terms.
                </p>
              </section>

              {/* 12 */}
              <section id="contact" className="scroll-mt-28 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  12. Contact Information
                </h2>
                <p>
                  For any questions regarding these Terms of Use, appointment policies, or clinical services, please reach out to us:
                </p>
                <div className="p-6 sm:p-8 bg-pearl rounded-2xl border border-accent/15 space-y-2 text-sm">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                    SK|MD Clinic
                  </p>
                  <p className="font-medium text-foreground">Dr. Shrea Kapoor (MD, MA, LLB)</p>
                  <p>503–504 Royal Chambers, Gulmohar Road, Juhu, Mumbai – 400049</p>
                  <p>
                    Email:{' '}
                    <a href="mailto:shrea.kapoor@gmail.com" className="text-accent font-medium hover:underline break-all sm:break-normal">
                      shrea.kapoor@gmail.com
                    </a>
                  </p>
                  <p>
                    Phone:{' '}
                    <a href="tel:+919084700127" className="text-accent font-medium hover:underline">
                      +91 90847 00127
                    </a>
                  </p>
                  <p className="text-xs text-foreground/60 pt-1">
                    Hours: Monday – Saturday, 11:00 AM – 7:00 PM &nbsp;·&nbsp; MMC Reg. No: 2017 / 01 / 0053
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
