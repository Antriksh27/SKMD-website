import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'Terms of Use | SK|MD Clinic',
  description: 'Terms of Use for SK|MD Clinic in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/terms',
  },
};

export default function TermsPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Terms of Use' }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      <PageHero 
        title="Terms of Use"
        subtitle="Last updated: May 2026"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-12 sm:py-20 lg:py-32">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 max-w-4xl">
          <div className="prose prose-base sm:prose-lg prose-headings:font-light prose-headings:text-foreground prose-p:text-foreground/75 prose-a:text-accent">
            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">1. Educational Purposes Only</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              The information provided on this website is for general educational and informational purposes only. It does not constitute medical advice, diagnosis, or treatment.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">2. Clinical Consultation Required</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              Individual clinical consultations are strictly required for accurate medical diagnosis and personalized treatment planning. Online content is not a substitute for professional medical care.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">3. Results Disclaimer</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              Before and after photographs displayed on this site showcase real patient results. However, individual results may vary significantly based on patient biology, adherence to care plans, and other factors. Outcomes are not guaranteed.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">4. Appointment Cancellation Policy</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              We request that any appointment cancellations be made at least 24 hours in advance out of respect for other patients requiring medical care.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">5. Contact Information</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              For any questions regarding these terms, please contact us at: <a href="mailto:shrea.kapoor@gmail.com" className="font-bold hover:underline break-all sm:break-normal">shrea.kapoor@gmail.com</a>.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
