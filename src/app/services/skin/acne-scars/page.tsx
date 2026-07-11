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
        description={
          <div className="space-y-4">
            
      <p>Acne breakouts eventually fade, but the structural damage they leave behind—known as acne scarring—can be a lasting reminder. Scarring occurs when severe inflammation destroys the skin's underlying collagen and tissue. The body attempts to repair this by forming new collagen, but if the healing process is disrupted, it results in either indented (atrophic) scars or raised (hypertrophic) scars.</p>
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
        treatments={["Microneedling (Collagen Induction Therapy)","Subcision for tethered scars","Targeted fractional resurfacing","Pigment correction for flat acne marks"]}
        faqs={[{"question":"Can acne scars be removed completely 100%?","answer":"While we cannot erase scars 100%, advanced treatments can improve their appearance by 50% to 80%. The goal of scar revision is to significantly soften the edges, lift indentations, and blend the scars so they are far less noticeable to the naked eye."},{"question":"Is microneedling painful?","answer":"We apply a strong medical-grade numbing cream before the procedure, making microneedling highly tolerable. Most patients only feel a mild vibration or slight pressure during the treatment."}]}
      />
      <Footer />
    </>
  );
}
