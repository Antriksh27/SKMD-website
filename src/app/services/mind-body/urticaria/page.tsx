import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Urticaria Treatment Mumbai | SK|MD Clinic',
  description: 'Manage recurrent hives and immune hypersensitivity in Juhu, Mumbai. Nervous system regulation and trigger identification.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/urticaria',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Urticaria"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Urticaria presents as recurrent hives caused by immune hypersensitivity. Stress physiology and nervous system activation can intensify histamine responses. Treatment begins with identifying triggers and immune patterns."
        approach="Stability is achieved through immune balance and trigger control. For patients with recurrent or stress-triggered flares, the structured Mind-Skin intervention is recommended."
        symptoms={["Recurrent hives", "Immune hypersensitivity", "Stress-intensified histamine responses", "Nervous system activation impacting skin"]}
        treatments={["Antihistamine and immune-stabilising therapy", "Trigger identification", "Nervous system regulation guidance", "Structured follow-up care", "Mind-Skin Programme integration"]}
      />
      <Footer />
    </>
  );
}
