import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Premature Hair Greying Treatment Mumbai | SK|MD Clinic',
  description: 'Evidence-based clinical management for premature grey hair in Mumbai. Honest medical diagnostics for nutritional, genetic, and stress causes with Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/hair-greying',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Premature Hair Greying Treatment Mumbai | SK|MD Clinic",
  "description": "Evidence-based clinical management for premature grey hair in Mumbai. Honest medical diagnostics for nutritional, genetic, and stress causes with Dr. Shrea Kapoor.",
  "url": "https://www.skmdclinic.com/services/hair/hair-greying",
  "about": {
    "@type": "MedicalCondition",
    "name": "Premature Hair Greying (Canities)"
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
        "name": "Hair Greying",
        "item": "https://www.skmdclinic.com/services/hair/hair-greying"
      }
    ]
  }
};

export default function HairGreyingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Hair Greying"
        category="Hair"
        categorySlug="hair"
        heroTitle="Premature Hair Greying Management"
        heroSubtitle="Honest, science-backed dermatological care to slow down follicular greying and support scalp pigment biology."
        description={
          <div className="space-y-4">
            <p>
              Premature hair greying (canities) occurs when melanocytes within the hair bulb diminish their production of melanin or exhaust their follicular stem cell reservoir. While greying is a natural chronological aging marker, developing noticeable white strands in your teens, 20s, or early 30s can be deeply distressing.
            </p>
            <p>
              In clinical dermatology, hair greying is recognized as a complex interplay of genetic predisposition, high oxidative stress, severe vitamin deficiencies (notably Vitamin B12, copper, zinc, and ferritin), thyroid dysregulation, and lifestyle factors like chronic emotional stress or smoking.
            </p>
            <p>
              At SK|MD Clinic, Dr. Shrea Kapoor provides an honest, myth-free evaluation. While commercial brands often sell unverified &quot;overnight reversal miracles,&quot; genuine dermatological management focuses on identifying and correcting systemic deficiencies, shielding follicles from oxidative damage, and slowing down the greying cascade.
            </p>
          </div>
        }
        approach={
          <div className="space-y-4">
            <p>
              Our protocol begins with comprehensive lab work to evaluate serum Vitamin B12, Ferritin, Thyroid stimulating hormone (TSH), and trace minerals essential for the melanogenesis pathway.
            </p>
            <p>
              We prescribe targeted antioxidant therapies and specialized peptide serums designed to protect follicular melanocytes against free-radical damage and hydrogen peroxide accumulation in the hair follicle.
            </p>
            <p>
              We complement medical therapies with personalized lifestyle counseling, focusing on stress mitigation, nutritional repletion, and barrier-safe scalp care.
            </p>
          </div>
        }
        symptoms={[
          "Sudden emergence of white or silver strands in your teens, 20s, or early 30s?",
          "Noticeable clustering of grey hairs around the temples, hairline, or crown?",
          "Dry, wiry, or brittle hair texture accompanying newly emerged white strands?",
          "Family history of early premature greying combined with high daily stress levels?"
        ]}
        treatments={[
          "Comprehensive Micronutrient & Thyroid Testing",
          "Prescription Antioxidant & Melanin-Supporting Therapies",
          "Targeted Follicular Peptide Serums",
          "Regenerative Scalp Micro-Infusions",
          "Customized Nutritional & Anti-Stress Support"
        ]}
        faqs={[
          {
            question: "Can grey hair truly be reversed back to its original black color?",
            answer: "Once a hair follicle completely exhausts its melanocyte stem cells, reversing the white hair is virtually impossible with currently available science. However, if greying is triggered by acute nutritional deficiencies (like Vitamin B12 or thyroid dysfunction), correcting these imbalances can halt progression and occasionally repigment early transitioning strands."
          },
          {
            question: "Does plucking one grey hair cause three more to grow back?",
            answer: "No, that is a myth. Each follicle can only produce a single hair strand. However, plucking can traumatize the hair follicle, potentially leading to folliculitis, scarring, or permanent thinning."
          },
          {
            question: "What are the most common nutritional deficiencies linked to premature greying?",
            answer: "Deficiencies in Vitamin B12, serum Ferritin (iron), Vitamin D3, Copper, and Zinc are the most frequent metabolic triggers identified in patients presenting with premature canities."
          },
          {
            question: "How does psychological stress accelerate grey hair?",
            answer: "Severe stress triggers the sympathetic nervous system's fight-or-flight response, flooding hair follicles with noradrenaline. This causes melanocyte stem cells to rapidly deplete, accelerating permanent pigment loss."
          }
        ]}
        videoSection={{
          title: "Premature Greying: Myths vs Dermatological Science",
          subtitle: "Watch Dr. Shrea Kapoor explain why hair turns grey and debunk 'sure shot reversal' claims.",
          videos: [
            {
              url: "https://www.instagram.com/reel/C0joiHTJYw1/",
              title: "Can You Really Reverse Grey Hair? The Honest Truth",
              caption: "Grey hair is truly a grey area in dermatology. Once triggers start the process, beware of 'miracle reversal' claims that science doesn't support."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
