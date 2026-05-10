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
        condition="Dark Circles"
        category="Skin"
        categorySlug="skin"
        description="Dark circles are multifactorial. They can be vascular (visible blood vessels), pigmented (excess melanin), or structural (tear trough hollowing). Accurate diagnosis before treatment is essential — the wrong treatment for the wrong cause makes dark circles worse."
        approach="We first diagnose the exact cause (or combination of causes) of your dark circles. Only then do we recommend targeted medical or aesthetic interventions, bypassing generic eye creams that rarely work."
        symptoms={["Persistent dark discolouration under eyes","Hollow or sunken under-eye area","Puffiness combined with darkness","Dark circles worsening with stress or poor sleep"]}
        treatments={["Vascular laser","Pigmentation peels and topicals","Under-eye filler for structural hollowing","Lifestyle and nutrition guidance"]}
      />
      <Footer />
    </>
  );
}
