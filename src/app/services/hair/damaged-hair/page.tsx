import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Damaged Hair Treatment in Mumbai | Hair Repair | SK|MD',
  description: 'Restore dry, brittle, and chemically damaged hair. Expert dermatological care and restructuring treatments at SK|MD in Mumbai for stronger, healthier hair.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/damaged-hair',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Damaged Hair Treatment in Mumbai | Hair Repair | SK|MD",
  "description": "Restore dry, brittle, and chemically damaged hair. Expert dermatological care and restructuring treatments at SK|MD in Mumbai for stronger, healthier hair.",
  "url": "https://www.skmdclinic.com/services/hair/damaged-hair",
  "about": {
    "@type": "MedicalCondition",
    "name": "Damaged Hair"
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
        "name": "Damaged Hair",
        "item": "https://www.skmdclinic.com/services/hair/damaged-hair"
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
        condition="Damaged Hair"
        category="Hair"
        categorySlug="hair"
        heroTitle="Restore and Restructure Damaged Hair"
        heroSubtitle="Medical-grade care to repair structural weakening, stop breakage, and improve overall hair quality."
        description={
          <div className="space-y-4">
            
      <p>Healthy hair is protected by a strong, overlapping outer layer called the cuticle. When this cuticle is intact, the hair is smooth, shiny, and retains moisture. However, frequent heat styling, harsh chemical processing (such as bleaching, perming, or keratin/rebonding treatments), and environmental stress can violently strip the hair of its natural protective lipids.</p>
      <p>This forces the cuticle to lift and break, exposing the fragile inner core (the cortex) of the hair shaft. The result is hair that is dry, coarse, highly porous, frizzy, and prone to severe breakage. You may notice your hair snapping off mid-shaft rather than shedding from the root.</p>
      <p>Over-the-counter conditioners and hair masks often rely on heavy silicones that merely coat the hair for a temporary cosmetic illusion of smoothness. At SK|MD, we go beyond cosmetic cover-ups. We focus on true structural repair, addressing the health of the hair shaft at a molecular level and optimizing the scalp environment to support the growth of strong, resilient new hair.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>We begin with a detailed trichoscopic analysis to evaluate the health of your scalp and determine the exact extent of cuticular damage to your hair shafts. Understanding the porosity and elasticity of your hair allows us to formulate the correct restorative protocol.</p>
      <p>We prescribe medical-grade restructuring complexes and advanced peptide treatments that penetrate the hair shaft to repair broken disulfide bonds and restore the moisture-protein balance. Unlike salon treatments that simply coat the hair, these clinical formulations rebuild the hair's structural integrity from the inside out.</p>
      <p>Simultaneously, we address the scalp. A healthy scalp is the foundation of healthy hair. We utilize deep nourishment protocols and scalp optimization therapies to ensure that new hair growing from the follicle is strong, dense, and well-protected from future damage.</p>
    
          </div>
        }
        symptoms={["Extremely dry, coarse, straw-like, or \"gummy\" hair texture when wet?","Noticeable hair breakage mid-shaft, resulting in uneven lengths and split ends?","A complete lack of natural shine, elasticity, and manageability?"]}
        treatments={["Medical-grade bond restructuring complexes","Advanced peptide repair treatments","Scalp optimization and micro-nourishment","Prescription restorative home-care"]}
        faqs={[
          {
            question: "Can chemically processed or heat-damaged hair be completely repaired?",
            answer: "Once hair keratin bonds are severely fractured by chemical bleaching or heat styling, the shaft cannot fully regenerate. However, specialized dermatological bond-building formulations, lipid restoration, and scalp therapies can dramatically strengthen hair to stop breakage."
          },
          {
            question: "What causes severe hair frizz and mid-shaft breakage?",
            answer: "Frizz occurs when the outer cuticle lifts due to moisture loss or chemical damage, allowing atmospheric humidity into the shaft and swelling it unevenly. When the cortex loses structural elasticity, strands snap mid-shaft."
          },
          {
            question: "What is the difference between salon keratin treatments and clinical hair repair?",
            answer: "Many salon smoothing treatments use high heat and hidden formaldehyde derivatives that temporarily coat hair but degrade internal protein bonds long-term. Clinical hair treatments restore lipid-protein equilibrium and repair the scalp foundation without harsh chemicals."
          },
          {
            question: "How can I prevent split ends from traveling up the hair shaft?",
            answer: "Regular microscopic trims to eliminate split ends, combined with protective leave-in lipid serums, wide-tooth detangling, silk pillowcases, and avoiding wet brushing, prevent split ends from migrating upward."
          },
          {
            question: "Can poor scalp health cause newly grown hair to be dry and brittle?",
            answer: "Yes. An inflamed or nutrient-starved scalp produces weakened, structurally porous hair fibers as they emerge from the follicle. Nourishing the scalp through proper circulation and micronutrients ensures newly grown hair is resilient."
          }
        ]}
        videoSection={{
          title: "Hair Health & Greying Insights",
          subtitle: "Watch Dr. Shrea Kapoor explain premature greying and follicular health.",
          videos: [
            {
              url: "https://www.instagram.com/reel/C0joiHTJYw1/",
              title: "The Truth About Grey Hair & Reversal",
              caption: "Understand the scientific limits and real clinical approaches to premature hair greying."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
