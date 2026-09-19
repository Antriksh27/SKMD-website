import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Strawberry Skin & Keratosis Pilaris Treatment Mumbai | SK|MD Clinic',
  description: 'Smooth bumpy strawberry skin and keratosis pilaris (KP) with expert dermatological care at SK|MD Mumbai. Evidence-based chemical exfoliation and laser smoothing by Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/keratosis-pilaris',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Strawberry Skin & Keratosis Pilaris Treatment Mumbai | SK|MD Clinic",
  "description": "Smooth bumpy strawberry skin and keratosis pilaris (KP) with expert dermatological care at SK|MD Mumbai. Evidence-based chemical exfoliation and laser smoothing by Dr. Shrea Kapoor.",
  "url": "https://www.skmdclinic.com/services/skin/keratosis-pilaris",
  "about": {
    "@type": "MedicalCondition",
    "name": "Keratosis Pilaris (Strawberry Skin)"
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
        "name": "Keratosis Pilaris",
        "item": "https://www.skmdclinic.com/services/skin/keratosis-pilaris"
      }
    ]
  }
};

export default function KeratosisPilarisPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Keratosis Pilaris"
        category="Skin"
        categorySlug="skin"
        heroTitle="Keratosis Pilaris & 'Strawberry Skin' Care"
        heroSubtitle="Evidence-based dermatological solutions to smooth bumpy arms and legs without abrasive physical scrubbing."
        description={
          <div className="space-y-4">
            <p>
              Keratosis Pilaris (KP)—often colloquially called &apos;strawberry skin&apos; or &apos;chicken skin&apos;—is a very common, benign genetic condition where excess keratin builds up around the openings of hair follicles. This manifests as tiny, hard, sandpapery bumps across the outer upper arms, thighs, cheeks, and buttocks.
            </p>
            <p>
              Because the bumps resemble dry goosebumps or clogged pores, many individuals mistakenly attempt to scrub them away using abrasive physical body scrubs, dry brushes, or rough loofahs. This aggressive friction traumatizes the skin barrier, introduces microscopic tears, and results in pronounced post-inflammatory hyperpigmentation (dark brown or red dots around every pore).
            </p>
            <p>
              At SK|MD Clinic in Mumbai, Dr. Shrea Kapoor takes a gentle, barrier-restoring approach. By combining targeted chemical exfoliants with in-clinic peeling and laser hair reduction, we soften follicular plugs, normalize skin shedding, and restore soft, touchably smooth skin.
            </p>
          </div>
        }
        approach={
          <div className="space-y-4">
            <p>
              We evaluate your skin type, extent of follicular plugging, and presence of post-inflammatory erythema or dark spotting.
            </p>
            <p>
              We prescribe non-abrasive chemical keratolytic agents—specifically buffered Alpha Hydroxy Acids (Glycolic &amp; Lactic acid), Beta Hydroxy Acid (Salicylic acid), and concentrated medical Urea (10%–20%) to safely melt keratin plugs and draw deep moisture into the stratum corneum.
            </p>
            <p>
              For persistent cases, in-clinic medical peels and Laser Hair Reduction permanently destroy problematic hair follicles, eliminating the root cause of recurrent keratotic plugs.
            </p>
          </div>
        }
        symptoms={[
          "Rough, sandpapery, goosebump-like texture on outer upper arms, thighs, or buttocks?",
          "Tiny reddish or dark brown dots centered around individual hair follicles?",
          "Bumps that worsen and feel rougher during winter or dry, air-conditioned conditions?",
          "Hyperpigmentation left behind after picking or scrubbing at bumpy skin?"
        ]}
        treatments={[
          "Prescription Keratolytic AHA / BHA Lotions",
          "Concentrated Medical Urea Hydration Therapy",
          "In-Clinic Clarifying Body Peels",
          "Laser Hair Reduction for Permanent Follicle Clearance",
          "Barrier Repair & Non-Soap Syndet Cleansing Protocols"
        ]}
        faqs={[
          {
            question: "Can Keratosis Pilaris be cured permanently?",
            answer: "Because KP is genetically driven, it cannot be permanently 'cured,' but it can be brought into complete smooth remission. With consistent dermatological maintenance and treatments like laser hair reduction, the bumps remain smooth and barely noticeable."
          },
          {
            question: "Why does scrubbing strawberry skin make it worse?",
            answer: "Physical scrubbing creates mechanical micro-trauma, causing inflammation around the follicle. The skin responds by producing even more protective keratin, making bumps coarser and leaving stubborn dark pigmentation marks."
          },
          {
            question: "How does Laser Hair Reduction help treat strawberry legs?",
            answer: "By permanently thinning or eliminating the hair follicle where keratin gets trapped, laser hair reduction dramatically minimizes keratotic plugging and eliminates ingrown hairs simultaneously."
          },
          {
            question: "How long does it take for bumpy skin to become smooth?",
            answer: "Most patients notice a significant improvement in texture within 2 to 4 weeks of consistent medical keratolytic application, with deeper dark spots fading over 6 to 12 weeks."
          }
        ]}
        videoSection={{
          title: "Strawberry Skin: Dermatologist Product Guide",
          subtitle: "Watch Dr. Shrea Kapoor share non-sponsored product recommendations and clinical advice for Keratosis Pilaris.",
          videos: [
            {
              url: "https://www.instagram.com/reel/CtZVMqgofqU/",
              title: "Strawberry Skin & KP: Recommended Lotions & Treatments",
              caption: "Non-sponsored product recommendations (AHA, urea, moisturizers) and in-clinic treatments like laser hair reduction that offer long remission periods."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
