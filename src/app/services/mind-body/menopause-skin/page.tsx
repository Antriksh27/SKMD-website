import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Menopause Skin Treatment Mumbai | SK|MD Clinic',
  description: 'Hormone-aware skin planning and collagen stimulation for menopause-related skin changes in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/menopause-skin',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Menopause-Related Skin Changes"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Menopause-related skin changes are driven by hormonal decline and collagen loss. Reduced estrogen affects elasticity, hydration and inflammatory balance. Treatment begins with hormonal context evaluation and structural assessment."
        approach="Supportive intervention preserves structure during transition. The approach integrates hormone-aware skin planning to strengthen foundation — not mask change."
        symptoms={["Hormonal decline impacting skin", "Accelerated collagen loss", "Reduced skin elasticity and hydration", "Altered inflammatory balance"]}
        treatments={["Collagen stimulation therapies", "Regenerative injectables", "Energy-based tightening", "Hormone-aware skin planning", "Mind-Body Programme: Rejuvenate & Revive"]}
      />
      <Footer />
    </>
  );
}
