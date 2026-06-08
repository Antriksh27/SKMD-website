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
        condition="Pigmentation & Uneven Skin Tone"
        category="Skin"
        categorySlug="skin"
        description="Persistent pigmentation requires disciplined management. Pigmentation improves with consistency, not aggression."
        approach="We offer long-term correction for Melasma and Post-Inflammatory Hyperpigmentation. Protocols combine medical depigmenting agents, barrier repair, and maintenance planning to reduce relapse."
        symptoms={["Melasma", "Sun damage", "Post-acne pigmentation", "Uneven complexion"]}
        treatments={["Medical depigmenting agents", "Barrier repair strategies", "Chemical peels", "Laser treatments when indicated", "Maintenance planning to reduce relapse"]}
      />
      <Footer />
    </>
  );
}
