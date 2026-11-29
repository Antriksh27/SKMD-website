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
        treatments={[
          "PRP for under-eye dark circles",
          "Booster/PDRN injections for undereyes and dark eyelids",
          "Tear trough filler for deep hollows",
          "Gentle under-eye peel",
          "Microneedling for collagen stimulation"
        ]}
        faqs={[
          {
            question: "What is the primary cause of dark circles under the eyes?",
            answer: "Dark circles have multiple causes: hyperpigmentation (melanin deposits), vascular pooling (visible blue/purple blood vessels beneath thin skin), structural tear trough hollowness casting shadows, and lifestyle factors like chronic fatigue or allergies."
          },
          {
            question: "Can dark circles caused by genetics or hollow tear troughs be corrected?",
            answer: "Yes. Hollow, shadowed dark circles respond exceptionally well to micro-droplet dermal fillers or bio-remodeling skin boosters, which restore natural volume and lift the shadow off the lower orbital rim."
          },
          {
            question: "Are chemical peels safe for the delicate under-eye area?",
            answer: "Yes. Dermatologists use specially formulated, low-concentration periocular peels (such as arginine, lactic, or mild mandelic acid) specifically designed to lighten delicate under-eye skin safely without causing irritation."
          },
          {
            question: "Why don't standard eye creams completely remove severe dark circles?",
            answer: "Commercial eye creams only provide superficial surface hydration. They cannot alter structural bone resorption, hereditary hyperpigmentation, or deep vascular congestion that lie beneath the epidermal layer."
          },
          {
            question: "How many sessions of under-eye rejuvenation are typically needed?",
            answer: "Pigment and vascular concerns typically require 3 to 4 clinical peeling or mesotherapy sessions, whereas volume correction with dermal fillers delivers immediate rejuvenation in a single appointment with results lasting 9 to 18 months."
          }
        ]}
        videoSection={{
          title: "Under-Eye Care & Dark Circles Guide",
          subtitle: "Watch Dr. Shrea Kapoor explain the anatomy of under-eye dark circles and essential care.",
          videos: [
            {
              url: "https://www.instagram.com/reel/CtCKuouJlmt/",
              title: "Do Dark Circles Bother You? 5 Crucial Factors",
              caption: "The under-eye skin is very thin and sensitive. Discover 5 essential things to take care of beyond just applying creams."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
