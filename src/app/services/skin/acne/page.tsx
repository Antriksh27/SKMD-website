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
        description="Acne is a chronic inflammatory skin condition affecting the hair follicles and sebaceous glands. It ranges from comedones (blackheads and whiteheads) to nodular and cystic acne. At SK|MD, acne is never just a topical problem — hormonal patterns, dietary factors, stress triggers, and the gut-skin axis are all evaluated."
        approach="Comprehensive clinical assessment including hormonal evaluation. Psychodermatological screening for stress and anxiety patterns. Personalised prescription regimen — topical, oral, or combination. No unnecessary treatments. Honest, evidence-based guidance."
        symptoms={["Persistent breakouts","Cystic or nodular acne","Acne that flares with stress or hormonal changes","Post-acne dark marks","Acne that didn't respond to earlier treatments"]}
        treatments={["Prescription topicals and orals (including isotretinoin where appropriate)","Chemical peels","LED phototherapy","Lifestyle and nutritional guidance","Stress management integration"]}
      />
      <Footer />
    </>
  );
}
