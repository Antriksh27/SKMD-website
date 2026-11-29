import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Pigmentation Treatment Mumbai | Melasma & Dark Spots | SK|MD',
  description: 'Expert pigmentation and melasma treatments at SK|MD Mumbai. Brighten dull skin, fade dark patches, and achieve an even skin tone with dermatologist-led care.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/pigmentation',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Pigmentation Treatment Mumbai | Melasma & Dark Spots | SK|MD",
  "description": "Expert pigmentation and melasma treatments at SK|MD Mumbai. Brighten dull skin, fade dark patches, and achieve an even skin tone with dermatologist-led care.",
  "url": "https://www.skmdclinic.com/services/skin/pigmentation",
  "about": {
    "@type": "MedicalCondition",
    "name": "Pigmentation"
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
        "name": "Pigmentation",
        "item": "https://www.skmdclinic.com/services/skin/pigmentation"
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
        condition="Pigmentation"
        category="Skin"
        categorySlug="skin"
        heroTitle="Brighten and Unify Your Complexion"
        heroSubtitle="Specialized treatments for melasma, sun damage, and hyperpigmentation to restore your skin’s natural radiance."
        description={
          <div className="space-y-4">
            
      <p>Uneven skin tone, dark patches, and chronic dullness are incredibly common but notoriously stubborn to treat. Hyperpigmentation occurs when melanocytes (the pigment-producing cells in our skin) go into overdrive, producing excess melanin in localized areas. This overproduction is most frequently triggered by UV exposure, hormonal fluctuations (such as pregnancy or thyroid issues), and post-inflammatory responses from injuries like acne.</p>
      <p>Conditions like Melasma, often characterized by symmetrical brown patches on the cheeks, forehead, and upper lip, are particularly complex because they are deeply tied to hormonal shifts and vascular changes in the skin. Using aggressive scrubs or the wrong type of lasers can actually worsen melasma by inducing more inflammation.</p>
      <p>At SK|MD, we use a strategic, multi-modal approach to tackle pigmentation safely at its source. We focus on inhibiting excess melanin production at the cellular level while gently accelerating cellular turnover to reveal brighter, more luminous skin.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our pigmentation protocols are rooted in precise diagnosis. We use advanced diagnostic tools to determine whether your pigment is epidermal (surface level), dermal (deep), or mixed, which entirely dictates the treatment plan.</p>
      <p>We build tailored, depigmenting skincare regimens utilizing powerful tyrosinase inhibitors (like Tranexamic acid, Kojic acid, and Vitamin C) to stop pigment formation at the source. In-clinic, we utilize medical-grade chemical peels to lift existing pigment safely without irritating the skin.</p>
      <p>For deeper, more persistent pigmentation and uneven texture, we incorporate advanced clinical exfoliation treatments and tailored peeling protocols that safely lift stubborn pigment, accelerate cell turnover, and restore natural glow without triggering rebound hyperpigmentation. Strict sun protection protocols and skin barrier support remain the foundation of all our brightening therapies.</p>
    
          </div>
        }
        symptoms={["Symmetrical dark patches on the cheeks, forehead, or upper lip (Melasma)?","Sun spots, freckles, or overall skin dullness that makes you look tired?","Uneven skin tone that simply doesn't respond to over-the-counter brightening serums?"]}
        treatments={[
          "Q-Switch laser for pigmentation",
          "Yellow retinol peel for stubborn patches - forehead, underarm pigmentation",
          "Superficial peels for tan and dullness",
          "Hydra facial",
          "Microdermabrasion for exfoliation",
          "Skin boosters for dull, dehydrated skin (Doc’s favourite for wedding glow)"
        ]}
        faqs={[
          {
            question: "Can stubborn melasma be cured permanently?",
            answer: "Melasma is a chronic pigmentary condition deeply linked to UV exposure and hormones. While it cannot be permanently cured, it can be successfully faded and maintained in remission through medical depigmenting regimens, targeted peels, and strict UV/visible light defense."
          },
          {
            question: "Why does pigmentation worsen after aggressive treatments on Indian skin?",
            answer: "Melanin-rich skin responds to heat, friction, or harsh lasers with Post-Inflammatory Hyperpigmentation (PIH). At SK|MD, we use gentle, progressive protocols that safely lift pigment without triggering defensive melanocyte rebound."
          },
          {
            question: "What is the most effective treatment for sun spots and uneven skin tone?",
            answer: "A multi-modal protocol combining prescription tyrosinase inhibitors (azelaic acid, tranexamic acid, kojic acid) with superficial medical peels and professional clinical exfoliation yields the safest, most uniform results."
          },
          {
            question: "Does blue light from screens cause facial pigmentation?",
            answer: "Yes. High-Energy Visible (HEV) blue light from screens and sunlight stimulates melanocytes to produce persistent hyperpigmentation in darker skin types. We recommend tinted broad-spectrum sunscreens containing iron oxides for complete protection."
          },
          {
            question: "How long does it take to see results from dermatological pigmentation treatments?",
            answer: "Superficial sun damage often begins lightening within 3 to 4 weeks. Deeper dermal pigmentation or stubborn melasma generally requires 8 to 12 weeks of consistent medical care."
          }
        ]}
        videoSection={{
          title: "Chemical Peels & Pigmentation Insights",
          subtitle: "Watch Dr. Shrea Kapoor explain how clinical chemical peels safely lift pigmentation, melasma, and uneven texture.",
          videos: [
            {
              url: "https://www.instagram.com/reel/Dc0Ox7XuUnr/",
              title: "Pigmentation & Clinical Peel Insights",
              caption: "Learn how clinical dermatology treatments safely lift pigmentation, melasma, and uneven skin tone without rebound irritation."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
