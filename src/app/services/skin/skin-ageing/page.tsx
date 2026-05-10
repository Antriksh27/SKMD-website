import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Ageing & Anti-Ageing Treatments Mumbai | SK|MD Clinic',
  description: 'Preventive and regenerative skin ageing treatments in Juhu, Mumbai. Dr. Shrea Kapoor takes a science-backed approach to healthy, graceful skin ageing.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/skin-ageing',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Skin Ageing Treatment in Mumbai | SK|MD Clinic",
  "description": "Preventive and regenerative skin ageing treatments in Juhu, Mumbai. Dr. Shrea Kapoor takes a science-backed approach to healthy, graceful skin ageing.",
  "url": "https://www.skmdclinic.com/services/skin/skin-ageing",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Ageing"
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
        "name": "Skin Ageing",
        "item": "https://www.skmdclinic.com/services/skin/skin-ageing"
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
        condition="Skin Ageing"
        category="Skin"
        categorySlug="skin"
        description="Healthy skin ageing is about maintaining skin resilience, not reversing time. The SK|MD approach to ageing focuses on collagen preservation, barrier strengthening, and evidence-based regenerative protocols — starting earlier rather than correcting later."
        approach="We practice \'Pro-Ageing\' dermatology. The goal is elegant, healthy skin at any decade. We rely on scientifically proven actives and structural support to keep the skin functioning optimally."
        symptoms={["Fine lines and dynamic wrinkles","Loss of volume or plumpness","Dull, sluggish skin turnover","Increased dryness and sensitivity"]}
        treatments={["Preventive retinoid and antioxidant protocols","Collagen-stimulating laser treatments","PRP and growth factor therapies","Medical-grade skincare regimens","Nutritional and lifestyle optimisation"]}
      />
      <Footer />
    </>
  );
}
