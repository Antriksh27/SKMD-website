import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Dandruff & Scalp Health Mumbai | SK|MD Clinic',
  description: 'Medical management of scalp inflammation and persistent flaking in Juhu, Mumbai. Expert diagnosis by Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/dandruff',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Dandruff & Scalp Health"
        category="Hair"
        categorySlug="hair"
        description="Persistent flaking, itching or redness is not merely cosmetic. Healthy hair begins with a healthy scalp. Control is possible with correct evaluation."
        approach="Our approach involves precise identification of the condition, reducing scalp inflammation, restoring barrier balance, and preventing recurrence through structured maintenance."
        symptoms={["Persistent flaking", "Itching", "Redness", "Seborrheic Dermatitis", "Sebopsoriasis", "Scalp Psoriasis"]}
        treatments={["Precise condition identification", "Inflammation reduction protocols", "Scalp barrier restoration", "Structured maintenance routines"]}
      />
      <Footer />
    </>
  );
}
