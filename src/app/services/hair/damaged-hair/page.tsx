import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Damaged Hair Treatment Mumbai | Hair Recovery | SK|MD Clinic',
  description: 'Treatment for damaged, thinning, and brittle hair in Juhu, Mumbai. Dr. Shrea Kapoor addresses post-illness, post-stress, and hormonally damaged hair with targeted recovery protocols.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/damaged-hair',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Damaged Hair Treatment in Mumbai | SK|MD Clinic",
  "description": "Treatment for damaged, thinning, and brittle hair in Juhu, Mumbai. Dr. Shrea Kapoor addresses post-illness, post-stress, and hormonally damaged hair with targeted recovery protocols.",
  "url": "https://www.skmdclinic.com/services/hair/damaged-hair",
  "about": {
    "@type": "MedicalCondition",
    "name": "Damaged Hair"
  },
  "author": {
    "@type": "Physician",
    "name": "Dr. Shrea Kapoor"
  },
  "breadcrumb": {
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.skmdclinic.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://www.skmdclinic.com/services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Hair",
        "item": "https://www.skmdclinic.com/services/hair"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Damaged Hair",
        "item": "https://www.skmdclinic.com/services/hair/damaged-hair"
      }
    ]
  }
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Damaged Hair"
        category="Hair"
        categorySlug="hair"
        description="Hair damage following periods of physical or psychological stress (illness, surgery, emotional trauma, childbirth) is medically known as telogen effluvium. Hair enters a resting phase and sheds excessively. Treatment focuses on triggering the recovery phase and restoring follicular health."
        approach="We address the underlying stressor or deficiency while simultaneously delivering growth factors directly to the follicle to kickstart the anagen (growth) phase rapidly."
        symptoms={["Sudden, diffuse shedding","Hair breaking easily","Loss of volume","Dull, brittle texture"]}
        treatments={["Growth factor therapy","Mesotherapy","PRP","Nutritional supplementation protocols","Scalp health optimisation"]}
      />
      <Footer />
    </>
  );
}
