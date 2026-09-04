import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Menopause Skin Care Mumbai | Hormonal Skin Changes | SK|MD',
  description: 'Navigate the skin changes of menopause with SK|MD. Expert dermatological care for extreme dryness, adult acne, and loss of elasticity in Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-skin/menopause-skin',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Menopause Skin Care Mumbai | Hormonal Skin Changes | SK|MD",
  "description": "Navigate the skin changes of menopause with SK|MD. Expert dermatological care for extreme dryness, adult acne, and loss of elasticity in Mumbai.",
  "url": "https://www.skmdclinic.com/services/mind-skin/menopause-skin",
  "about": {
    "@type": "MedicalCondition",
    "name": "Menopause Skin"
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
        "name": "Menopause Skin",
        "item": "https://www.skmdclinic.com/services/mind-skin/menopause-skin"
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
        condition="Menopause Skin"
        category="Mind-Skin"
        categorySlug="mind-skin"
        heroTitle="Skincare for the Menopausal Transition"
        heroSubtitle="Expert management for hormonal skin changes, including severe dryness, sudden breakouts, and accelerated collagen loss."
        description={
          <div className="space-y-4">
            
      <p>The menopausal transition is a profound biological shift that fundamentally alters the physiology of your skin. During perimenopause and menopause, the body experiences a dramatic, sharp decline in estrogen levels. Estrogen is crucial for maintaining skin hydration, thickness, and elasticity.</p>
      <p>Without adequate estrogen, the skin loses up to 30% of its collagen within the first five years of menopause. This accelerated collagen loss leads to rapid structural sagging, thinning of the skin, and the deepening of wrinkles. Furthermore, sebum (oil) production plummets, causing the skin barrier to become impaired, resulting in extreme, uncomfortable dryness and heightened sensitivity.</p>
      <p>Paradoxically, while estrogen drops, relative testosterone levels can become more prominent, leading to sudden, frustrating bouts of adult hormonal acne, often manifesting as deep cysts along the jawline. At SK|MD, we provide specialized, highly empathetic care to help your skin adapt to these complex internal changes, ensuring you feel confident and comfortable in your skin through every phase of life.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our approach to menopausal skin focuses on intense hydration, barrier fortification, and robust collagen support. Because menopausal skin is thinner and more fragile, we must carefully curate skincare regimens that deliver potent active ingredients (like retinoids and peptides) without causing irritation or compounding dryness.</p>
      <p>To counteract estrogen-related laxity, we strongly recommend proactive, collagen-stimulating clinical treatments. Procedures like bio-remodeling (Profhilo), targeted microneedling, and specific energy-based devices help replenish depleted collagen stores, restoring firmness, elasticity, and a luminous glow to the skin.</p>
      <p>If you are experiencing menopausal acne, we employ safe, targeted treatments designed specifically for mature skin. We avoid the harsh, drying acne medications typically prescribed to teenagers, utilizing sophisticated topicals and hormonal management strategies that clear breakouts while maintaining essential skin hydration.</p>
    
          </div>
        }
        symptoms={["Sudden, severe skin dryness, flakiness, and a constant feeling of tightness?","Uncharacteristic, deep hormonal acne cysts appearing along the jawline or chin?","Noticeable thinning of the skin, increased laxity, and accelerated formation of wrinkles?"]}
        treatments={["Deep hydration and barrier fortification regimens","Collagen-stimulating clinical treatments (Bio-remodeling)","Targeted, non-drying hormonal acne care","Advanced anti-aging and firmness protocols"]}
        faqs={[
          {
            question: "How does estrogen decline during menopause affect the skin?",
            answer: "Estrogen loss reduces dermal collagen by roughly 30% within the first five years of menopause, causing rapid loss of skin elasticity, barrier dryness, thinning, impaired wound healing, and sudden facial flushing."
          },
          {
            question: "Why do some women experience adult acne breakouts during perimenopause?",
            answer: "As estrogen and progesterone drop, the ratio of circulating androgens (male hormones) becomes relatively higher. This stimulates oil glands to produce thicker sebum, leading to painful hormonal jawline breakouts during perimenopause."
          },
          {
            question: "What is the best clinical skincare routine for menopausal skin?",
            answer: "A targeted routine includes multi-weight hyaluronic acid, barrier-replenishing ceramides, gentle peptides, prescription-strength retinoids (as tolerated), and high-potency daily antioxidants like Vitamin C."
          },
          {
            question: "Can non-surgical aesthetic treatments restore lost facial volume during menopause?",
            answer: "Yes. Bio-remodeling skin boosters and hyaluronic acid dermal fillers replace lost subdermal support, restoring natural hydration, cheekbone contour, and youthful firmness without surgery."
          },
          {
            question: "Does psychological stress during menopause worsen hot flashes and skin inflammation?",
            answer: "Yes. Menopausal hormonal shifts sensitize the hypothalamic temperature-regulating center. Stress elevates adrenaline and cortisol, triggering sudden vasomotor flushing, increased skin redness, and flare-ups of conditions like rosacea."
          }
        ]}
      />
      <Footer />
    </>
  );
}
