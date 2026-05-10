import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Open Pores Treatment Mumbai | Pore Minimising Treatments | SK|MD Clinic',
  description: 'Effective open pore treatment in Juhu, Mumbai. Laser, peels, and collagen-stimulating protocols by Dr. Shrea Kapoor to minimise pores and refine skin texture.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/open-pores',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Open Pores Treatment in Mumbai | SK|MD Clinic",
  "description": "Effective open pore treatment in Juhu, Mumbai. Laser, peels, and collagen-stimulating protocols by Dr. Shrea Kapoor to minimise pores and refine skin texture.",
  "url": "https://www.skmdclinic.com/services/skin/open-pores",
  "about": {
    "@type": "MedicalCondition",
    "name": "Open Pores"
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
        "name": "Open Pores",
        "item": "https://www.skmdclinic.com/services/skin/open-pores"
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
        condition="Open Pores"
        category="Skin"
        categorySlug="skin"
        description="Enlarged or visible pores are caused by excess sebum production, loss of skin elasticity, and collagen decline. They are most prominent on the nose, cheeks, and forehead. They cannot be permanently \'closed\' but can be significantly minimised with the right protocols."
        approach="We combine sebum-regulating medical therapy with collagen-stimulating procedures. By tightening the skin structure around the pore and reducing the oil flow, we achieve a refined, smoother skin surface."
        symptoms={["Visible indentations on cheeks and nose","Excessive oiliness or sebum production","Skin losing firmness causing pores to stretch","Recurrent blackheads"]}
        treatments={["Fractional laser","Chemical peels (salicylic, glycolic)","Retinoid-based regimens","Radiofrequency microneedling","Sebum-regulating medical therapy"]}
      />
      <Footer />
    </>
  );
}
