import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Acne Treatment in Mumbai | Pimple Cure & Cystic Acne | SK|MD',
  description: 'Effective acne treatment at SK|MD in Mumbai. We target stubborn breakouts, hormonal acne, and cystic acne for clear, blemish-free skin. Book now.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/acne',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Acne Treatment in Mumbai | Pimple Cure & Cystic Acne | SK|MD",
  "description": "Effective acne treatment at SK|MD in Mumbai. We target stubborn breakouts, hormonal acne, and cystic acne for clear, blemish-free skin. Book now.",
  "url": "https://www.skmdclinic.com/services/skin/acne",
  "about": {
    "@type": "MedicalCondition",
    "name": "Acne"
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
        "name": "Acne",
        "item": "https://www.skmdclinic.com/services/skin/acne"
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
        condition="Acne"
        category="Skin"
        categorySlug="skin"
        heroTitle="Targeted Acne Treatments for Clear, Healthy Skin"
        heroSubtitle="Stop the cycle of breakouts with medical-grade treatments designed to heal inflammation and prevent future pimples."
        description={
          <div className="space-y-4">
            
      <p>Acne is a complex, multi-factorial skin condition that goes far beyond a simple surface breakout. It occurs when hair follicles become plugged with oil (sebum) and dead skin cells, creating an ideal environment for bacteria (Cutibacterium acnes) to thrive and cause intense inflammation. While it is incredibly common during puberty, adult acne (particularly hormonal acne along the jawline and chin) is a rising concern.</p>
      <p>Over-the-counter drying lotions or generic spot treatments often fail because they only treat the surface symptom without addressing underlying factors. Hormonal fluctuations, high-glycemic diets, chronic stress, and compromised skin barriers heavily influence acne severity. Whether you struggle with occasional flare-ups, persistent blackheads, or deep, painful cystic breakouts, an accurate diagnosis is the critical first step to clear skin.</p>
      <p>At SK|MD, we move beyond generic creams. We understand the profound psychological impact acne can have on self-esteem. Our goal is to quickly soothe active inflammation to prevent permanent scarring, while simultaneously regulating your skin's natural oil production and restoring its clarity.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our approach at SK|MD begins with a detailed, comprehensive clinical assessment. We don't just look at the pimple; we evaluate your lifestyle, diet, stress levels, and hormonal health to identify exact triggers. Once these factors are identified, we create a highly customized treatment plan tailored specifically to your skin's tolerance.</p>
      <p>This includes prescribing targeted topical and oral medications to address infection and inflammation from within. We focus heavily on barrier repair, using the right cleansers and moisturizers so your skin isn't stripped and irritated by acne medications.</p>
      <p>To accelerate your results, we incorporate advanced, medical-grade in-clinic procedures. This may include customized chemical peels (like Salicylic or Mandelic acid) to deeply exfoliate the pores, precise extraction therapies to safely remove comedones, and specialized therapies to fade the red or brown marks left behind.</p>
    
          </div>
        }
        symptoms={["Painful, deep cystic pimples under the skin?","Frequent blackheads and whiteheads across the T-zone?","Breakouts that consistently worsen during stressful periods or hormonal shifts?"]}
        treatments={[
          "Chemical peels for acne",
          "Extraction of blackheads and infected acne",
          "IPL for redness",
          "Carbon laser for oily acne skin",
          "LED light therapy"
        ]}
        faqs={[
          {
            question: "What causes persistent adult and hormonal acne?",
            answer: "Adult hormonal acne is driven by fluctuations in androgens, cortisol, and insulin spikes, which stimulate sebaceous glands along the jawline, chin, and lower cheeks to produce thick sebum that clogs pores and promotes bacterial overgrowth."
          },
          {
            question: "Can cystic acne be cured permanently?",
            answer: "While acne is a chronic condition influenced by genetics and hormones, it can be brought into complete long-term remission with early medical intervention, preventing future flare-ups and permanent pitted scarring."
          },
          {
            question: "How long does clinical acne treatment take to show results?",
            answer: "Most topical and oral prescription regimens begin showing substantial improvement within 4 to 8 weeks, while in-clinic clarifying chemical peels can reduce active inflammation and dry out blemishes within a few days."
          },
          {
            question: "Why do drugstore acne creams often make breakouts worse?",
            answer: "Many over-the-counter products contain harsh astringents and drying alcohols that compromise the skin's moisture barrier. When the barrier is damaged, the skin overcompensates by producing more oil, causing worse breakouts."
          },
          {
            question: "Are chemical peels safe for active acne on Indian skin?",
            answer: "Yes. When performed by a qualified dermatologist using barrier-safe beta-hydroxy acids (like Salicylic or Mandelic acid), medical peels gently unclog pores, reduce inflammation, and prevent post-acne dark marks without burning Indian skin."
          }
        ]}
        videoSection={{
          title: "Acne Insights & Video Guides",
          subtitle: "Watch Dr. Shrea Kapoor explain the science behind acne biology, hormones, and stress triggers.",
          videos: [
            {
              url: "https://www.instagram.com/reel/DPbajPZDBCi/",
              title: "Science Over Stigma: Understanding Acne Biology",
              caption: "Acne doesn't mean you're unhealthy or dirty; it means your skin biology needs targeted medical support."
            },
            {
              url: "https://www.instagram.com/p/CkshhF9vEJb/",
              title: "Stress & Breakouts: The Mind-Skin Link",
              caption: "When the mind is stressed, cortisol spikes and triggers sebum production. How to break the breakout cycle."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
