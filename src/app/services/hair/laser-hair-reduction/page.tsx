import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Laser Hair Reduction in Mumbai | Painless & Permanent | SK|MD',
  description: 'Experience painless, US-FDA approved laser hair reduction in Mumbai at SK|MD. Safe, effective permanent hair reduction tailored for Indian skin tones by Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/laser-hair-reduction',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Laser Hair Reduction in Mumbai | Painless & Permanent | SK|MD",
  "description": "Experience painless, US-FDA approved laser hair reduction in Mumbai at SK|MD. Safe, effective permanent hair reduction tailored for Indian skin tones by Dr. Shrea Kapoor.",
  "url": "https://www.skmdclinic.com/services/hair/laser-hair-reduction",
  "about": {
    "@type": "MedicalProcedure",
    "name": "Laser Hair Reduction"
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
        "name": "Laser Hair Reduction",
        "item": "https://www.skmdclinic.com/services/hair/laser-hair-reduction"
      }
    ]
  }
};

export default function LaserHairReductionPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Laser Hair Reduction"
        category="Hair"
        categorySlug="hair"
        heroTitle="Painless, Precision Laser Hair Reduction"
        heroSubtitle="Long-lasting smooth, hair-free skin with advanced, US-FDA approved laser technology safely calibrated for Indian skin tones."
        description={
          <div className="space-y-4">
            <p>
              Traditional hair removal methods—including waxing, threading, and shaving—are not only repetitive and painful, but frequently cause painful ingrown hairs, post-inflammatory hyperpigmentation, razor bumps, and chronic folliculitis. Laser Hair Reduction provides a scientifically proven, permanent solution to unwanted facial and body hair.
            </p>
            <p>
              The procedure operates on the medical principle of selective photothermolysis: concentrated pulses of laser light are precisely absorbed by the melanin in the hair follicle. This light energy converts into thermal energy, safely destroying the follicle's germinative stem cells and root bulb without compromising or heating surrounding epidermal tissue.
            </p>
            <p>
              Because Indian skin possesses higher epidermal melanin, choosing the correct wavelength and cooling mechanism is critical to prevent burns or discoloration. At SK|MD, Dr. Shrea Kapoor utilizes state-of-the-art, US-FDA approved laser technologies featuring advanced dynamic contact-cooling to deliver maximum efficacy with unparalleled patient comfort and safety.
            </p>
          </div>
        }
        approach={
          <div className="space-y-4">
            <p>
              Every laser journey begins with a clinical evaluation of your skin phototype, hair coarseness, density, and any underlying hormonal factors (such as PCOS or thyroid dysfunction) that influence hair growth patterns.
            </p>
            <p>
              We utilize medical-grade laser systems with integrated sub-zero chill tips that protect the surface skin and ensure sessions are virtually painless, often described as a gentle warm sensation rather than the snap of traditional lasers.
            </p>
            <p>
              Since laser light targets hairs in the active (anagen) growth phase, sessions are strategically spaced 4 to 6 weeks apart, systematically reducing hair density by 85% to 95% over a customized course of treatments, leaving skin silky-smooth and free from ingrowns.
            </p>
          </div>
        }
        symptoms={[
          "Frustrated by repetitive shaving, painful monthly waxing, or frequent salon visits?",
          "Chronic ingrown hairs, strawberry legs, or painful razor bumps on underarms and bikini areas?",
          "Unwanted facial hair along the chin, jawline, upper lip, or sideburns triggered by hormonal imbalances?",
          "Dark shadows, skin thickening, or friction-induced hyperpigmentation from persistent hair removal?"
        ]}
        treatments={[
          "Full Body Laser Hair Reduction",
          "Facial & Precision Area Hair Reduction",
          "PCOS-Related Hormonal Hair Management",
          "Underarm & Bikini Line Smoothing",
          "Back, Chest & Beard Shaping for Men"
        ]}
        faqs={[
          {
            question: "Is laser hair reduction permanent, or does hair eventually grow back?",
            answer: "Medical laser hair reduction provides long-term, permanent reduction of hair density and thickness. While a few fine, vellus hairs may re-sprout over years due to hormonal changes, they are easily managed with occasional touch-up sessions."
          },
          {
            question: "Is laser hair removal safe for dark and tanned Indian skin?",
            answer: "Yes. At SK|MD, we utilize gold-standard diode and Nd:YAG laser wavelengths specifically calibrated for Indian skin (Fitzpatrick III–V). These bypass surface melanin to target the deep hair bulb safely without risk of burns or hyperpigmentation."
          },
          {
            question: "How many sessions of laser hair reduction are typically required?",
            answer: "Most individuals achieve 80% to 90% hair reduction over 6 to 8 sessions spaced 4 to 6 weeks apart, ensuring follicles are treated during their active anagen growth phase."
          },
          {
            question: "Does laser hair reduction hurt?",
            answer: "Modern medical-grade lasers feature advanced integrated contact cooling chillers that soothe the epidermis on contact. Most patients describe the sensation as a light snap or mild tingling rather than pain."
          },
          {
            question: "Can laser hair reduction treat ingrown hairs and razor bumps?",
            answer: "Yes. Laser hair reduction is the most effective clinical treatment for ingrown hairs and folliculitis, permanently destroying the problematic follicle and eliminating bumps and post-shaving discoloration."
          }
        ]}
        videoSection={{
          title: "Laser Hair Reduction: Medical FAQs & Truths",
          subtitle: "Watch Dr. Shrea Kapoor bust myths, explain safe laser settings, and guide teenage & adult patients.",
          videos: [
            {
              url: "https://www.instagram.com/reel/CxDoHTUo66P/",
              title: "When Can You Start Laser Hair Reduction?",
              caption: "Laser hair reduction can be started 2-3 years after periods stabilize. It targets only follicles without affecting surrounding skin."
            },
            {
              url: "https://www.instagram.com/p/Cs71SSIy1Mt/",
              title: "Laser Hair Reduction Myths vs Science",
              caption: "Busting common misconceptions about laser hair removal and why science offers the most efficient, skin-safe solution."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
