import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Hair Fall Treatment in Mumbai | Stop Hair Shedding | SK|MD',
  description: 'Stop excessive hair fall and shedding with evidence-based dermatological treatments at SK|MD Mumbai. Dr. Shrea Kapoor provides targeted clinical protocols for hair fall.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/hair-fall',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Hair Fall Treatment in Mumbai | Stop Hair Shedding | SK|MD",
  "description": "Stop excessive hair fall and shedding with evidence-based dermatological treatments at SK|MD Mumbai. Dr. Shrea Kapoor provides targeted clinical protocols for hair fall.",
  "url": "https://www.skmdclinic.com/services/hair/hair-fall",
  "about": {
    "@type": "MedicalCondition",
    "name": "Hair Fall"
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
        "name": "Hair Fall",
        "item": "https://www.skmdclinic.com/services/hair/hair-fall"
      }
    ]
  }
};

export default function HairFallPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Hair Fall"
        category="Hair"
        categorySlug="hair"
        heroTitle="Targeted Clinical Hair Fall Solutions"
        heroSubtitle="Diagnose root causes, arrest active shedding, and restore strong, resilient hair with dermatologist-guided protocols."
        description={
          <div className="space-y-4">
            <p>
              Hair fall is one of the most alarming and emotionally challenging concerns an individual can experience. While shedding between 50 to 100 strands a day is part of the normal physiological hair renewal cycle, sudden clumps in the shower drain, on pillows, or in your brush signal an underlying biological disruption.
            </p>
            <p>
              Acute hair fall, frequently diagnosed as Telogen Effluvium, occurs when a physical, hormonal, or emotional stressor forces a large percentage of growing (anagen) follicles into a premature shedding (telogen) phase. Common triggers include high stress, recent viral illness, postpartum hormonal shifts, rapid weight changes, or systemic nutritional deficiencies such as low ferritin (iron), vitamin D3, or vitamin B12.
            </p>
            <p>
              At SK|MD, we move beyond generic store-bought hair oils and commercial supplements. Dr. Shrea Kapoor combines meticulous medical diagnostics with targeted clinical interventions to accurately pinpoint the cellular drivers of your hair fall, anchor vulnerable roots, and reactivate healthy hair growth cycles.
            </p>
          </div>
        }
        approach={
          <div className="space-y-4">
            <p>
              Our protocol begins with comprehensive trichoscopic scalp magnification and detailed clinical blood evaluations to identify specific metabolic, hormonal, or nutritional deficiencies triggering follicular instability.
            </p>
            <p>
              Once underlying triggers are identified, we establish a personalized stabilization protocol utilizing evidence-based topical treatments, peptide formulations, and targeted medical supplementation to rapidly arrest active shedding.
            </p>
            <p>
              For accelerated root strengthening and follicle recovery, we combine in-clinic regenerative therapies (such as growth factor concentrates and specialized micro-infusions) to nourish the dermal papilla, improve microcirculation, and safely guide dormant follicles back into active anagen growth.
            </p>
          </div>
        }
        symptoms={[
          "Excessive strands falling out during washing, combing, or waking up on your pillow?",
          "A sudden noticeable reduction in overall ponytail thickness or hair volume?",
          "Active shedding that began 2 to 3 months after a stressful life event, illness, or diet shift?",
          "Scalp sensitivity or tenderness accompanying noticeable diffuse shedding across the head?"
        ]}
        treatments={[
          "Trichoscopic Scalp & Follicle Diagnostics",
          "Prescription Medical Stabilization Protocols",
          "Targeted Nutritional & Metabolic Correction",
          "Growth Factor & Regenerative Infusions",
          "Scalp Microbiome & Anti-Inflammatory Care"
        ]}
        faqs={[
          {
            question: "How much daily hair shedding is considered abnormal?",
            answer: "Shedding 50 to 100 strands a day is normal. If you notice clumps in the shower drain, sudden thinning of your ponytail, or widespread shedding exceeding 150 strands daily, you may be experiencing acute Telogen Effluvium."
          },
          {
            question: "What are the most common nutritional deficiencies causing hair fall?",
            answer: "Low ferritin (iron stores), vitamin D3 deficiency, low serum B12, and inadequate dietary protein intake are the leading nutritional drivers of diffuse hair shedding in Indian men and women."
          },
          {
            question: "Can acute hair fall after illness, surgery, or fever stop on its own?",
            answer: "Yes. Post-fever or post-stress shedding usually self-resolves within 3 to 6 months once the trigger passes. However, a dermatological consultation ensures nutritional stores are replenished quickly to prevent prolonged chronic shedding."
          },
          {
            question: "Does hard water in cities like Mumbai cause severe hair fall?",
            answer: "Hard water does not cause true follicular hair fall from the roots, but heavy mineral deposits weaken the hair shaft, making strands brittle, dry, and prone to breakage near the scalp that can mimic hair loss."
          },
          {
            question: "How do growth factor concentrates (GFC) stop excessive hair fall?",
            answer: "GFC isolates concentrated regenerative growth factors from your own blood platelets and delivers them directly into the scalp dermis, prolonging the anagen (active growth) phase and signaling resting follicles to re-enter growth."
          }
        ]}
        videoSection={{
          title: "Hair Fall: Root Causes & Deficiencies",
          subtitle: "Watch Dr. Shrea Kapoor break down internal blood tests, deficiencies, and the truth about hair gummies.",
          videos: [
            {
              url: "https://www.instagram.com/reel/CsoaO4ypSrU/",
              title: "Why Scalp Serums Might Not Work Alone",
              caption: "Hair roots are 7mm beneath the skin. Ferritin, B12, and thyroid imbalances are key drivers of hairfall in Indian women."
            },
            {
              url: "https://www.instagram.com/reel/ClRQIQULd6v/",
              title: "Getting Under Your Scalp: Internal Deficiencies",
              caption: "Could internal dysregulations be causing your hair shedding? Essential blood tests to check before starting treatments."
            },
            {
              url: "https://www.instagram.com/reel/CsWWK1tIRgj/",
              title: "The Truth About Hair Vitamin Gummies",
              caption: "Added sugars, low dosages, and gut absorption issues: why vitamin gummies are rarely what they claim to be."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
