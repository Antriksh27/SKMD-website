import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Tightening & Lifting Mumbai | Non-Invasive Treatments | SK|MD',
  description: 'Non-invasive skin tightening and lifting treatments in Juhu, Mumbai by Dr. Shrea Kapoor. Collagen stimulation, HIFU, and radiofrequency for natural facial lifting.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/skin-tightening',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Skin Tightening Treatment in Mumbai | SK|MD Clinic",
  "description": "Non-invasive skin tightening and lifting treatments in Juhu, Mumbai by Dr. Shrea Kapoor. Collagen stimulation, HIFU, and radiofrequency for natural facial lifting.",
  "url": "https://www.skmdclinic.com/services/skin/skin-tightening",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Tightening"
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
        "name": "Skin Tightening",
        "item": "https://www.skmdclinic.com/services/skin/skin-tightening"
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
        condition="Skin Tightening"
        category="Skin"
        categorySlug="skin"
        description="With age, collagen and elastin fibres in the skin break down, causing skin to lose firmness and begin to sag. Skin tightening treatments stimulate new collagen production and restore structural support without surgery."
        approach="We believe in regenerative lifting. By using energy-based devices and bio-stimulators, we encourage your own body to produce fresh collagen, resulting in a natural, lifted, and refreshed appearance."
        symptoms={["Mild to moderate skin laxity","Softening of the jawline","Drooping cheeks or jowls","Loss of facial contour"]}
        treatments={["HIFU (High-Intensity Focused Ultrasound)","Radiofrequency skin tightening","Thread lifts (where indicated)","Collagen-stimulating injectables","Regenerative protocols"]}
      />
      <Footer />
    </>
  );
}
