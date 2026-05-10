import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Psoriasis Treatment Mumbai | Mind-Skin Approach | SK|MD Clinic',
  description: 'Expert psoriasis management in Juhu, Mumbai. Dr. Shrea Kapoor addresses stress triggers, immune dysregulation, and long-term stability using psychodermatology.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/psoriasis',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Psoriasis Treatment in Mumbai | SK|MD Clinic",
  "description": "Expert psoriasis management in Juhu, Mumbai. Dr. Shrea Kapoor addresses stress triggers, immune dysregulation, and long-term stability using psychodermatology.",
  "url": "https://www.skmdclinic.com/services/mind-body/psoriasis",
  "about": {
    "@type": "MedicalCondition",
    "name": "Psoriasis"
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
        "name": "Psoriasis",
        "item": "https://www.skmdclinic.com/services/mind-body/psoriasis"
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
        condition="Psoriasis"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Psoriasis is a chronic immune-mediated inflammatory skin condition characterised by thick, scaly plaques. Stress is one of its most significant triggers and perpetuators. At SK|MD, management addresses both the inflammatory pathway and the psychological dimension."
        approach="A purely clinical approach to psoriasis often leads to relapse. We integrate medical clearance of plaques with psychodermatological tools to downregulate the stress-immune response, achieving longer remissions."
        symptoms={["Red, scaly, thickened plaques","Itching or burning skin","Flares during high stress","Joint pain (in some cases)"]}
        treatments={["Prescription topicals (corticosteroids, vitamin D analogues)","Systemic therapy where needed","Phototherapy","Stress regulation and mind-skin practices","Relapse prevention planning"]}
      />
      <Footer />
    </>
  );
}
