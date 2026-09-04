import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Urticaria & Hives Treatment Mumbai | Allergy Relief | SK|MD',
  description: 'Expert diagnosis and treatment for Urticaria (Hives) at SK|MD Mumbai. Find relief from chronic itching, welts, and stress-induced allergic responses.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-skin/urticaria',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Urticaria & Hives Treatment Mumbai | Allergy Relief | SK|MD",
  "description": "Expert diagnosis and treatment for Urticaria (Hives) at SK|MD Mumbai. Find relief from chronic itching, welts, and stress-induced allergic responses.",
  "url": "https://www.skmdclinic.com/services/mind-skin/urticaria",
  "about": {
    "@type": "MedicalCondition",
    "name": "Urticaria"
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
        "name": "Urticaria",
        "item": "https://www.skmdclinic.com/services/mind-skin/urticaria"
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
        condition="Urticaria"
        category="Mind-Skin"
        categorySlug="mind-skin"
        heroTitle="Find Relief from Urticaria and Hives"
        heroSubtitle="Effective medical management for unpredictable welts and chronic itching driven by immune and nervous system responses."
        description={
          <div className="space-y-4">
            
      <p>Urticaria, commonly known as hives, presents as sudden, intensely itchy, raised red or skin-colored welts (wheals) on the surface of the skin. They occur when specialized immune cells in the skin (mast cells) release massive amounts of histamine and other inflammatory chemicals into the bloodstream, causing blood vessels to leak fluid into the surrounding tissue.</p>
      <p>While acute urticaria (lasting less than six weeks) is often a straightforward allergic reaction to a specific food, medication, or infection, Chronic Spontaneous Urticaria is far more complex and frustrating. It can last for months or years, with hives appearing daily with no obvious external cause. Crucially, chronic hives are incredibly sensitive to the nervous system; stress, anxiety, emotional exhaustion, and even physical factors like heat or pressure can trigger massive histamine dumps.</p>
      <p>Living with chronic hives is unpredictable and exhausting, severely impacting sleep and daily function. At SK|MD, we work meticulously to investigate potential hidden triggers, powerfully suppress the histamine response, and provide the long-term medical and psychological stability needed to calm the skin and prevent recurrent outbreaks.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our approach to urticaria requires careful investigative dermatology. We begin with detailed history-taking and appropriate diagnostics to rule out underlying autoimmune issues, hidden chronic infections, or specific environmental and dietary allergens.</p>
      <p>Medically, we prescribe advanced, non-drowsy antihistamine protocols. For chronic cases, standard over-the-counter doses are often insufficient; we carefully titrate prescription medications to safely suppress the mast cell response and keep the hives at bay without causing daily fatigue.</p>
      <p>Because the nervous system plays such a massive role in chronic urticaria, we heavily incorporate psychodermatology. We provide strategies for nervous system regulation, helping you manage stress-induced histamine release. Our ultimate goal is to stabilize your immune system, providing complete symptom relief while we work to resolve the underlying triggers.</p>
    
          </div>
        }
        symptoms={["Raised, intensely itchy, red or skin-colored welts that appear suddenly, change shape, and migrate across the body?","Deep swelling (angioedema) that often accompanies the hives, particularly around the eyes, lips, or throat?","Unpredictable flare-ups that seem closely tied to high stress, extreme heat, or emotional exhaustion?"]}
        treatments={["Comprehensive trigger investigation and diagnostics","Advanced, non-drowsy prescription antihistamine protocols","Nervous system regulation to calm stress-induced flares","Long-term medical stabilization plans"]}
        faqs={[
          {
            question: "What causes chronic spontaneous urticaria (hives) that last for weeks?",
            answer: "Chronic spontaneous urticaria is often autoimmune, where auto-antibodies activate mast cells to degranulate and flood the skin with histamine, producing itchy wheals without an obvious external allergic trigger."
          },
          {
            question: "Can emotional stress cause sudden hives and skin burning?",
            answer: "Yes. Acute emotional stress or anxiety triggers neuropeptides like Substance P and corticotropin-releasing hormone (CRH), which directly stimulate mast cells to release histamine and produce sudden, widespread wheals."
          },
          {
            question: "What is the difference between an acute allergic reaction and chronic urticaria?",
            answer: "Acute urticaria typically stems from an identifiable external allergen (food, insect sting, medication) and resolves within days. Chronic urticaria produces recurring welts lasting more than 6 weeks and is rarely caused by food allergies."
          },
          {
            question: "How do dermatologists treat stubborn chronic hives?",
            answer: "We use a stepped medical protocol beginning with high-dose non-sedating H1-antihistamines, progressing to biologic therapies (like omalizumab) or immunomodulators when first-line therapies prove insufficient."
          },
          {
            question: "Are allergy skin prick tests helpful for chronic hives?",
            answer: "For hives lasting longer than 6 weeks, extensive food allergy testing is rarely useful and often leads to unnecessary dietary restrictions. Chronic urticaria is driven internally by the immune and nervous systems rather than food allergies."
          }
        ]}
      />
      <Footer />
    </>
  );
}
