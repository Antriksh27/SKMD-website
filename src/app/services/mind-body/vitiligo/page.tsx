import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Vitiligo Treatment Mumbai | SK|MD Clinic',
  description: 'Manage vitiligo with targeted repigmentation and an understanding of the psychological stress axis. Expert care in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/vitiligo',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Vitiligo"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Vitiligo is an autoimmune condition leading to pigment loss. Psychological stress may influence immune activity and progression patterns. Treatment begins with mapping distribution and immune assessment."
        approach="Management focuses on immune stability and pigment restoration. For patients with stress-triggered flares, the structured Mind-Skin intervention is recommended alongside medical management."
        symptoms={["Autoimmune pigment loss", "White patches", "Stress-influenced immune activity", "Progression patterns linked to emotional triggers"]}
        treatments={["Targeted repigmentation therapy", "Immune-modulating topical treatment", "Light-based therapy when indicated", "Long-term monitoring", "Surgical Options (Skin Transplant, NCES)", "Autoimmune Reset Programme"]}
      />
      <Footer />
    </>
  );
}
