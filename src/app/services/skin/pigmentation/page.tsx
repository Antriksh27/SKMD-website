import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Pigmentation Treatment Mumbai | Melasma & Dark Spots | SK|MD',
  description: 'Expert pigmentation and melasma treatments at SK|MD Mumbai. Brighten dull skin, fade dark patches, and achieve an even skin tone with dermatologist-led care.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/pigmentation',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Pigmentation Treatment Mumbai | Melasma & Dark Spots | SK|MD",
  "description": "Expert pigmentation and melasma treatments at SK|MD Mumbai. Brighten dull skin, fade dark patches, and achieve an even skin tone with dermatologist-led care.",
  "url": "https://www.skmdclinic.com/services/skin/pigmentation",
  "about": {
    "@type": "MedicalCondition",
    "name": "Pigmentation"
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
        "name": "Pigmentation",
        "item": "https://www.skmdclinic.com/services/skin/pigmentation"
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
        condition="Pigmentation"
        category="Skin"
        categorySlug="skin"
        heroTitle="Brighten and Unify Your Complexion"
        heroSubtitle="Specialized treatments for melasma, sun damage, and hyperpigmentation to restore your skin’s natural radiance."
        description={
          <div className="space-y-4">
            
      <p>Uneven skin tone, dark patches, and chronic dullness are incredibly common but notoriously stubborn to treat. Hyperpigmentation occurs when melanocytes (the pigment-producing cells in our skin) go into overdrive, producing excess melanin in localized areas. This overproduction is most frequently triggered by UV exposure, hormonal fluctuations (such as pregnancy or thyroid issues), and post-inflammatory responses from injuries like acne.</p>
      <p>Conditions like Melasma—often characterized by symmetrical brown patches on the cheeks, forehead, and upper lip—are particularly complex because they are deeply tied to hormonal shifts and vascular changes in the skin. Using aggressive scrubs or the wrong type of lasers can actually worsen melasma by inducing more inflammation.</p>
      <p>At SK|MD, we use a strategic, multi-modal approach to tackle pigmentation safely at its source. We focus on inhibiting excess melanin production at the cellular level while gently accelerating cellular turnover to reveal brighter, more luminous skin.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our pigmentation protocols are rooted in precise diagnosis. We use advanced diagnostic tools to determine whether your pigment is epidermal (surface level), dermal (deep), or mixed, which entirely dictates the treatment plan.</p>
      <p>We build tailored, depigmenting skincare regimens utilizing powerful tyrosinase inhibitors (like Tranexamic acid, Kojic acid, and Vitamin C) to stop pigment formation at the source. In-clinic, we utilize medical-grade chemical peels to lift existing pigment safely without irritating the skin.</p>
      <p>For deeper, more persistent pigmentation, we incorporate extremely gentle, targeted laser therapies that shatter pigment particles without inducing excess heat or rebound hyperpigmentation. Strict sun protection protocols and skin barrier support remain the foundation of all our brightening therapies.</p>
    
          </div>
        }
        symptoms={["Symmetrical dark patches on the cheeks, forehead, or upper lip (Melasma)?","Sun spots, freckles, or overall skin dullness that makes you look tired?","Uneven skin tone that simply doesn't respond to over-the-counter brightening serums?"]}
        treatments={["Customized depigmenting skincare regimens","Medical-grade brightening peels","Gentle, low-heat laser therapies","Oral medications for stubborn melasma"]}
        faqs={[{"question":"Is melasma curable?","answer":"Melasma is a chronic condition with no permanent 'cure', but it is highly manageable. With strict sun protection, the right active skincare, and gentle maintenance treatments, we can clear the patches and keep them away long-term."},{"question":"Why did my pigmentation return after a laser treatment?","answer":"If aggressive, high-heat lasers are used on conditions like melasma, the heat causes inflammation which triggers the melanocytes to produce more pigment (rebound hyperpigmentation). That is why SK|MD only uses highly specific, low-heat protocols for sensitive pigmentation."}]}
      />
      <Footer />
    </>
  );
}
