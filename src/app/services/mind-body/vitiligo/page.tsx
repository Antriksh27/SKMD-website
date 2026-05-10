import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Vitiligo Treatment Mumbai | Inside-Out Approach | SK|MD Clinic',
  description: 'Compassionate vitiligo treatment in Juhu, Mumbai. Dr. Shrea Kapoor combines medical dermatology with psychological support for whole-person care.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/vitiligo',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Vitiligo Treatment in Mumbai | SK|MD Clinic",
  "description": "Compassionate vitiligo treatment in Juhu, Mumbai. Dr. Shrea Kapoor combines medical dermatology with psychological support for whole-person care.",
  "url": "https://www.skmdclinic.com/services/mind-body/vitiligo",
  "about": {
    "@type": "MedicalCondition",
    "name": "Vitiligo"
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
        "name": "Vitiligo",
        "item": "https://www.skmdclinic.com/services/mind-body/vitiligo"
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
        condition="Vitiligo"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Vitiligo causes loss of skin pigment in patches due to destruction of melanocytes. It is an autoimmune condition often exacerbated by stress. Beyond the clinical dimension, vitiligo deeply affects self-confidence and identity — the psychodermatological component of treatment is essential."
        approach="We provide comprehensive, compassionate care. Medical treatments aim to halt progression and encourage repigmentation, while psychological support helps patients navigate the profound emotional impact of the condition."
        symptoms={["Loss of pigment on skin","Premature greying of hair","Patches expanding during stressful periods","Significant emotional distress"]}
        treatments={["Phototherapy (NB-UVB)","Topical immunomodulators","Systemic treatment (in selected cases)","Psychodermatological counselling and support"]}
      />
      <Footer />
    </>
  );
}
