import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Tightening & Lifting Mumbai | Non-Invasive Treatments | SK|MD',
  description: 'Non-invasive skin tightening and lifting treatments in Juhu, Mumbai by Dr. Shrea Kapoor. Collagen stimulation, HIFU, and radiofrequency for natural facial lifting.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/skin-tightening',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Skin Tightening Treatment in Mumbai | SK|MD Clinic",
  "description": "Non-invasive skin tightening and lifting treatments in Juhu, Mumbai by Dr. Shrea Kapoor. Collagen stimulation, HIFU, and radiofrequency for natural facial lifting.",
  "url": "https://www.skmdclinic.com/services/skin/skin-tightening",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Tightening"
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
        "name": "Skin Tightening",
        "item": "https://www.skmdclinic.com/services/skin/skin-tightening"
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
        condition="Skin Tightening & Lifting"
        category="Skin"
        categorySlug="skin"
        description="Collagen and elastin decline gradually. Jawlines soften. Skin loses recoil. Enhancement should preserve identity — never distort it."
        approach="Our approach to non-surgical structural support is conservative and architectural."
        symptoms={["Gradual decline of collagen and elastin", "Softening jawlines", "Loss of skin recoil", "Loss of structural support"]}
        treatments={["Energy-based tightening devices", "RF or HIFU technologies", "Neuromodulators", "Dermal fillers for structural support", "Biostimulators", "Regenerative injectables"]}
      />
      <Footer />
    </>
  );
}
