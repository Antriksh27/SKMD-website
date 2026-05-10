import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Pigmentation & Melasma Treatment Mumbai | SK|MD Clinic | Dr. Shrea Kapoor',
  description: 'Expert pigmentation and melasma treatment in Juhu, Mumbai. Root-cause diagnosis with laser, peels, and medical management by Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/pigmentation',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Pigmentation Treatment in Mumbai | SK|MD Clinic",
  "description": "Expert pigmentation and melasma treatment in Juhu, Mumbai. Root-cause diagnosis with laser, peels, and medical management by Dr. Shrea Kapoor.",
  "url": "https://www.skmdclinic.com/services/skin/pigmentation",
  "about": {
    "@type": "MedicalCondition",
    "name": "Pigmentation"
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
        "name": "Skin",
        "item": "https://www.skmdclinic.com/services/skin"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Pigmentation",
        "item": "https://www.skmdclinic.com/services/skin/pigmentation"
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
        condition="Pigmentation"
        category="Skin"
        categorySlug="skin"
        description="Pigmentation disorders including melasma, post-inflammatory hyperpigmentation, and sun spots result from dysregulated melanin production. Triggers include sun exposure, hormonal changes, medications, and inflammation. At SK|MD, pigmentation is always traced to its source before treatment."
        approach="Pigmentation cannot just be \'bleached\' away. We identify the trigger, stabilise the melanocyte activity, clear the existing pigment using advanced medical lasers or peels, and establish a strict maintenance routine."
        symptoms={["Patchy brown or grey discolouration","Dark spots after acne or injury","Uneven skin tone","Darkening around mouth, cheeks, or forehead"]}
        treatments={["Medical-grade peels","Laser toning","Prescription depigmenting agents","SPF and photoprotection protocols","Hormonal evaluation where relevant"]}
      />
      <Footer />
    </>
  );
}
