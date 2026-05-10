import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Hair Loss Treatment Mumbai | PRP & Medical Hair Restoration | SK|MD',
  description: 'Expert hair loss treatment in Juhu, Mumbai. Androgenetic alopecia, stress-related hair fall, and hormonal hair loss treated by Dr. Shrea Kapoor with PRP and medical therapy.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/hair-loss',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Hair Loss Treatment in Mumbai | SK|MD Clinic",
  "description": "Expert hair loss treatment in Juhu, Mumbai. Androgenetic alopecia, stress-related hair fall, and hormonal hair loss treated by Dr. Shrea Kapoor with PRP and medical therapy.",
  "url": "https://www.skmdclinic.com/services/hair/hair-loss",
  "about": {
    "@type": "MedicalCondition",
    "name": "Hair Loss"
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
        "name": "Hair",
        "item": "https://www.skmdclinic.com/services/hair"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Hair Loss",
        "item": "https://www.skmdclinic.com/services/hair/hair-loss"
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
        condition="Hair Loss"
        category="Hair"
        categorySlug="hair"
        description="Hair loss (alopecia) is one of the most emotionally distressing conditions seen at SK|MD. Causes include androgenetic alopecia (pattern hair loss), telogen effluvium (stress-related shedding), hormonal imbalances, nutritional deficiencies, and autoimmune conditions. Dermatologist diagnosis with trichoscopy is essential before starting treatment."
        approach="We never prescribe generic hair supplements without a diagnosis. We perform trichoscopy to assess the follicle, order specific blood panels to check for internal deficiencies, and formulate a targeted recovery plan."
        symptoms={["Increased hair fall during washing or brushing","Widening parting or visible scalp","Receding hairline","Hair shedding after illness, pregnancy, or stress"]}
        treatments={["PRP (Platelet-Rich Plasma) therapy","Growth factor therapy","Mesotherapy","Microneedling for scalp","Medical prescription (topical and oral)","Nutritional and hormonal assessment"]}
      />
      <Footer />
    </>
  );
}
