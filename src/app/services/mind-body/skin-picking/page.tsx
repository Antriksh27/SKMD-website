import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Picking (Excoriation) Treatment Mumbai | SK|MD Clinic',
  description: 'Compassionate treatment for skin picking disorder in Juhu, Mumbai. Dr. Shrea Kapoor combines dermatology and psychodermatology for lasting recovery.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/skin-picking',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Skin Picking Treatment in Mumbai | SK|MD Clinic",
  "description": "Compassionate treatment for skin picking disorder in Juhu, Mumbai. Dr. Shrea Kapoor combines dermatology and psychodermatology for lasting recovery.",
  "url": "https://www.skmdclinic.com/services/mind-body/skin-picking",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Picking"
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
        "name": "Mind & Body",
        "item": "https://www.skmdclinic.com/services/mind-body"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Skin Picking",
        "item": "https://www.skmdclinic.com/services/mind-body/skin-picking"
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
        condition="Skin Picking"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Skin picking disorder (excoriation disorder) is a body-focused repetitive behaviour causing skin damage, infection, and significant distress. It sits at the intersection of dermatology and psychiatry. The SK|MD approach addresses both the skin damage and the behavioural pattern."
        approach="Shame often surrounds this condition. We provide a non-judgmental space, treating the physical wounds medically while using psychodermatological techniques to address the habit loop."
        symptoms={["Recurrent picking resulting in lesions","Repeated attempts to stop","Picking triggered by anxiety or boredom","Significant distress or impairment"]}
        treatments={["Wound care and infection management","Psychodermatological evaluation","Habit reversal strategies","Referral for CBT or psychological support where needed"]}
      />
      <Footer />
    </>
  );
}
