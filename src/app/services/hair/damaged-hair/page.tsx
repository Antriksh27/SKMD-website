import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Damaged Hair & Structural Weakening Mumbai | SK|MD Clinic',
  description: 'Support for breakage, hair thinning and worsening hair quality in Juhu, Mumbai. Expert hair treatments by Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/damaged-hair',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Damaged Hair & Structural Weakening"
        category="Hair"
        categorySlug="hair"
        description="Frequent colouring, heat styling, environmental exposure and stress can compromise hair shaft integrity and scalp stability. Our focus is not temporary shine. It is resilient, structurally stronger hair aligned with your lifestyle."
        approach="We assess structural damage to the hair shaft, scalp environment and inflammation, chemical and lifestyle exposure, and stress-related impact on hair quality."
        symptoms={["Breakage and structural weakening", "Compromised hair shaft integrity", "Worsening hair quality", "Heat styling and chemical damage"]}
        treatments={["Structural hair assessment", "Scalp environment optimization", "Regenerative hair therapies", "Lifestyle and chemical exposure management"]}
      />
      <Footer />
    </>
  );
}
