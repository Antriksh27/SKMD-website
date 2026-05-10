import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Acne Scar Treatment Mumbai | Laser & Microneedling | SK|MD Clinic',
  description: 'Advanced acne scar treatment in Juhu, Mumbai. Laser resurfacing, microneedling, and collagen induction therapy by Dr. Shrea Kapoor, MD Dermatologist.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/acne-scars',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Acne Scars Treatment in Mumbai | SK|MD Clinic",
  "description": "Advanced acne scar treatment in Juhu, Mumbai. Laser resurfacing, microneedling, and collagen induction therapy by Dr. Shrea Kapoor, MD Dermatologist.",
  "url": "https://www.skmdclinic.com/services/skin/acne-scars",
  "about": {
    "@type": "MedicalCondition",
    "name": "Acne Scars"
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
        "name": "Acne Scars",
        "item": "https://www.skmdclinic.com/services/skin/acne-scars"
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
        condition="Acne Scars"
        category="Skin"
        categorySlug="skin"
        description="Acne scars represent structural collagen loss caused by inflammatory acne. They are classified as atrophic (ice pick, boxcar, rolling), hypertrophic, or post-inflammatory hyperpigmentation. Treatment requires accurate typing before any intervention."
        approach="We use a multi-modality approach because no single device treats all types of acne scars. After accurate typing, we combine fractional resurfacing with collagen induction for optimal, natural structural recovery."
        symptoms={["Pitted or depressed scars","Raised or thickened scars","Dark marks remaining after acne","Uneven skin texture"]}
        treatments={["Fractional laser resurfacing","Microneedling with radiofrequency","Chemical peels","PRP (platelet-rich plasma)","Dermal fillers for deep atrophic scars","Combination protocols"]}
      />
      <Footer />
    </>
  );
}
