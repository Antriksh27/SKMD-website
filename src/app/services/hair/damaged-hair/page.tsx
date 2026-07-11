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
        faqs={[{"question":"Can split ends be repaired?","answer":"Once a hair strand splits, it cannot be permanently fused back together. The only cure for existing split ends is a trim. However, our medical treatments strengthen the hair shaft to prevent new split ends and severe breakage from forming."},{"question":"How is clinical hair repair different from a salon spa treatment?","answer":"Salon treatments generally use silicones and heavy oils to temporarily coat the hair, washing out after a few shampoos. Our clinical treatments use biomimetic peptides and amino acids to permanently repair the broken molecular bonds inside the hair shaft."}]}
      />
      <Footer />
    </>
  );
}
