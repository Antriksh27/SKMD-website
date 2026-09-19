import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Chemical Peels Treatment Mumbai | Glow & Pigmentation | SK|MD',
  description: 'Experience medical-grade chemical peels in Mumbai at SK|MD Clinic. Dermatologist-calibrated peels for acne, dark spots, melasma, and skin texture with Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/chemical-peels',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Chemical Peels Treatment Mumbai | Glow & Pigmentation | SK|MD",
  "description": "Experience medical-grade chemical peels in Mumbai at SK|MD Clinic. Dermatologist-calibrated peels for acne, dark spots, melasma, and skin texture with Dr. Shrea Kapoor.",
  "url": "https://www.skmdclinic.com/services/skin/chemical-peels",
  "about": {
    "@type": "MedicalProcedure",
    "name": "Chemical Peels"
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
        "name": "Chemical Peels",
        "item": "https://www.skmdclinic.com/services/skin/chemical-peels"
      }
    ]
  }
};

export default function ChemicalPeelsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Chemical Peels"
        category="Skin"
        categorySlug="skin"
        heroTitle="Medical-Grade Chemical Peels in Mumbai"
        heroSubtitle="Dermatologist-formulated peeling protocols to gently renew skin texture, lift deep pigmentation, and restore luminous skin."
        description={
          <div className="space-y-4">
            <p>
              Chemical peels are one of dermatology&apos;s most versatile and proven clinical tools. Far beyond superficial exfoliation, medical peels work by applying carefully buffered chemical solutions that gently dissolve intercellular adhesion bonds within the epidermis, triggering controlled cellular renewal and accelerated collagen synthesis.
            </p>
            <p>
              At SK|MD Clinic in Juhu, Mumbai, Dr. Shrea Kapoor tailors every peel specifically to Indian Fitzpatrick skin types (III to V). This specialized calibration prevents post-inflammatory rebound hyperpigmentation (PIH) while effectively clearing active acne comedones, fading stubborn melasma and sun spots, and refining coarse facial texture.
            </p>
            <p>
              Whether you are preparing for a special event or managing long-standing pigmentary concerns, our barrier-first philosophy ensures noticeable rejuvenation with zero unnecessary downtime.
            </p>
          </div>
        }
        approach={
          <div className="space-y-4">
            <p>
              Every peel begins with a thorough dermatological skin evaluation to assess your skin barrier strength, hydration levels, and depth of pigmentation.
            </p>
            <p>
              We select from a wide spectrum of medical-grade peeling agents—including Salicylic Acid (for acne and clogged pores), Glycolic &amp; Lactic Acids (for cellular glow and texture), Mandelic Acid (for sensitive skin and hyperpigmentation), and advanced Retinol / Tranexamic Acid formulations (for stubborn melasma).
            </p>
            <p>
              Post-peel care is meticulously planned with dedicated barrier-repair regimens and mineral UV defense to lock in your glow and safeguard cellular healing.
            </p>
          </div>
        }
        symptoms={[
          "Stubborn dark spots, melasma patches, or sun spots that resist brightening creams?",
          "Active breakouts, clogged pores, and rough uneven surface texture?",
          "Dull, fatigued complexion lacking radiance and skin clarity?",
          "Fine surface lines and early signs of environmental photoaging?"
        ]}
        treatments={[
          "Salicylic Acid Clarifying Peels for Acne",
          "Mandelic & Arbutin Peels for Sensitive Pigmentation",
          "Glycolic & Lactic Radiance Peels for Texture",
          "Multi-Acid Depigmenting Protocols for Melasma",
          "Customized Barrier Repair Recovery Care"
        ]}
        faqs={[
          {
            question: "Are chemical peels safe for Indian and melanin-rich skin?",
            answer: "Yes, absolutely. When customized and calibrated by an experienced dermatologist using appropriate acid concentrations and pH buffering, chemical peels are exceptionally safe and effective for Indian skin without risk of burns or rebound dark marks."
          },
          {
            question: "Will my skin visibly peel in large sheets after the treatment?",
            answer: "Most modern medical-grade superficial and medium peels produce only microscopic shedding or very mild flaking for 2 to 3 days, easily managed with a gentle moisturizer. You can comfortably return to regular daily activities immediately."
          },
          {
            question: "How many chemical peel sessions are recommended for optimal results?",
            answer: "While many patients notice an immediate glow after a single session, a series of 3 to 6 sessions spaced 3 to 4 weeks apart is typically recommended to systematically clear deep pigment, acne scarring, and textural roughness."
          },
          {
            question: "What should I avoid before and after a chemical peel?",
            answer: "Avoid active retinoids, harsh exfoliants, and direct sun exposure for 48 hours before and 5 to 7 days after the peel. Diligent daily application of broad-spectrum SPF 50+ sunscreen is essential."
          }
        ]}
        videoSection={{
          title: "Chemical Peels: Demystifying the Science",
          subtitle: "Watch Dr. Shrea Kapoor explain what really happens during a clinical chemical peel.",
          videos: [
            {
              url: "https://www.instagram.com/reel/DbnPkApMcNO/",
              title: "What Really Happens During a Chemical Peel?",
              caption: "Chemical peels are more than just 'peeling'—learn how they address acne scars, pigmentation, melasma, glow, and anti-ageing."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
