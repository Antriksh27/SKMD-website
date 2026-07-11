import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Hair Loss Treatment in Mumbai | PRP & Regrowth | SK|MD',
  description: 'Combat hair thinning and baldness with evidence-based hair loss treatments at SK|MD. PRP, mesotherapy, and medical management by Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/hair-loss',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Hair Loss Treatment in Mumbai | PRP & Regrowth | SK|MD",
  "description": "Combat hair thinning and baldness with evidence-based hair loss treatments at SK|MD. PRP, mesotherapy, and medical management by Dr. Shrea Kapoor.",
  "url": "https://www.skmdclinic.com/services/hair/hair-loss",
  "about": {
    "@type": "MedicalCondition",
    "name": "Hair Loss"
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
        "name": "Hair Loss",
        "item": "https://www.skmdclinic.com/services/hair/hair-loss"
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
        condition="Hair Loss"
        category="Hair"
        categorySlug="hair"
        heroTitle="Evidence-Based Hair Regrowth Treatments"
        heroSubtitle="Stop hair thinning and stimulate new growth with comprehensive, dermatologist-led hair loss protocols."
        description={
          <div className="space-y-4">
            
      <p>Hair loss (alopecia) is a deeply distressing condition that can significantly impact your self-esteem and quality of life. It is not a single disease, but rather a symptom with a multitude of potential underlying causes. Successfully treating hair loss requires an accurate, medical diagnosis and early intervention to preserve the hair follicles before they miniaturize permanently.</p>
      <p>The most common form is Androgenetic Alopecia (male or female pattern baldness), driven by genetics and sensitivity to the hormone DHT, leading to progressive thinning at the crown and hairline. Another frequent cause is Telogen Effluvium, a sudden, massive shedding of hair triggered by severe stress, illness, nutritional deficiencies, or hormonal shifts (like postpartum changes). Other forms include autoimmune conditions like Alopecia Areata.</p>
      <p>At SK|MD, we do not rely on generic hair vitamins or gimmicky shampoos. We combine rigorous medical management with advanced, scientifically-backed regenerative therapies to halt active shedding, prolong the active growth phase of the hair cycle, and visibly improve overall hair density and thickness.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Every hair loss journey at SK|MD begins with comprehensive diagnostics. This involves detailed blood work to rule out deficiencies or thyroid issues, alongside a thorough trichoscopic evaluation of the scalp to magnify the follicles and accurately diagnose the type of alopecia.</p>
      <p>Once diagnosed, we establish long-term medical management using proven topical solutions (like Minoxidil) and targeted oral therapies (like Finasteride or anti-androgens) to stabilize the hair loss and block the hormones causing follicle miniaturization.</p>
      <p>To actively stimulate new growth and thicken existing hairs, we utilize advanced regenerative treatments. Procedures such as clinical Microneedling combined with concentrated Growth Factors, or specialized hair mesotherapy, deliver potent nutrients and signaling proteins directly to the hair bulge, waking up dormant follicles and accelerating dense, healthy hair regrowth.</p>
    
          </div>
        }
        symptoms={["Progressive thinning or widening of the hair parting, especially at the crown?","A receding hairline or noticeable male/female pattern baldness?","Sudden clumps of hair falling out during washing, brushing, or found on pillows?"]}
        treatments={["Advanced regenerative growth factor treatments","Clinical microneedling and mesotherapy","Targeted topical and oral prescription therapies","Nutritional support and medical management"]}
        faqs={[{"question":"When should I consult a doctor for hair loss?","answer":"It is normal to lose 50-100 hairs a day. However, if you notice a sudden increase in shedding, widening of your parting, or visible scalp showing through your hair, you should consult a dermatologist immediately. Early intervention is key to saving hair follicles."},{"question":"Is PRP or Growth Factor therapy effective for hair regrowth?","answer":"Yes, regenerative therapies are highly effective for stimulating hair growth, particularly for Androgenetic Alopecia and Telogen Effluvium. They work by increasing blood supply to the follicle and delivering high concentrations of growth factors that trigger the hair's active growth phase."}]}
      />
      <Footer />
    </>
  );
}
