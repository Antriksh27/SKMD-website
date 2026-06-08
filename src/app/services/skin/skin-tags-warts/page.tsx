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
        condition="Wart Removal & Skin Growths"
        category="Skin"
        categorySlug="skin"
        description="Benign lesions require accurate diagnosis and careful removal. Medical dermatology remains the foundation of aesthetic excellence."
        approach="We offer medical dermatology with aesthetic precision, ensuring minimal scarring protocols and assessment of suspicious growths."
        symptoms={["Benign lesions", "Warts", "Skin tags", "Suspicious growths"]}
        treatments={["Clinical evaluation", "Safe removal techniques", "Minimal scarring protocols", "Assessment of suspicious growths"]}
      />
      <Footer />
    </>
  );
}
