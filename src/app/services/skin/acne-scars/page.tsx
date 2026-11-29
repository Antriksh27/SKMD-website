import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Acne Scar Treatment Mumbai | Laser & Microneedling | SK|MD',
  description: 'Diminish acne scars and improve skin texture with advanced treatments at SK|MD Mumbai. We offer microneedling, subcision, and laser therapies for smoother skin.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/acne-scars',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Acne Scar Treatment Mumbai | Laser & Microneedling | SK|MD",
  "description": "Diminish acne scars and improve skin texture with advanced treatments at SK|MD Mumbai. We offer microneedling, subcision, and laser therapies for smoother skin.",
  "url": "https://www.skmdclinic.com/services/skin/acne-scars",
  "about": {
    "@type": "MedicalCondition",
    "name": "Acne Scars"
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
        "name": "Acne Scars",
        "item": "https://www.skmdclinic.com/services/skin/acne-scars"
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
        condition="Acne Scars"
        category="Skin"
        categorySlug="skin"
        heroTitle="Advanced Acne Scar Revision"
        heroSubtitle="Smooth uneven texture and visibly reduce acne marks with our science-backed scar reduction therapies."
        sectionTitle="What are Acne Scars?"
        description={
          <div className="space-y-4">
            
      <p>Acne breakouts eventually fade, but the structural damage they leave behind, known as acne scarring, can be a lasting reminder. Scarring occurs when severe inflammation destroys the skin's underlying collagen and tissue. The body attempts to repair this by forming new collagen, but if the healing process is disrupted, it results in either indented (atrophic) scars or raised (hypertrophic) scars.</p>
      <p>Indented scars are further classified into ice pick (deep and narrow), boxcar (broad with sharp edges), and rolling scars (creating a wavy texture). Because these scars involve deep structural changes in the dermis, topical creams and serums are entirely ineffective at smoothing them out. They require specialized, deep-reaching clinical treatments to physically break up scar tissue and stimulate fresh collagen remodeling.</p>
      <p>At SK|MD, we utilize a highly strategic combination of clinical modalities to repair damaged tissue from the inside out, revealing a smoother, more refined, and even complexion.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Because no two scars are the same, our approach begins with comprehensive "scar mapping" to determine the specific types and depths of scarring present on your face. A single treatment method is rarely enough; we rely on combination therapy to achieve optimal tissue remodeling and collagen induction.</p>
      <p>For rolling and boxcar scars, we often employ subcision to release the tethered fibrous bands pulling the skin downward. We combine this with advanced collagen-stimulating procedures like microneedling and targeted laser resurfacing to build new, healthy tissue from beneath.</p>
      <p>Throughout the scar revision process, we place a heavy emphasis on careful preparation and post-procedure care of the skin barrier to maximize healing, minimize downtime, and ensure the best possible aesthetic results.</p>
    
          </div>
        }
        symptoms={["Pitted or depressed scars on the cheeks, temples, or jawline?","Dark brown or red post-inflammatory hyperpigmentation (PIH/PIE) marks?","Uneven, rough skin texture left over from past breakouts?"]}
        treatments={[
          "Microneedling for acne scars (Dermapen 4)",
          "CO2 laser for acne scars",
          "1540 laser for rough texture",
          "PRP with microneedling for scars",
          "Subcision for deep scars"
        ]}
        faqs={[
          {
            question: "Can atrophic (pitted) acne scars be removed 100%?",
            answer: "While no treatment can restore skin to 100% perfection, modern dermatological combinations (subcision, microneedling, and laser resurfacing) can achieve a 60% to 85% visible improvement, making scars dramatically smoother."
          },
          {
            question: "What is subcision, and is it necessary for rolling acne scars?",
            answer: "Subcision is a minor clinical procedure where a specialized micro-needle releases the fibrous bands binding scar tissue to the underlying fat layer, allowing the depressed skin to elevate and fill with new collagen."
          },
          {
            question: "What is the difference between acne marks (PIH/PIE) and true acne scars?",
            answer: "Acne marks are flat red (erythema) or brown (pigmentation) discolorations that fade over time with medical topicals and peels. True acne scars are structural depressions or raised indentations caused by collagen destruction that require physical in-clinic revision."
          },
          {
            question: "How many sessions of microneedling are needed for acne scar revision?",
            answer: "Most patients require between 3 to 6 sessions spaced 4 to 6 weeks apart to allow sufficient time for dermal neocollagenesis (new collagen synthesis) to rebuild tissue."
          },
          {
            question: "Is there downtime after laser or microneedling scar treatments?",
            answer: "Expect mild redness, swelling, and a sunburn sensation for 24 to 48 hours post-microneedling. Strict sun avoidance and hydrating barrier creams ensure quick, uncomplicated recovery."
          }
        ]}
        videoSection={{
          title: "Acne Scars: Science & Clinical Revision",
          subtitle: "Watch Dr. Shrea Kapoor explain how acne marks and textural scars are evaluated and revised.",
          videos: [
            {
              url: "https://www.instagram.com/reel/DcgdlKfp4M3/",
              title: "Getting Under Your Skin: The Science of Acne Scar Revision",
              caption: "Understanding how acne marks differ from structural scars and how dermatological treatments restore smooth skin."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
