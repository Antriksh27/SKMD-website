import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Open Pores Treatment Mumbai | Pore Minimising Treatments | SK|MD Clinic',
  description: 'Effective open pore treatment in Juhu, Mumbai. Laser, peels, and collagen-stimulating protocols by Dr. Shrea Kapoor to minimise pores and refine skin texture.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/open-pores',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Open Pores Treatment in Mumbai | SK|MD Clinic",
  "description": "Effective open pore treatment in Juhu, Mumbai. Laser, peels, and collagen-stimulating protocols by Dr. Shrea Kapoor to minimise pores and refine skin texture.",
  "url": "https://www.skmdclinic.com/services/skin/open-pores",
  "about": {
    "@type": "MedicalCondition",
    "name": "Open Pores"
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
        "name": "Open Pores",
        "item": "https://www.skmdclinic.com/services/skin/open-pores"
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
        condition="Enlarged Pores & Skin Texture"
        category="Skin"
        categorySlug="skin"
        description="Texture irregularities are often linked to oil imbalance, acne-related collagen loss, early dermal thinning, and genetic predisposition. As collagen integrity improves, pores appear refined and skin feels firmer. Structure determines surface."
        approach="We treat texture at a structural level, focusing on collagen renewal and structural refinement."
        symptoms={["Oil imbalance", "Acne-related collagen loss", "Early dermal thinning", "Texture irregularities"]}
        treatments={["Microneedling", "Fractional laser resurfacing", "RF-based collagen stimulation", "Biostimulators", "Energy-based devices"]}
      />
      <Footer />
    </>
  );
}
