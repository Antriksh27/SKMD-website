import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Eczema Treatment Mumbai | Atopic Dermatitis | SK|MD Clinic',
  description: 'Medical eczema treatment in Juhu, Mumbai. Dr. Shrea Kapoor treats atopic dermatitis with barrier repair, stress management, and long-term stability protocols.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/eczema',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Eczema Treatment in Mumbai | SK|MD Clinic",
  "description": "Medical eczema treatment in Juhu, Mumbai. Dr. Shrea Kapoor treats atopic dermatitis with barrier repair, stress management, and long-term stability protocols.",
  "url": "https://www.skmdclinic.com/services/mind-body/eczema",
  "about": {
    "@type": "MedicalCondition",
    "name": "Eczema"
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
        "name": "Eczema",
        "item": "https://www.skmdclinic.com/services/mind-body/eczema"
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
        condition="Eczema"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Eczema (atopic dermatitis) is a chronic inflammatory condition causing dry, itchy, inflamed skin. Stress dramatically worsens flares by disrupting the skin barrier and increasing inflammation. The SK|MD approach addresses barrier function alongside triggers."
        approach="We focus on repairing the compromised skin barrier medically, while simultaneously addressing the anxiety and stress that often drive the \'itch-scratch\' cycle."
        symptoms={["Intense itching","Dry, cracked, red skin","Flares linked to emotional or environmental stress","Poor sleep due to itching"]}
        treatments={["Prescription emollients and barrier repair","Topical and systemic anti-inflammatories","Trigger identification","Psychodermatological stress management","Long-term maintenance planning"]}
      />
      <Footer />
    </>
  );
}
