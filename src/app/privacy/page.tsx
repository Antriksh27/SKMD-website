import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import PageHero from '@/components/ui/PageHero';

export const metadata: Metadata = {
  title: 'Privacy Policy | SK|MD Clinic',
  description: 'Privacy Policy for SK|MD Clinic in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/privacy',
  },
};

export default function PrivacyPage() {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Privacy Policy' }
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar1 />
      
      <PageHero 
        title="Privacy Policy"
        subtitle="Last updated: May 2026"
        breadcrumbs={breadcrumbs}
      />

      <section className="py-12 sm:py-20 lg:py-32">
        <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 max-w-4xl">
          <div className="prose prose-base sm:prose-lg prose-headings:font-light prose-headings:text-foreground prose-p:text-foreground/75 prose-a:text-accent">
            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">1. Data Collected</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              We collect personal information such as your name, phone number, email address, and necessary health information relevant strictly for consultation and treatment purposes.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">2. How Data is Used</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              Your data is used solely for appointment management, clinical follow-up care, and maintaining your medical records in accordance with standard dermatological practices.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">3. Data Sharing</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              We do not share your personal or health data with third parties, except for our integrated clinic booking platform (Docterz), which complies with medical data security standards.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">4. Medical Ethics & Record Handling</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              Patient records are handled in strict accordance with medical ethics and confidentiality guidelines established by the Medical Council of India.
            </p>

            <h2 className="text-2xl sm:text-3xl font-light mb-4 sm:mb-6">5. Contact Information</h2>
            <p className="mb-6 sm:mb-8 text-sm sm:text-base leading-relaxed">
              For any queries regarding your data or this privacy policy, please contact us at: <a href="mailto:shrea.kapoor@gmail.com" className="font-bold hover:underline break-all sm:break-normal">shrea.kapoor@gmail.com</a>.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
