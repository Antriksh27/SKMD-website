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
        condition="Healthy Skin Ageing & Regeneration"
        category="Skin"
        categorySlug="skin"
        description="Ageing is natural. Premature decline is modifiable. We help patients invest in skin longevity — not reactive correction. Longevity is deliberate."
        approach="Healthy skin ageing focuses on collagen preservation, preventive intervention, structural support, and long-term planning."
        symptoms={["Premature skin decline", "Loss of collagen", "Need for preventive intervention", "Signs of natural ageing"]}
        treatments={["Preventive neuromodulators", "Biostimulators", "PRP and regenerative therapies", "Energy-based collagen stimulation", "Maintenance treatment mapping"]}
      />
      <Footer />
    </>
  );
}
