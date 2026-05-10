import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Tag & Wart Removal Mumbai | Safe Dermatologist Removal | SK|MD',
  description: 'Safe, precise removal of skin tags, warts, and benign growths in Juhu, Mumbai by Dr. Shrea Kapoor. Accurate diagnosis before any procedure.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/skin-tags-warts',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Skin Tags & Warts Treatment in Mumbai | SK|MD Clinic",
  "description": "Safe, precise removal of skin tags, warts, and benign growths in Juhu, Mumbai by Dr. Shrea Kapoor. Accurate diagnosis before any procedure.",
  "url": "https://www.skmdclinic.com/services/skin/skin-tags-warts",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Tags & Warts"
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
        "name": "Skin Tags & Warts",
        "item": "https://www.skmdclinic.com/services/skin/skin-tags-warts"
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
        condition="Skin Tags & Warts"
        category="Skin"
        categorySlug="skin"
        description="Skin tags and warts are benign skin growths but require accurate diagnosis before removal. Skin tags (acrochordons) are soft, flesh-coloured growths in skin folds. Warts are caused by HPV and require specific treatment. Moles require evaluation before any intervention."
        approach="Clinical diagnosis is mandatory before any destructive procedure to ensure the lesion is completely benign. We then use minimally invasive techniques to ensure cosmetically elegant removal with rapid healing."
        symptoms={["Flesh-coloured hanging growths (tags)","Rough, hard bumps (warts)","Growths that catch on clothing","Multiple small lesions appearing suddenly"]}
        treatments={["Radiofrequency ablation","Cryotherapy","Laser removal","Electrocautery — all under sterile conditions with minimal downtime"]}
      />
      <Footer />
    </>
  );
}
