import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Vitiligo Treatment in Mumbai | Pigmentation Restoration | SK|MD',
  description: 'Evidence-based vitiligo treatment in Mumbai. SK|MD provides advanced medical therapies to stabilize pigment loss and promote repigmentation.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-skin/vitiligo',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Vitiligo Treatment in Mumbai | Pigmentation Restoration | SK|MD",
  "description": "Evidence-based vitiligo treatment in Mumbai. SK|MD provides advanced medical therapies to stabilize pigment loss and promote repigmentation.",
  "url": "https://www.skmdclinic.com/services/mind-skin/vitiligo",
  "about": {
    "@type": "MedicalCondition",
    "name": "Vitiligo"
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
        "name": "Mind-Skin",
        "item": "https://www.skmdclinic.com/services/mind-skin"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Vitiligo",
        "item": "https://www.skmdclinic.com/services/mind-skin/vitiligo"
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
        condition="Vitiligo"
        category="Mind-Skin"
        categorySlug="mind-skin"
        heroTitle="Specialized Care for Vitiligo"
        heroSubtitle="Compassionate, medical-grade treatments aimed at stabilizing pigment loss and encouraging repigmentation."
        description={
          <div className="space-y-4">
            
      <p>Vitiligo is a complex autoimmune condition in which the body’s own immune system mistakenly attacks and destroys melanocytes, the specialized cells responsible for producing melanin (the pigment that gives skin its color). This destruction results in the appearance of distinct, milky-white patches on the skin, which can spread progressively over time and may also affect the hair, causing premature whitening.</p>
      <p>While vitiligo is not physically painful or medically dangerous, its psychological and social impact can be incredibly profound. The visible loss of pigment often leads to severe emotional distress, anxiety, and a loss of self-confidence. Furthermore, the condition is highly reactive to the nervous system; significant emotional stress, physical trauma to the skin, or severe illness can act as a trigger, rapidly accelerating the spread of the white patches.</p>
      <p>At SK|MD, we recognize the immense emotional weight of living with vitiligo. Our psychodermatology approach is deeply comprehensive and two-fold: we utilize aggressive, advanced medical therapies to halt the progression of the disease and stimulate repigmentation, while simultaneously providing the crucial emotional support and stress-management tools needed to navigate the condition confidently.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our medical strategy focuses first on stabilization. If the vitiligo is actively spreading, we utilize targeted topical immunomodulators, prescription corticosteroid therapies, and occasionally oral medications to quickly suppress the autoimmune attack and halt further pigment loss.</p>
      <p>Once the condition is stabilized, our focus shifts to repigmentation. We may recommend specific, targeted light therapies (like Excimer laser or NBUVB) in combination with advanced topicals. These therapies work by stimulating dormant melanocytes deep within the hair follicles to migrate to the surface and slowly repigment the white patches.</p>
      <p>Integral to our treatment plan is psychodermatological support. We work closely with you to manage the emotional aspects of the condition, reduce stress-induced triggers that cause spreading, and build resilience. We provide a deeply empathetic, non-judgmental environment where your mental well-being is prioritized just as highly as your skin health.</p>
    
          </div>
        }
        symptoms={["The sudden or gradual appearance of sharply defined, milky-white patches on the skin, often symmetrical?","Premature whitening or graying of the hair on your scalp, eyelashes, eyebrows, or beard?","Noticeable worsening or rapid spreading of pigment loss during times of significant emotional or physical stress?"]}
        treatments={["Targeted topical immunomodulators and corticosteroids","Coordination for specific targeted light therapies (NBUVB)","Systemic stabilization protocols for active spreading","Dedicated psychodermatological emotional support"]}
        faqs={[
          {
            question: "What is vitiligo and why do white patches appear on the skin?",
            answer: "Vitiligo is an autoimmune condition where the body's immune system mistakenly attacks its own melanocytes (pigment-producing cells), resulting in smooth, non-pigmented white macules and patches."
          },
          {
            question: "Can stress cause vitiligo to spread rapidly?",
            answer: "Yes. Significant psychological stress generates oxidative stress and inflammatory cascades that can destabilize melanocytes, triggering sudden spread or new patches in predisposed individuals."
          },
          {
            question: "What are the latest dermatological treatments to restore pigment in vitiligo?",
            answer: "Treatments include topical calcineurin inhibitors, targeted phototherapy (narrowband UVB), systemic corticosteroids for active spreading, and novel topical JAK inhibitors that suppress autoimmune attack to encourage repigmentation."
          },
          {
            question: "Can white vitiligo patches regain their natural skin color?",
            answer: "Yes. Repigmentation often begins as small freckle-like dots originating from hair follicle pigment reservoirs before gradually coalescing to cover the white patch. Early intervention yields the highest repigmentation rates."
          },
          {
            question: "How does psychodermatological support help vitiligo patients?",
            answer: "Because vitiligo is visible, it frequently causes profound psychological distress, social anxiety, and reduced self-esteem. Psychodermatology provides emotional coping mechanisms and reduces stress-induced autoimmune flare-ups."
          }
        ]}
        videoSection={{
          title: "Vitiligo: Awareness & Medical Truths",
          subtitle: "Explore educational insights by Dr. Shrea Kapoor on understanding white patches and repigmentation.",
          videos: [
            {
              url: "https://www.instagram.com/p/Cq5uiLTPaNj/",
              title: "What Are the White Patches? Understanding Vitiligo",
              caption: "How vitiligo happens, debunking myths about contagion, and the evidence-based science of restoring pigment."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
