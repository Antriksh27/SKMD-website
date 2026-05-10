import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Menopause Skin & Hair Treatment Mumbai | Hormonal Dermatology | SK|MD',
  description: 'Expert dermatological care for menopause-related skin and hair changes in Mumbai. Dr. Shrea Kapoor addresses dullness, hair fall, and hormonal skin shifts.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/menopause-skin',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Menopause & Skin Treatment in Mumbai | SK|MD Clinic",
  "description": "Expert dermatological care for menopause-related skin and hair changes in Mumbai. Dr. Shrea Kapoor addresses dullness, hair fall, and hormonal skin shifts.",
  "url": "https://www.skmdclinic.com/services/mind-body/menopause-skin",
  "about": {
    "@type": "MedicalCondition",
    "name": "Menopause & Skin"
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
        "name": "Menopause & Skin",
        "item": "https://www.skmdclinic.com/services/mind-body/menopause-skin"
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
        condition="Menopause & Skin"
        category="Mind & Body"
        categorySlug="mind-body"
        description="Menopause brings significant hormonal shifts that affect the skin and hair — reduced oestrogen leads to collagen loss, dryness, dullness, and increased sensitivity. Hair fall, changes in body composition, and skin laxity are common. These changes deserve specialist dermatological attention."
        approach="We support women through this transition by replacing what the skin is losing hormonally. We use bio-stimulators, deep hydration, and specific topicals to keep the skin matrix strong."
        symptoms={["Sudden dryness and sensitivity","Accelerated volume loss or sagging","Thinning hair or widening parting","Loss of 'glow' or radiance"]}
        treatments={["Skin barrier restoration","Collagen-stimulating treatments","Hair restoration protocols","Hormonal skin management strategies","Lifestyle and nutritional guidance"]}
      />
      <Footer />
    </>
  );
}
