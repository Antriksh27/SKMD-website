import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Dandruff & Scalp Treatment Mumbai | Seborrhoeic Dermatitis | SK|MD',
  description: 'Medical treatment for dandruff and scalp conditions in Juhu, Mumbai. Dr. Shrea Kapoor treats seborrhoeic dermatitis and inflammatory scalp disorders at root cause.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/dandruff',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Dandruff & Scalp Treatment in Mumbai | SK|MD Clinic",
  "description": "Medical treatment for dandruff and scalp conditions in Juhu, Mumbai. Dr. Shrea Kapoor treats seborrhoeic dermatitis and inflammatory scalp disorders at root cause.",
  "url": "https://www.skmdclinic.com/services/hair/dandruff",
  "about": {
    "@type": "MedicalCondition",
    "name": "Dandruff & Scalp"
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
        "name": "Dandruff & Scalp",
        "item": "https://www.skmdclinic.com/services/hair/dandruff"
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
        condition="Dandruff & Scalp"
        category="Hair"
        categorySlug="hair"
        description="Dandruff (seborrhoeic dermatitis) is an inflammatory scalp condition driven by yeast overgrowth, excess sebum, and immune response. It causes flaking, itching, and scalp redness. Untreated, it contributes to hair fall."
        approach="We treat the scalp as an extension of your facial skin. We focus on reducing inflammation, regulating the microbiome, and restoring the scalp barrier so healthy hair can grow."
        symptoms={["Flaky, itchy scalp","Red or inflamed patches","Greasy scales","Shedding associated with itching"]}
        treatments={["Medicated shampoo protocols","Topical anti-inflammatory treatments","Scalp serums and in-clinic treatments","Dietary and lifestyle guidance"]}
      />
      <Footer />
    </>
  );
}
