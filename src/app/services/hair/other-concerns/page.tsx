import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Other Hair & Scalp Concerns Mumbai | Alopecia Areata, Folliculitis | SK|MD Clinic',
  description: 'Targeted dermatological care for alopecia areata, scalp psoriasis, folliculitis, traction alopecia, and beard or eyebrow hair loss at SK|MD Clinic in Juhu, Mumbai.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/hair/other-concerns',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Other Hair & Scalp Concerns Mumbai | Alopecia Areata, Folliculitis | SK|MD Clinic",
  "description": "Targeted dermatological care for alopecia areata, scalp psoriasis, folliculitis, traction alopecia, and beard or eyebrow hair loss at SK|MD Clinic in Juhu, Mumbai.",
  "url": "https://www.skmdclinic.com/services/hair/other-concerns",
  "about": {
    "@type": "MedicalCondition",
    "name": "Specialized Hair & Scalp Disorders"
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
        "name": "Other Concerns",
        "item": "https://www.skmdclinic.com/services/hair/other-concerns"
      }
    ]
  }
};

export default function HairOtherConcernsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Other Hair & Scalp Concerns"
        category="Hair"
        categorySlug="hair"
        heroTitle="Specialized Hair & Scalp Conditions"
        heroSubtitle="Targeted medical evaluation and treatment for alopecia areata, scalp psoriasis, folliculitis, traction alopecia, and patchy facial hair loss."
        sectionTitle="Hair & Scalp Concerns We Treat"
        description={
          <div className="space-y-8">
            <p className="text-foreground/80 font-light leading-relaxed">
              Beyond generalized hair shedding and pattern thinning, many hair and scalp disorders stem from autoimmune activity, localized inflammation, chronic friction, or follicular infections. Because scarring forms of alopecia can permanently damage hair roots if left untreated, early trichoscopic diagnosis by a dermatologist is critical.
            </p>

            <div className="space-y-6">
              {/* Alopecia Areata */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Alopecia Areata (Patchy Hair Loss)
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Alopecia areata is an autoimmune, non-scarring hair disorder in which immune cells mistakenly attack active hair follicles, resulting in sudden, smooth, round or oval bald patches on the scalp, beard, or eyebrows. Using high-magnification trichoscopy, Dr. Shrea Kapoor identifies characteristic activity markers (such as exclamation-mark hairs and follicular dots) and evaluates triggers including acute emotional stress, thyroid dysfunction, and autoimmune tendencies. Because the hair follicle bulb remains preserved, early treatment combining targeted intralesional micro-injections, anti-inflammatory topicals, growth-stimulating serums, and mind-skin stress care helps halt patch expansion and promote steady hair regrowth.
                </p>
              </div>

              {/* Scalp Psoriasis & Seborrheic Dermatitis */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Scalp Psoriasis &amp; Stubborn Inflammation
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Thick, silvery scales, raised red plaques, soreness, or bleeding along the hairline and nape are frequently misdiagnosed as ordinary dandruff. We use trichoscopy to distinguish scalp psoriasis and severe seborrheic dermatitis from fungal infections, prescribing targeted medicated lotions, steroid-sparing topicals, and scalp barrier therapy for rapid, lasting relief.
                </p>
              </div>

              {/* Scalp Folliculitis */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Scalp Folliculitis &amp; Tender Bumps
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Painful, itchy, acne-like bumps or pustules on the scalp occur when hair follicles become inflamed or infected by bacteria, yeast, or heavy occlusive hair oils. Untreated deep folliculitis can scar follicles permanently. At SK|MD, we identify the underlying microbial or inflammatory cause and prescribe targeted antimicrobial washes and oral or topical therapies to clear the scalp safely.
                </p>
              </div>

              {/* Traction Alopecia */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Traction Alopecia &amp; Hairline Recession
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Repeated mechanical tension from tight ponytails, buns, braids, extensions, or headgear weakens and breaks follicles along the temples and frontal hairline. Caught early, traction alopecia is reversible through tension-free styling guidance, anti-inflammatory care, and targeted growth-factor or peptide therapies to restore hairline density.
                </p>
              </div>

              {/* Beard & Eyebrow Thinning */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Beard, Eyebrow &amp; Localized Hair Thinning
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Patchy beard growth, eyebrow thinning (madarosis), or localized hair loss can signal underlying thyroid imbalances, nutritional deficits, atopic dermatitis, or autoimmune activity. We evaluate systemic markers alongside localized dermatological care to safely restore hair thickness in delicate facial zones.
                </p>
              </div>
            </div>
          </div>
        }
        approach={
          <div className="space-y-4">
            <p>Complex hair and scalp conditions require more than anti-hair-fall shampoos. Every consultation begins with digital trichoscopy to examine follicular openings, perifollicular scaling, vascular patterns, and early signs of scarring.</p>
            <p>Where indicated, we pair trichoscopy with targeted blood investigations (thyroid profile, ferritin, vitamin D, B12, and autoimmune or hormonal screening) to pinpoint internal drivers.</p>
            <p>Treatment plans combine targeted medical prescriptions, precision intralesional therapies when required (such as for alopecia areata), scalp microbiome repair, and mind-skin stress management to protect follicle vitality long-term.</p>
          </div>
        }
        symptoms={[
          "Smooth, round bald patches appearing suddenly on the scalp, beard, or eyebrows?",
          "Painful pimples, tenderness, burning, or crusting bumps across the scalp?",
          "Thick silvery plaques, redness, or flaking extending along the hairline and ears?",
          "Thinning along the temples or frontal hairline from tight hairstyles or tension?"
        ]}
        treatments={[
          "Digital trichoscopy & root-cause scalp evaluation",
          "Targeted intralesional therapy for alopecia areata",
          "Medical management for scalp psoriasis & folliculitis",
          "Growth factor & peptide stimulation for hairline recovery",
          "Systemic nutritional, hormonal & mind-skin support"
        ]}
        faqs={[
          {
            question: "Can hair grow back from alopecia areata patches?",
            answer: "Yes. In non-scarring alopecia areata, the hair follicle remains alive beneath the skin. With timely medical treatment to calm local autoimmune inflammation, most patients experience meaningful regrowth within 8 to 12 weeks."
          },
          {
            question: "How do I know if my scalp flakes are dandruff or scalp psoriasis?",
            answer: "Ordinary dandruff typically produces loose, mild flakes across an oily or mildly itchy scalp, whereas scalp psoriasis presents with thicker, well-defined silvery-white scales over raised pink or red plaques that may extend beyond the hairline. A dermatologist uses trichoscopy to differentiate them accurately."
          },
          {
            question: "Is scalp folliculitis caused by hair oiling?",
            answer: "Heavy occlusive hair oils left on the scalp overnight can trap heat, sweat, and microbes inside hair follicles, worsening folliculitis and seborrheic flares in acne-prone or humid scalp environments."
          },
          {
            question: "Can traction alopecia at the temples be reversed?",
            answer: "If addressed before permanent follicular scarring occurs, stopping high-tension hairstyles combined with anti-inflammatory and regenerative scalp treatments can restore hair density along the temples and hairline."
          }
        ]}
      />
      <Footer />
    </>
  );
}

