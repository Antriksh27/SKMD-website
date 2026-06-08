import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Picking Treatment Mumbai | SK|MD Clinic',
  description: 'Behaviour-linked dermatologic condition driven by anxiety. Psychoderm-informed guidance by Dr. Shrea Kapoor in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/skin-picking',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Skin Picking"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Skin picking is a behaviour-linked dermatologic condition. Anxiety, stress and compulsive patterns can perpetuate inflammation and delay healing. Treatment begins with behavioural trigger identification and skin assessment."
        approach="Reducing repetitive trauma allows skin recovery. For patients with recurrent or stress-triggered patterns, the structured Mind-Skin intervention is highly recommended."
        symptoms={["Repetitive trauma to the skin", "Anxiety and stress-linked compulsion", "Delayed healing due to picking", "Perpetuated inflammation"]}
        treatments={["Barrier protection and wound-healing support", "Psychoderm-informed behavioural guidance", "Anti-inflammatory therapy where required", "Structured monitoring and follow-up", "Mind-Skin Programme integration"]}
      />
      <Footer />
    </>
  );
}
