import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Acne Treatment in Mumbai | Dr. Shrea Kapoor – SK|MD Clinic',
  description: 'Expert acne treatment in Juhu, Mumbai. Dr. Shrea Kapoor treats chronic acne with a root-cause medical approach — no quick fixes, long-term clear skin.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/acne',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Acne Treatment in Mumbai | SK|MD Clinic",
  "description": "Expert acne treatment in Juhu, Mumbai. Dr. Shrea Kapoor treats chronic acne with a root-cause medical approach — no quick fixes, long-term clear skin.",
  "url": "https://www.skmdclinic.com/services/skin/acne",
  "about": {
    "@type": "MedicalCondition",
    "name": "Acne"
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
        "name": "Acne",
        "item": "https://www.skmdclinic.com/services/skin/acne"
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
        condition="Acne"
        category="Skin"
        categorySlug="skin"
        description="Acne is an inflammatory condition — not a cosmetic inconvenience. What appears as surface breakouts often reflects deeper inflammatory activity. When not managed decisively and early, this can result in pigmentation and permanent scarring."
        approach="At SK|MD, acne treatment begins with: Clinical grading, Trigger identification (hormonal, stress-related, lifestyle), Inflammation suppression, and Barrier repair. We stabilise acne first — because stable skin heals better."
        symptoms={["Surface breakouts", "Deep inflammatory activity", "Pigmentation", "Permanent scarring"]}
        treatments={["Prescription medical therapy", "Personalised home-care regimens", "Chemical peels for active acne", "Laser treatments when required"]}
      />
      <Footer />
    </>
  );
}
