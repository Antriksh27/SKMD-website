import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Picking Disorder Treatment Mumbai | Excoriation | SK|MD',
  description: 'Compassionate treatment for Skin Picking (Excoriation) disorder at SK|MD. We combine dermatological healing with behavioral strategies.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/skin-picking',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Skin Picking Disorder Treatment Mumbai | Excoriation | SK|MD",
  "description": "Compassionate treatment for Skin Picking (Excoriation) disorder at SK|MD. We combine dermatological healing with behavioral strategies.",
  "url": "https://www.skmdclinic.com/services/mind-body/skin-picking",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Picking"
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
        "name": "Mind & Body",
        "item": "https://www.skmdclinic.com/services/mind-body"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Skin Picking",
        "item": "https://www.skmdclinic.com/services/mind-body/skin-picking"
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
        condition="Skin Picking"
        category="Mind & Body"
        categorySlug="mind-body"
        heroTitle="Compassionate Care for Skin Picking"
        heroSubtitle="Heal the physical damage and address the underlying behavioral triggers of excoriation disorder in a safe, non-judgmental space."
        description={
          <div className="space-y-4">
            
      <p>Skin picking disorder, clinically known as Excoriation Disorder or Dermatillomania, is a complex psychodermatological condition. It involves the repetitive, compulsive urge to pick, scratch, or squeeze at the skin—often targeting minor blemishes, scabs, or even healthy skin. This behavior inevitably leads to open lesions, severe tissue damage, recurring infections, and permanent, disfiguring scarring.</p>
      <p>It is crucial to understand that skin picking is not simply a "bad habit" or a lack of willpower. It is a deeply ingrained, body-focused repetitive behavior (BFRB) closely related to Obsessive-Compulsive Disorder (OCD). It is highly linked to underlying anxiety, chronic stress, perfectionism, or even boredom. Many patients describe feeling a rising tension that is only temporarily relieved by the act of picking, followed immediately by overwhelming guilt and shame.</p>
      <p>At SK|MD, we recognize the immense psychological burden this condition carries. We provide a specialized, highly empathetic psychodermatology approach. We do not judge or shame. Instead, we offer a safe haven to heal the physical wounds while equipping you with the behavioral tools necessary to manage the underlying urges.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our dual-pronged approach simultaneously addresses the skin and the mind. Medically, we focus on aggressively healing the physical damage. We utilize soothing, medical-grade barrier repair treatments to heal open lesions safely, reduce acute inflammation, and minimize the risk of infection. We also provide advanced dermatological treatments to fade the dark marks and textural scars left behind by past picking.</p>
      <p>Psychologically, we integrate powerful habit-reversal techniques and cognitive-behavioral strategies. We work collaboratively to identify your specific emotional triggers and the subconscious environments where picking usually occurs (e.g., staring into the bathroom mirror at night).</p>
      <p>By providing stress-management tools, nervous system regulation techniques, and compassionate support, we help you break the compulsive cycle, replace the destructive habit with neutral coping mechanisms, and guide you toward both physical and emotional recovery.</p>
    
          </div>
        }
        symptoms={["Recurrent, compulsive picking at the skin resulting in visible sores, scabs, or permanent scars?","Feeling a strong urge or rising tension before picking, followed by a brief sense of relief, then intense guilt?","Significant emotional distress, shame, or avoidance of social situations and intimacy due to the skin damage?"]}
        treatments={["Medical treatments for rapid lesion healing and infection prevention","Advanced aesthetic therapies for scar and pigment reduction","Integration of evidence-based habit-reversal techniques","Psychodermatological support and stress-management tools"]}
        faqs={[{"question":"Why can't I just stop picking when I tell myself to?","answer":"Skin picking is a compulsive neurological behavior, often serving as a subconscious coping mechanism for anxiety or stress. It operates outside of simple 'willpower.' Overcoming it requires structured behavioral strategies and identifying the underlying emotional triggers."},{"question":"Will the scars from years of picking ever go away?","answer":"While deep textural scars may not disappear entirely, we have highly effective clinical treatments (like microneedling and specific peels) that can drastically fade the dark marks and smooth the uneven texture, making the scars significantly less visible."}]}
      />
      <Footer />
    </>
  );
}
