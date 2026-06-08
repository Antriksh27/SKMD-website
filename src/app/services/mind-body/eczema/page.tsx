import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Eczema Treatment Mumbai | SK|MD Clinic',
  description: 'Barrier repair and stress trigger modification for eczema in Juhu, Mumbai. Stronger barrier function leads to fewer flares.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/eczema',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Eczema"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Eczema is a barrier dysfunction disorder with recurrent inflammation. Stress, anxiety and sleep disruption can weaken barrier repair and increase flare frequency. Treatment begins with barrier assessment and trigger identification."
        approach="Stronger barrier function leads to fewer flares. For patients with recurrent or stress-triggered flares, the structured Mind-Skin intervention is recommended."
        symptoms={["Recurrent inflammation and flare-ups", "Weakened barrier function", "Stress and anxiety-linked exacerbation", "Sleep disruption impacting skin recovery"]}
        treatments={["Prescription anti-inflammatory therapy", "Barrier repair protocols", "Regenerative moisturisation", "Lifestyle and stress trigger modification", "Mind-Skin Programme integration"]}
      />
      <Footer />
    </>
  );
}
