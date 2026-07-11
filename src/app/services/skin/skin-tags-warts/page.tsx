import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Skin Tag & Wart Removal in Mumbai | Safe Procedures | SK|MD',
  description: 'Safe, quick, and painless removal of skin tags, warts, and benign lesions at SK|MD Mumbai. Expert dermatological care with minimal downtime.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/skin-tags-warts',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Skin Tag & Wart Removal in Mumbai | Safe Procedures | SK|MD",
  "description": "Safe, quick, and painless removal of skin tags, warts, and benign lesions at SK|MD Mumbai. Expert dermatological care with minimal downtime.",
  "url": "https://www.skmdclinic.com/services/skin/skin-tags-warts",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Tags & Warts"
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
        "name": "Skin Tags & Warts",
        "item": "https://www.skmdclinic.com/services/skin/skin-tags-warts"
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
        condition="Skin Tags & Warts"
        category="Skin"
        categorySlug="skin"
        heroTitle="Safe and Precise Lesion Removal"
        heroSubtitle="Quick, minimally invasive removal of skin tags, warts, and moles by an expert dermatologist."
        description={
          <div className="space-y-4">
            
      <p>Benign skin growths such as skin tags, warts, and certain moles are incredibly common, but they can be physically bothersome, prone to catching on clothing, or cosmetically displeasing. While they are usually harmless, it is critical to have any new or changing skin lesion properly evaluated by a qualified dermatologist before considering removal.</p>
      <p>Skin tags are small, soft, flesh-colored outgrowths that typically appear in areas of friction, such as the neck, underarms, and eyelids. Warts, on the other hand, are caused by a localized viral infection (Human Papillomavirus - HPV) in the top layer of the skin. They are rough, raised, and can spread to other areas of the body if left untreated or picked at.</p>
      <p>Attempting to remove these lesions at home with over-the-counter acids or home remedies often leads to severe chemical burns, bacterial infections, and permanent scarring. At SK|MD, we provide safe, sterile, and virtually painless in-clinic removal procedures ensuring optimal cosmetic outcomes.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>The first and most important step is an accurate clinical diagnosis of the lesion to ensure it is completely benign and safe to remove. Once confirmed, we utilize the most appropriate and least invasive removal technique based on the lesion's size, type, and location.</p>
      <p>For most skin tags, warts, and superficial moles, we use advanced Radiofrequency (RF) ablation or Electrocautery. These techniques allow for extremely precise removal, vaporizing the tissue while simultaneously sealing the blood vessels, resulting in a bloodless procedure with a significantly lower risk of scarring compared to traditional surgery.</p>
      <p>For specific viral warts, we may utilize Cryotherapy (freezing with liquid nitrogen) or localized medical treatments. Following the procedure, we provide detailed, easy-to-follow aftercare instructions to prevent infection and ensure quick, seamless healing.</p>
    
          </div>
        }
        symptoms={["Small, fleshy outgrowths (skin tags) appearing on the neck, underarms, or groin?","Rough, hard, raised bumps (warts) on the hands, feet, or face that may be multiplying?","Benign moles or raised lesions that frequently catch on jewelry or clothing?"]}
        treatments={["Advanced Radiofrequency (RF) Ablation","Electrocautery","Cryotherapy (Liquid Nitrogen)","Minor Surgical Excision (if required)"]}
        faqs={[{"question":"Is the removal process painful?","answer":"The procedure is virtually painless. We apply a strong topical numbing cream or use a tiny injection of local anesthesia to ensure you feel absolutely nothing during the quick removal process."},{"question":"Will it leave a scar?","answer":"When performed with precision tools like Radiofrequency ablation, the risk of scarring is extremely minimal. It typically heals as a small, flat scab that falls off to reveal healthy skin within a week."}]}
      />
      <Footer />
    </>
  );
}
