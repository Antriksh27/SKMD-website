import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Dandruff Treatment Mumbai | Flaky Scalp Care | SK|MD',
  description: 'Get lasting relief from severe dandruff and seborrheic dermatitis. Medical scalp treatments at SK|MD Mumbai to soothe itching and clear flakes.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/dandruff',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Dandruff Treatment Mumbai | Flaky Scalp Care | SK|MD",
  "description": "Get lasting relief from severe dandruff and seborrheic dermatitis. Medical scalp treatments at SK|MD Mumbai to soothe itching and clear flakes.",
  "url": "https://www.skmdclinic.com/services/hair/dandruff",
  "about": {
    "@type": "MedicalCondition",
    "name": "Dandruff"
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
        "name": "Dandruff",
        "item": "https://www.skmdclinic.com/services/hair/dandruff"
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
        condition="Dandruff"
        category="Hair"
        categorySlug="hair"
        heroTitle="Effective Medical Management for Dandruff"
        heroSubtitle="Soothe an inflamed, itchy, and flaky scalp with targeted treatments for seborrheic dermatitis and chronic dandruff."
        description={
          <div className="space-y-4">
            
      <p>Persistent dandruff is rarely just a cosmetic annoyance caused by "dry skin"; it is a complex, inflammatory condition of the scalp. The most common cause of chronic, severe dandruff is Seborrheic Dermatitis. This condition occurs when a naturally occurring yeast on the scalp, called <em>Malassezia</em>, overgrows and feeds on the excess sebum (oil) produced by your hair follicles.</p>
      <p>This triggers a rapid inflammatory response, causing the skin cells on your scalp to shed aggressively in the form of white or yellowish, greasy flakes. It is frequently accompanied by intense, frustrating itching, scalp redness, and a feeling of tightness. Flare-ups are notoriously triggered by stress, hormonal changes, seasonal weather shifts, and poor scalp hygiene.</p>
      <p>Over-the-counter anti-dandruff shampoos may offer temporary, superficial relief, but they rarely address the deep root cause or the accompanying inflammation. At SK|MD, we diagnose the precise type of flaking, differentiating it from conditions like scalp psoriasis or contact dermatitis, and prescribe targeted medical therapies to restore a healthy, balanced scalp microbiome.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our approach starts with a precise clinical diagnosis using trichoscopy to rule out other inflammatory scalp conditions. Once Seborrheic Dermatitis or fungal dandruff is confirmed, we initiate a comprehensive medical management protocol.</p>
      <p>We prescribe targeted anti-fungal scalp treatments to bring the <em>Malassezia</em> yeast population back to a normal, healthy level. Crucially, we pair this with soothing, anti-inflammatory solutions to rapidly calm the intense itching, redness, and irritation that damages the scalp barrier.</p>
      <p>To ensure long-term relief, we provide detailed guidance on proper scalp hygiene, the correct frequency of washing, and gentle chemical exfoliation techniques. By actively balancing the scalp microbiome, we help prevent future flare-ups and maintain a clean, comfortable, and flake-free scalp.</p>
    
          </div>
        }
        symptoms={["Persistent white or yellowish, greasy flakes visible on the scalp, hair roots, or shoulders?","Intense, uncontrollable itching, redness, or a feeling of a \"tight\", inflamed scalp?","Chronic flare-ups that significantly worsen during stressful periods or winter months?"]}
        treatments={[
          "Trichoscopy (Scalp Microscopy)",
          "Anti-Dandruff Treatment",
          "Seborrhoeic Dermatitis Treatment",
          "Scalp Psoriasis Treatment",
          "Scalp Exfoliation Peel",
          "Medicated Shampoos and Lotions"
        ]}
        faqs={[
          {
            question: "What is the real difference between dry scalp and chronic dandruff?",
            answer: "Dry scalp is caused by lack of moisture, producing tiny white flakes that dust off easily. Dandruff (Seborrheic Dermatitis) is an inflammatory response to excess scalp oil and an overgrowth of Malassezia yeast, producing greasy, yellowish flakes accompanied by redness and intense itching."
          },
          {
            question: "Can chronic, untreated dandruff cause severe hair fall?",
            answer: "Yes. Severe dandruff causes follicular inflammation and persistent scratching, which mechanically damages hair roots and triggers temporary telogen effluvium. Clearing scalp inflammation quickly restores a healthy hair growth environment."
          },
          {
            question: "Why do drugstore anti-dandruff shampoos stop working after a few weeks?",
            answer: "Drugstore shampoos often rely on low-potency active ingredients that yeast can develop tolerance to, or they strip the scalp barrier, leading to reactive sebum rebound. Dermatologists prescribe rotating antifungal and keratolytic formulations to prevent resistance."
          },
          {
            question: "Does applying hair oil cure chronic dandruff?",
            answer: "No. Malassezia yeast feeds on saturated fatty acids in oils like coconut or mustard oil. Oiling an inflamed, flaky scalp worsens yeast proliferation and intensifies scalp itching and inflammation."
          },
          {
            question: "How do dermatologists treat stubborn scalp flaking and redness?",
            answer: "We prescribe targeted medical solutions combining prescription ketoconazole, ciclopirox olamine, mild topical anti-inflammatory lotions, and in-clinic exfoliating scalp peels to reset the scalp microbiome."
          }
        ]}
        videoSection={{
          title: "Dandruff & Scalp Health Guide",
          subtitle: "Watch Dr. Shrea Kapoor explain the truth about scalp flakes and active anti-dandruff ingredients.",
          videos: [
            {
              url: "https://www.instagram.com/reel/CqYFqs7Orfg/",
              title: "Not All Flakes Are Dandruff!",
              caption: "If flaking persists despite anti-dandruff shampoo, consult a dermatologist; conditions like psoriasis or eczema present similarly."
            },
            {
              url: "https://www.instagram.com/reel/CqsvYUtJbjA/",
              title: "What to Look for on Your Shampoo Label",
              caption: "Ketoconazole, coal tar, or salicylic acid? Learn which active ingredients actually eradicate chronic flaking."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
