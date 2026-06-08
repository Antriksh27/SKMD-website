import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Hair Loss & Balding Treatment Mumbai | SK|MD Clinic',
  description: 'Evidence-based hair loss treatments in Juhu, Mumbai. PRP, mesotherapy, and regenerative scalp care by Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/hair-loss',
  },
};

export default function Page() {
  return (
    <>
      <Navbar1 />
      <ConditionPageLayout
        condition="Hair Loss & Balding Treatment"
        category="Hair"
        categorySlug="hair"
        description="Hair loss does not happen overnight. It is progressive — and best addressed early. Treatment plans are individualised based on pattern, progression and scalp health."
        approach="We do not offer shortcuts or viral trends. We offer structured, medically guided recovery plans. Early intervention preserves density. Strategic care sustains it."
        symptoms={["Hair thinning at the crown / center parting / temples", "Increased scalp show", "Androgenetic Alopecia (Male Pattern Baldness)", "Female Pattern Hair Loss (FPHL)", "Alopecia Areata", "Telogen Effluvium"]}
        treatments={["PRP or Growth Factor therapy for hair regrowth", "Growth Factor Mesotherapy for follicle strengthening", "Scalp laser treatments", "Microneedling for improved scalp circulation", "Injection mesotherapy for hair root stimulation", "Hair Transplant"]}
      />
      <Footer />
    </>
  );
}
