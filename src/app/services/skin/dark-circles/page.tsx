import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Dark Circle Treatment in Mumbai | Under Eye Care | SK|MD',
  description: 'Reduce under-eye dark circles and puffiness with SK|MD\'s targeted treatments. Discover effective solutions for tired-looking eyes in Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/dark-circles',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Dark Circle Treatment in Mumbai | Under Eye Care | SK|MD",
  "description": "Reduce under-eye dark circles and puffiness with SK|MD\'s targeted treatments. Discover effective solutions for tired-looking eyes in Mumbai.",
  "url": "https://www.skmdclinic.com/services/skin/dark-circles",
  "about": {
    "@type": "MedicalCondition",
    "name": "Dark Circles"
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
        "name": "Dark Circles",
        "item": "https://www.skmdclinic.com/services/skin/dark-circles"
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
        condition="Dark Circles"
        category="Skin"
        categorySlug="skin"
        heroTitle="Rejuvenate Your Under-Eye Area"
        heroSubtitle="Effectively diminish dark circles, hollowing, and puffiness for a fresher, well-rested appearance."
        description={
          <div className="space-y-4">
            
      <p>The skin around your eyes (the periorbital area) is the thinnest and most delicate on your entire body. Because it lacks significant subcutaneous fat and oil glands, it is incredibly fragile and often the very first place to show signs of fatigue, stress, dehydration, and aging.</p>
      <p>Dark circles are rarely just a result of "lack of sleep." They are complex and can be caused by a variety of distinct factors. Genetic hyperpigmentation causes actual darkening of the skin. Vascular dark circles occur when dilated blood vessels show through the thin skin, creating a purplish hue. Structural dark circles are actually shadows cast by hollowing (tear troughs) due to age-related volume loss in the mid-face.</p>
      <p>Because the causes vary so drastically, eye creams alone are almost never enough. At SK|MD, we conduct a thorough anatomical evaluation to understand the exact root cause of your dark circles before recommending a highly customized, safe treatment plan.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our first step is always identifying the primary driver: pigment, vascularity, or structural shadowing. We design gentle, targeted treatments specifically formulated for the fragile periocular skin.</p>
      <p>For pigment-driven dark circles, we utilize specialized brightening peels and mesotherapy to safely fade melanin without irritating the eye area. To address vascular pooling and sluggish circulation, we employ microcirculation treatments that improve lymphatic drainage and reduce morning puffiness.</p>
      <p>For structural shadowing and hollowing, our focus shifts to careful volume restoration. Using precise, subtle applications of hyaluronic acid dermal fillers, we can lift the tear trough, instantly erasing the tired shadow and restoring a refreshed, bright-eyed appearance.</p>
    
          </div>
        }
        symptoms={["Persistent dark shadows or brown pigmentation under and around the eyes?","Noticeable hollowing, deep grooves, or \"tear troughs\"?","Morning puffiness, under-eye bags, and tired-looking eyes despite adequate sleep?"]}
        treatments={["Periocular brightening peels","Tear trough volume restoration (Fillers)","Under-eye mesotherapy & hydration","Targeted microcirculation treatments"]}
        faqs={[{"question":"Are under-eye fillers safe?","answer":"When performed by a highly trained medical dermatologist, under-eye fillers are very safe and effective. We use specialized, soft hyaluronic acid fillers and blunt cannulas to minimize bruising and ensure a smooth, natural-looking result."},{"question":"Do eye creams actually work for dark circles?","answer":"Eye creams can hydrate the skin and temporarily plump fine lines, but they cannot fix structural hollowing or deep genetic pigmentation. They are best used as maintenance alongside clinical treatments."}]}
      />
      <Footer />
    </>
  );
}
