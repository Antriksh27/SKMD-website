import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Open Pores Treatment in Mumbai | Pore Minimizing | SK|MD',
  description: 'Minimize enlarged open pores and refine your skin texture with advanced dermatologist-led treatments at SK|MD clinic in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/open-pores',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Open Pores Treatment in Mumbai | Pore Minimizing | SK|MD",
  "description": "Minimize enlarged open pores and refine your skin texture with advanced dermatologist-led treatments at SK|MD clinic in Juhu, Mumbai.",
  "url": "https://www.skmdclinic.com/services/skin/open-pores",
  "about": {
    "@type": "MedicalCondition",
    "name": "Open Pores"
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
        "name": "Open Pores",
        "item": "https://www.skmdclinic.com/services/skin/open-pores"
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
        condition="Open Pores"
        category="Skin"
        categorySlug="skin"
        heroTitle="Refine Your Skin Texture and Minimize Pores"
        heroSubtitle="Expert solutions to tighten enlarged pores, control excess oil, and achieve a flawless, smooth finish."
        description={
          <div className="space-y-4">
            
      <p>Pores are tiny openings in the skin that house hair follicles and sebaceous (oil) glands. They are a vital part of skin function, allowing sweat and sebum to reach the surface. However, when pores become visibly enlarged, they can create a rough, "orange-peel" texture that makes the skin look dull and makes makeup application difficult.</p>
      <p>Enlarged open pores are typically driven by three main factors: high sebum production (which forces the pore to stretch to accommodate the oil flow), chronic sun damage, and the natural loss of skin elasticity as we age (causing the structural collagen around the pore to sag and widen the opening).</p>
      <p>While it is biologically impossible to completely "erase" your pores, you can significantly reduce their appearance. At SK|MD, our pore-refining treatments focus on deep cleansing, regulating oil flow, and stimulating fresh collagen to tighten the structural support around the pores, resulting in a noticeably smoother, refined complexion.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our approach tackles enlarged pores from both a functional and structural perspective. Functionally, we prescribe targeted skincare routines utilizing ingredients like Salicylic Acid, Niacinamide, and Retinoids to regulate sebum production long-term and keep the pores clear of oxidized debris (blackheads).</p>
      <p>Structurally, we rely on advanced collagen-stimulating procedures. Treatments like Microneedling and specific chemical peels induce controlled micro-injuries, prompting the skin to rebuild its collagen and elastin matrix. This effectively tightens the "walls" of the pores, making them appear smaller and tighter.</p>
      <p>We also utilize specialized exfoliating therapies to smooth the topmost layer of the skin, giving you an immediate glassy, refined finish while the deeper structural changes take place.</p>
    
          </div>
        }
        symptoms={["Visibly enlarged, prominent pores, especially on the nose, inner cheeks, and chin?","Excessively oily skin that looks shiny by mid-day?","Rough, uneven skin texture that causes makeup to sit poorly or sink into pores?"]}
        treatments={["Collagen-stimulating Microneedling","Sebum-regulating chemical peels","Prescription retinoid therapy","Targeted exfoliating treatments"]}
        faqs={[{"question":"Can pores open and close like doors?","answer":"No, pores do not have muscles and cannot 'open' or 'close' with hot or cold water. However, keeping them clear of oil and tightening the surrounding collagen can make them appear drastically smaller."},{"question":"How long do pore-minimizing results last?","answer":"Results can be long-lasting if you maintain a consistent skincare routine that controls oil and stimulates collagen. Without maintenance, aging and sun exposure can eventually cause pores to widen again."}]}
      />
      <Footer />
    </>
  );
}
