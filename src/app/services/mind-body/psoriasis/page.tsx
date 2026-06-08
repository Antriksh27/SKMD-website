import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Psoriasis Treatment Mumbai | SK|MD Clinic',
  description: 'Manage psoriasis flares with immunomodulatory therapy and the SK|MD Mind-Skin Programme in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/psoriasis',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Psoriasis"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Psoriasis is a chronic immune-mediated inflammatory condition. Stress, emotional triggers and systemic inflammation often influence flare patterns and severity. Treatment begins with clinical grading, trigger mapping and incorporating the SK|MD Mind-Skin Programme."
        approach="Control improves when inflammatory pathways are stabilised. For patients with recurrent or stress-triggered flares, the structured Mind-Skin intervention is recommended."
        symptoms={["Recurrent inflammatory plaques", "Stress-induced flares", "Emotional triggers affecting severity", "Systemic inflammation"]}
        treatments={["Medical immunomodulatory therapy", "Light-based therapy where indicated", "Gut reset protocols", "Stress & Resilience planning", "Mind-Skin Programme"]}
      />
      <Footer />
    </>
  );
}
