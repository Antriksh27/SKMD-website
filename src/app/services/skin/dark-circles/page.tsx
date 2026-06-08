import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Dark Circles Treatment Mumbai | Under-Eye Care | SK|MD Clinic',
  description: 'Precise dark circle treatment in Juhu, Mumbai. Vascular, pigmented, and structural causes diagnosed and treated by Dr. Shrea Kapoor, MD Dermatologist.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/dark-circles',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Dark Circles Treatment in Mumbai | SK|MD Clinic",
  "description": "Precise dark circle treatment in Juhu, Mumbai. Vascular, pigmented, and structural causes diagnosed and treated by Dr. Shrea Kapoor, MD Dermatologist.",
  "url": "https://www.skmdclinic.com/services/skin/dark-circles",
  "about": {
    "@type": "MedicalCondition",
    "name": "Dark Circles"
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
        "name": "Dark Circles",
        "item": "https://www.skmdclinic.com/services/skin/dark-circles"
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
        condition="Under-Eye Pigmentation & Dark Circles"
        category="Skin"
        categorySlug="skin"
        description="Dark circles are multifactorial. They may result from pigmentation, vascular visibility, tear trough hollowing, skin thinning, or chronic stress patterns."
        approach="At SK|MD, we identify the underlying cause before recommending intervention. The aim is structural balance and improved skin quality — not artificial brightness."
        symptoms={["Pigmentation", "Vascular visibility", "Tear trough hollowing", "Skin thinning", "Chronic stress patterns"]}
        treatments={["Targeted laser therapy", "PRP and regenerative under-eye treatments", "Tear trough fillers where appropriate", "Collagen-stimulating therapies"]}
      />
      <Footer />
    </>
  );
}
