import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Anti-Aging Treatments Mumbai | Fine Lines & Wrinkles | SK|MD',
  description: 'Prevent and treat signs of skin aging at SK|MD Mumbai. We offer advanced anti-aging treatments for fine lines, wrinkles, and loss of volume.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/skin-ageing',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Anti-Aging Treatments Mumbai | Fine Lines & Wrinkles | SK|MD",
  "description": "Prevent and treat signs of skin aging at SK|MD Mumbai. We offer advanced anti-aging treatments for fine lines, wrinkles, and loss of volume.",
  "url": "https://www.skmdclinic.com/services/skin/skin-ageing",
  "about": {
    "@type": "MedicalCondition",
    "name": "Skin Ageing"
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
        "name": "Skin Ageing",
        "item": "https://www.skmdclinic.com/services/skin/skin-ageing"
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
        condition="Skin Ageing"
        category="Skin"
        categorySlug="skin"
        heroTitle="Proactive and Corrective Anti-Aging Solutions"
        heroSubtitle="Soften fine lines, restore volume, and gracefully manage the aging process with our expert dermatological care."
        description={
          <div className="space-y-4">
            
      <p>Skin aging is a complex, continuous biological process. It is influenced by intrinsic factors (your genetics and natural hormonal shifts) and significantly accelerated by extrinsic factors (UV sun exposure, pollution, smoking, and stress). Over time, these elements break down the fundamental building blocks of youthful skin: collagen, elastin, and hyaluronic acid.</p>
      <p>As these structural proteins deplete, the skin begins to show visible signs of aging. The epidermis thins out, leading to a duller, more fragile texture. Dynamic wrinkles (formed by facial expressions) slowly become static, etching themselves into the skin as permanent fine lines. Deeper down, the loss of facial fat pads and bone resorption leads to a loss of volume, resulting in subtle sagging, jowling, and a tired appearance.</p>
      <p>At SK|MD, we do not believe in erasing every line or creating an artificial, frozen look. We believe in graceful aging, proactive "prejuvenation," and targeted corrective treatments. Our sophisticated, non-surgical interventions are designed to rebuild your own collagen, restore facial harmony, and maintain a vibrant, natural-looking glow.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our anti-aging approach is deeply rooted in structural anatomy. We begin with a comprehensive facial assessment to understand exactly where volume loss and structural changes are occurring. Based on this, we design a holistic, multi-layered treatment plan.</p>
      <p>To address dynamic wrinkles and smooth the skin's surface, we utilize precise applications of neuromodulators (like Botox). To address volume loss and structural sagging, we use strategic placement of advanced dermal fillers to lift and contour the mid-face and jawline.</p>
      <p>Most importantly, we focus heavily on skin quality. We incorporate bio-remodeling agents (like Profhilo) and deep collagen-rebuilding treatments to improve hydration, elasticity, and firmness from within. Throughout all procedures, our primary emphasis is on natural results—enhancing your unique features without over-correction.</p>
    
          </div>
        }
        symptoms={["Appearance of fine lines and wrinkles around the eyes (crow's feet), forehead, and mouth?","Loss of facial volume, flattened cheeks, and subtle sagging in the lower face or jawline?","Dullness, uneven texture, enlarged pores, and increased skin fragility?"]}
        treatments={["Neuromodulators (Botox) for wrinkle relaxation","Hyaluronic Acid Dermal Fillers for volume and lift","Bio-remodeling agents (Profhilo) for deep hydration","Collagen induction therapies (Microneedling/Peels)"]}
        faqs={[{"question":"When should I start anti-aging treatments?","answer":"Prevention is always better than correction. Many patients start 'prejuvenation' in their late 20s or early 30s with gentle collagen-stimulating treatments and prescription retinoids to delay the onset of deep wrinkles."},{"question":"Will Botox make my face look frozen?","answer":"Not when done correctly. Dr. Shrea Kapoor specializes in 'micro-dosing' and precise placement of neuromodulators to soften wrinkles while completely preserving your natural facial expressions."}]}
      />
      <Footer />
    </>
  );
}
