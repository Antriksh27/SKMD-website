import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Urticaria Treatment Mumbai | Chronic Hives | SK|MD Clinic',
  description: 'Expert urticaria treatment in Juhu, Mumbai. Dr. Shrea Kapoor identifies stress and immune triggers behind chronic hives for lasting relief.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/urticaria',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Urticaria Treatment in Mumbai | SK|MD Clinic",
  "description": "Expert urticaria treatment in Juhu, Mumbai. Dr. Shrea Kapoor identifies stress and immune triggers behind chronic hives for lasting relief.",
  "url": "https://www.skmdclinic.com/services/mind-body/urticaria",
  "about": {
    "@type": "MedicalCondition",
    "name": "Urticaria"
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
        "name": "Urticaria",
        "item": "https://www.skmdclinic.com/services/mind-body/urticaria"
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
        condition="Urticaria"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Urticaria (hives) causes intensely itchy, raised welts that can appear anywhere on the body. Chronic urticaria lasts more than 6 weeks and is frequently stress-triggered or worsened. Identifying the trigger — immune, physical, or psychological — is the first step to management."
        approach="We work to stabilise the mast cells medically while identifying the exact emotional or physical triggers. Chronic hives are a classic mind-body condition that responds well to dual management."
        symptoms={["Raised, itchy welts that appear and fade","Flares linked to anxiety or overwhelm","Swelling of lips or eyes (angioedema)","Disrupted sleep"]}
        treatments={["Antihistamine protocols","Immunomodulatory therapy","Trigger identification and avoidance","Stress management integration"]}
      />
      <Footer />
    </>
  );
}
