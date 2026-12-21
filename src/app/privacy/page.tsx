import { Metadata } from 'next';
import Link from 'next/link';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'Privacy Policy | SK|MD Clinic',
  description:
    'Privacy Policy for SK|MD Clinic, Juhu, Mumbai. Learn how Dr. Shrea Kapoor collects, protects, and handles personal, clinical, and tele-consultation data.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/privacy',
  },
};

const sections = [
  { id: 'overview', label: '1. Overview & Compliance' },
  { id: 'data-collected', label: '2. Information We Collect' },
  { id: 'purpose', label: '3. How We Use Your Data' },
  { id: 'third-parties', label: '4. Third-Party Platforms' },
  { id: 'photography', label: '5. Clinical Photography' },
  { id: 'security', label: '6. Security & Retention' },
  { id: 'cookies', label: '7. Cookies & Embeds' },
  { id: 'rights', label: '8. Your Rights' },
  { id: 'minors', label: '9. Children’s Privacy' },
  { id: 'contact', label: '10. Contact & Grievance' },
];

export default function PrivacyPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Privacy Policy' },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />

      <PageHero
        title="Privacy Policy"
        subtitle="How SK|MD Clinic protects your personal information, clinical records, and digital privacy. Last updated: December 2026."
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
                <nav aria-label="Privacy policy sections" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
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

            {/* Policy Content */}
            <div className="lg:col-span-8 space-y-10 sm:space-y-12 text-foreground/80 font-light text-sm sm:text-base leading-relaxed">
              {/* 1 */}
              <section id="overview" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  1. Overview &amp; Regulatory Commitment
                </h2>
                <p>
                  SK|MD Clinic (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the Clinic&rdquo;), founded and led by{' '}
                  <strong className="font-medium text-foreground">Dr. Shrea Kapoor</strong> (MD Dermatology, MA Clinical Psychology, LLB; Maharashtra Medical Council Registration No.{' '}
                  <strong className="font-medium text-foreground">2017 / 01 / 0053</strong>), is committed to safeguarding the privacy, dignity, and confidentiality of every visitor and patient.
                </p>
                <p>
                  This Privacy Policy explains how we collect, use, store, and protect personal and health-related information across{' '}
                  <span className="font-normal text-foreground">www.skmdclinic.com</span>, our online appointment booking portal, WhatsApp and website enquiries, tele-dermatology sessions, and in-clinic visits at 503–504 Royal Chambers, Gulmohar Road, Juhu, Mumbai 400049.
                </p>
                <p>
                  We handle personal data in alignment with applicable Indian law, including the{' '}
                  <strong className="font-medium text-foreground">Digital Personal Data Protection Act, 2023 (DPDP Act)</strong>, the{' '}
                  <strong className="font-medium text-foreground">Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</strong>, and the ethical confidentiality standards of the{' '}
                  <strong className="font-medium text-foreground">National Medical Commission (NMC)</strong> and{' '}
                  <strong className="font-medium text-foreground">Maharashtra Medical Council (MMC)</strong>.
                </p>
              </section>

              {/* 2 */}
              <section id="data-collected" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  2. Information We Collect
                </h2>
                <p>
                  We collect only the information reasonably necessary to respond to your enquiries, schedule appointments, and deliver safe, personalized dermatological, trichological, and psychodermatological care:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-accent">
                  <li>
                    <strong className="font-medium text-foreground">Identity &amp; Contact Details:</strong> Your full name, phone number, email address, age/date of birth, gender, and preferred consultation mode when you book an appointment or submit an enquiry.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Clinical &amp; Health Information (Sensitive Personal Data):</strong> Relevant medical history, skin/scalp symptoms, allergies, current medications, diagnostic blood reports, lifestyle/stress context, clinical notes, trichoscopy/dermoscopy findings, and treatment plans recorded during consultations.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Enquiry &amp; Communication Content:</strong> Messages you send via our website Contact form, email, phone, or official clinic WhatsApp number.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Technical &amp; Usage Data:</strong> Standard server and browser metadata (such as IP address, device type, operating system, browser version, and pages visited) processed automatically to keep the website secure, responsive, and accessible.
                  </li>
                </ul>
              </section>

              {/* 3 */}
              <section id="purpose" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  3. How We Use Your Data
                </h2>
                <p>Your personal and clinical data is used strictly for legitimate healthcare and administrative purposes:</p>
                <ul className="space-y-3 pl-5 list-disc marker:text-accent">
                  <li>Scheduling, confirming, rescheduling, and managing in-clinic and tele-dermatology appointments.</li>
                  <li>Conducting clinical assessments, formulating personalized treatment protocols, issuing prescriptions, and coordinating follow-up care.</li>
                  <li>Maintaining accurate longitudinal medical records in accordance with statutory medical practice standards.</li>
                  <li>Responding to patient enquiries, pre-visit questions, and post-procedure care communications.</li>
                  <li>Complying with legal, regulatory, billing, and medical-audit obligations under Indian law.</li>
                </ul>
                <p>
                  <strong className="font-medium text-foreground">No Sale or Commercial Sharing:</strong> We never sell, rent, trade, or disclose your personal or health information to third-party marketers, data brokers, or unrelated commercial entities.
                </p>
              </section>

              {/* 4 */}
              <section id="third-parties" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  4. Third-Party Platforms &amp; Service Providers
                </h2>
                <p>
                  To provide convenient booking, communication, and map/educational features, our website connects with trusted third-party tools. When you interact with these services, their respective privacy policies also apply:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-accent">
                  <li>
                    <strong className="font-medium text-foreground">Docterz Appointment Portal:</strong> Online appointment bookings link to our clinic profile on Docterz (<span className="break-all">web.docterz.in</span>), which processes booking details under healthcare data security standards.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">WhatsApp Clinic Inquiries:</strong> Clicking the WhatsApp button opens a chat with our clinic desk (+91 90847 00127). Please avoid sending sensitive diagnostic reports or intimate clinical images over chat until requested as part of your formal consultation workflow.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Website Contact Form:</strong> Enquiries submitted through the Contact page are transmitted securely to the clinic&rsquo;s enquiry handler solely so our reception team can respond to your request.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Legal Disclosures:</strong> We may disclose information only where strictly mandated by a court order, statutory health authority, or applicable Indian law.
                  </li>
                </ul>
              </section>

              {/* 5 */}
              <section id="photography" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  5. Clinical Photography &amp; Patient Consent
                </h2>
                <p>
                  Standardized clinical photographs may be taken during appointments to document baseline skin or hair status and objectively track treatment progress within your private medical chart.
                </p>
                <p>
                  Any before-and-after clinical photographs displayed on this website (such as on the{' '}
                  <Link href="/results" className="text-accent font-normal hover:underline">
                    Clinical Results
                  </Link>{' '}
                  page) are published{' '}
                  <strong className="font-medium text-foreground">exclusively with prior, explicit patient consent</strong>, without misleading digital alteration, and with identifying features obscured where applicable. Declining promotional or educational photo consent never affects your clinical care.
                </p>
              </section>

              {/* 6 */}
              <section id="security" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  6. Data Security &amp; Retention
                </h2>
                <p>
                  We maintain administrative, physical, and technical safeguards—including HTTPS encryption in transit, role-restricted access to clinical files, and confidential handling by trained clinic staff—to protect personal data against unauthorized access, loss, or misuse.
                </p>
                <p>
                  Clinical and consultation records are retained for the duration required to support ongoing patient care and to comply with applicable Indian medical record-keeping regulations (including NMC/MMC guidelines) and statutory tax/accounting laws. Non-clinical enquiry data is deleted or anonymized once no longer needed for follow-up.
                </p>
              </section>

              {/* 7 */}
              <section id="cookies" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  7. Cookies &amp; Embedded Content
                </h2>
                <p>
                  SK|MD Clinic does not deploy intrusive cross-site advertising trackers on this website. However, certain pages include third-party embeds to enhance usability and clinical education:
                </p>
                <ul className="space-y-3 pl-5 list-disc marker:text-accent">
                  <li>
                    <strong className="font-medium text-foreground">Google Maps Embed:</strong> Used on the{' '}
                    <Link href="/contact" className="text-accent font-normal hover:underline">
                      Contact
                    </Link>{' '}
                    page to display our Juhu clinic location.
                  </li>
                  <li>
                    <strong className="font-medium text-foreground">Instagram Video Embeds:</strong> Used on select treatment and Mind–Skin pages to share Dr. Shrea Kapoor&rsquo;s educational reels.
                  </li>
                </ul>
                <p>
                  These third-party embeds may set their own technical or preference cookies in accordance with Google&rsquo;s and Meta&rsquo;s privacy policies. You can manage or block cookies at any time through your browser settings.
                </p>
              </section>

              {/* 8 */}
              <section id="rights" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  8. Your Rights as a Data Principal
                </h2>
                <p>Subject to applicable Indian law and mandatory medical record retention obligations, you have the right to:</p>
                <ul className="space-y-3 pl-5 list-disc marker:text-accent">
                  <li>Request access to a summary of the personal data we hold about you and how it is processed.</li>
                  <li>Request correction, completion, or updating of inaccurate or outdated contact and demographic details.</li>
                  <li>Withdraw consent for non-essential communications or previously granted educational media use at any time.</li>
                  <li>Request erasure of personal data that is no longer required for clinical care or statutory legal retention.</li>
                </ul>
                <p>
                  To exercise any of these rights, please email us with verification details so we can protect your records against unauthorized requests.
                </p>
              </section>

              {/* 9 */}
              <section id="minors" className="scroll-mt-28 space-y-4 pb-8 border-b border-accent/10">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  9. Children&rsquo;s &amp; Adolescent Privacy
                </h2>
                <p>
                  We treat pediatric and adolescent dermatological concerns (such as teenage acne or eczema) only with the verifiable consent and involvement of a parent or legal guardian. We do not knowingly collect personal data directly from minors under 18 years of age via this website without parental authorization.
                </p>
              </section>

              {/* 10 */}
              <section id="contact" className="scroll-mt-28 space-y-4">
                <h2 className="text-2xl sm:text-3xl font-light text-foreground">
                  10. Policy Updates &amp; Grievance Contact
                </h2>
                <p>
                  We may update this Privacy Policy periodically to reflect changes in clinical practices, website integrations, or Indian legal requirements. The updated version will always be posted on this page with a revised effective date.
                </p>
                <div className="p-6 sm:p-8 bg-pearl rounded-2xl border border-accent/15 space-y-2 text-sm">
                  <p className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-accent">
                    Data Protection &amp; Clinic Contact
                  </p>
                  <p className="font-medium text-foreground">SK|MD Clinic — Dr. Shrea Kapoor</p>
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
                    MMC Registration No: 2017 / 01 / 0053 &nbsp;·&nbsp; Response timeline: within 7 business days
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
