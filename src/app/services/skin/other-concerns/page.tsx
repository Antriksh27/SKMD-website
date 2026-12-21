import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';
import { InstagramEmbed } from '@/components/ui/InstagramEmbed';
import { Compare } from '@/components/ui/compare';

export const metadata: Metadata = {
  title: 'Other Skin Concerns & Lesion Removal Mumbai | SK|MD Clinic',
  description: 'Expert dermatological treatments for corns, warts, skin tags, milia, sun spots, moles, keloids, and molluscum at SK|MD Mumbai with Dr. Shrea Kapoor.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/skin/other-concerns',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Other Skin Concerns & Lesion Removal Mumbai | SK|MD Clinic",
  "description": "Expert dermatological treatments for corns, warts, skin tags, milia, sun spots, moles, keloids, and molluscum at SK|MD Mumbai with Dr. Shrea Kapoor.",
  "url": "https://www.skmdclinic.com/services/skin/other-concerns",
  "about": {
    "@type": "MedicalCondition",
    "name": "Benign Skin Growths & Lesions"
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
        "name": "Other Concerns",
        "item": "https://www.skmdclinic.com/services/skin/other-concerns"
      }
    ]
  }
};

export default function OtherConcernsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="Other Concerns"
        category="Skin"
        categorySlug="skin"
        heroTitle="Other Common Skin Concerns & Growths"
        heroSubtitle="Safe, gentle, and precise clinical care for corns, warts, skin tags, milia, sun spots, moles, keloids, and molluscum."
        sectionTitle="Common Skin Concerns We Treat"
        description={
          <div className="space-y-8">
            <p className="text-foreground/80 font-light leading-relaxed">
              In addition to chronic conditions like acne, scarring, and pigmentation, many individuals develop various benign skin growths, cysts, or localized textural lesions. While predominantly harmless, they can cause friction, discomfort, or aesthetic self-consciousness. At SK|MD, every lesion is meticulously examined under dermoscopy by Dr. Shrea Kapoor before undertaking any targeted, scar-sparing clinical procedure.
            </p>

            <div className="space-y-6">
              {/* Corns */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Corns
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Corns are localized, hardened areas of hyperkeratotic skin that typically develop on the tops, sides, or plantar surfaces of the feet due to continuous friction, uneven weight distribution, or tight footwear. Unlike general calluses, a corn features a distinct, cone-shaped central core that presses inward into deeper dermis and nerve endings, often causing sharp, focal pain during walking. At SK|MD, we perform gentle, sterile clinical enucleation to safely core out the painful center without damaging healthy surrounding tissue, alongside targeted keratolytic therapies and personalized biomechanical advice to prevent recurrence.
                </p>
                <div className="pt-2 max-w-sm mx-auto sm:mx-0">
                  <InstagramEmbed
                    url="https://www.instagram.com/reel/C4yHuLSxUD0/"
                    title="Why Corns Form & Footwear Advice"
                    caption="Corns develop from repeated friction and pressure. Dr. Shrea explains footwear changes and clinical removal."
                  />
                </div>
              </div>

              {/* Warts */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Warts
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Warts are contagious, benign epidermal growths triggered by localized strains of the Human Papillomavirus (HPV). They frequently appear on the hands, periungual areas around nails, feet (plantar warts), and face as rough, grainy, or flesh-toned raised bumps that can multiply rapidly if scratched or picked. Attempting to burn or cut them off with over-the-counter remedies frequently causes severe scarring and viral spreading. We utilize precision clinical modalities (including advanced Radiofrequency (RF) ablation, targeted cryotherapy, and medical cauterization) to eradicate the viral lesion at its root with minimal downtime and optimal cosmetic healing.
                </p>
              </div>

              {/* Skin Tags */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Skin Tags &amp; Warts Removal
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Skin tags (acrochordons) are soft, benign flesh-colored or slightly pigmented outgrowths that project from surrounding skin on a narrow stalk. Commonly located in high-friction skin folds such as the neck, underarms, beneath the breasts, and eyelids, they are harmless but frequently catch on clothing or jewelry, resulting in painful snagging, inflammation, or cosmetic frustration. Using precision micro-radiofrequency ablation under localized numbing cream, we gently vaporize skin tags in seconds without bleeding, stitches, or noticeable scarring.
                </p>
                <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  <div className="flex flex-col w-full max-w-sm mx-auto sm:mx-0 bg-white/70 border border-accent/15 rounded-3xl p-2.5 sm:p-3 shadow-sm">
                    <div className="p-1.5 sm:p-2 rounded-[1.25rem] bg-accent w-full shadow-inner">
                      <Compare
                        firstImage="/Results/Skin/Skin Tags Before.png"
                        secondImage="/Results/Skin/Skin Tags After.png"
                        firstImageClassName="object-cover object-center"
                        secondImageClassname="object-cover object-center"
                        showLabels
                        className="w-full aspect-[4/5] h-auto rounded-2xl"
                        slideMode="hover"
                      />
                    </div>
                    <div className="px-2 pt-3 pb-1 flex flex-col gap-1">
                      <span className="text-[10px] font-heading tracking-[0.2em] uppercase text-accent">
                        Clinical Result · Skin Tags
                      </span>
                      <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.12em] text-foreground">
                        Skin Tags Removal
                      </p>
                    </div>
                  </div>
                  <div className="w-full max-w-sm mx-auto sm:mx-0">
                    <InstagramEmbed
                      url="https://www.instagram.com/p/Cu2DYFtJTPP/"
                      title="Skin Tags & Warts Removal"
                      caption="Clinical evaluation and radiofrequency ablation for safe, scar-free clearance of skin tags and warts."
                    />
                  </div>
                </div>
              </div>

              {/* Keratosis Pilaris (Strawberry Skin) */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Keratosis Pilaris (&apos;Strawberry Skin&apos;)
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Keratosis Pilaris (KP), commonly referred to as &apos;strawberry skin&apos; or chicken skin, is a harmless follicular condition where excess keratin accumulates within hair follicles, forming tiny, rough, sandpapery bumps predominantly on the upper arms, thighs, and buttocks. Scrubbing with harsh physical loofahs causes micro-tears, hyperpigmentation, and worsens roughness. At SK|MD, we design gentle keratolytic regimens (combining AHA/BHA lotions and concentrated urea humectants) paired with in-clinic chemical peeling and laser hair reduction to smooth follicles and keep skin clear.
                </p>
                <div className="pt-2 max-w-sm mx-auto sm:mx-0">
                  <InstagramEmbed
                    url="https://www.instagram.com/reel/CtZVMqgofqU/"
                    title="Strawberry Skin (Keratosis Pilaris) Product Guide"
                    caption="Non-sponsored lotion recommendations and in-clinic treatments like chemical peels and laser hair removal for lasting relief."
                  />
                </div>
              </div>

              {/* Genital & Intimate Skin Pigmentation */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Genital &amp; Intimate Skin Pigmentation
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Hyperpigmentation in the genital, groin, and inner thigh area is a natural physiological occurrence influenced by hormonal variations, friction from movement and clothing, and genetically higher baseline melanocyte density in flexural folds. Commercial bleaching creams often contain harsh steroids or bleaches that cause chemical burns and rebound darkening. At SK|MD, Dr. Shrea Kapoor provides safe, evidence-based dermatological management using non-irritating tyrosinase inhibitors, barrier protection, and gentle in-clinic peels suited for delicate intimate skin.
                </p>
                <div className="pt-2 max-w-sm mx-auto sm:mx-0">
                  <InstagramEmbed
                    url="https://www.instagram.com/reel/CsByRVII7Za/"
                    title="FAQ About Genital Skin & Pigmentation"
                    caption="Why intimate skin is naturally darker, how friction plays a role, and safe dermatological advice with Dr. Shrea."
                  />
                </div>
              </div>

              {/* Milia */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Milia
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Milia are tiny, pearly-white or yellowish subepidermal cysts that form when keratinized dead skin cells become trapped beneath the epidermis. Most commonly found across the delicate periocular area, upper cheeks, and nose, milia are often mistakenly treated like whitehead acne. However, because they lack a natural pore opening, squeezing or picking at them at home causes trauma and scarring without expelling the cyst. Our dermatologists perform meticulous, sterile micro-deroofing with ultra-fine instruments and specialized chemical exfoliation to release trapped keratin and restore a clear, smooth skin texture.
                </p>
              </div>

              {/* Sun spots, freckles */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Sun Spots &amp; Freckles
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Sun spots (solar lentigines) and freckles (ephelides) are flat, localized hyperpigmented spots that arise from cumulative ultraviolet (UV) radiation exposure interacting with individual genetic melanin tendencies. While freckles often fluctuate with seasonal sunlight, solar lentigines are permanent, defined dark patches that gradually accumulate on sun-exposed zones like the face, shoulders, and hands, contributing to premature skin aging. We offer customized medical-grade chemical peels, prescriptive tyrosinase-inhibiting regimens, and targeted exfoliation treatments to safely fade excess melanin and restore a bright, luminous, and uniform complexion.
                </p>
              </div>

              {/* Mole */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Moles
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Moles (melanocytic nevi) are common skin lesions formed by clusters of pigment-producing cells that can range from flat brown spots to raised, flesh-toned, or pigmented nodules. Prior to any aesthetic intervention, Dr. Shrea Kapoor conducts a thorough clinical and dermatoscopic evaluation to confirm that the lesion is entirely benign according to standard ABCDE diagnostic criteria. For benign moles that catch on clothing, shave irregularly, or cause cosmetic concern, we provide minimally invasive radiofrequency excision or precision shave removal designed to deliver superior aesthetic healing with minimal scar visibility.
                </p>
                <div className="pt-2 max-w-sm mx-auto sm:mx-0">
                  <InstagramEmbed
                    url="https://www.instagram.com/reel/DeT_c7Nuo17/"
                    title="Moles: Clinical Evaluation & Removal"
                    caption="Dr. Shrea Kapoor explains dermatoscopic mole evaluation and minimally invasive removal options."
                  />
                </div>
              </div>

              {/* Keloid */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Keloids
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Keloids are thick, raised, fibroproliferative scars that extend significantly beyond the boundaries of an original skin injury, such as ear piercings, surgical incisions, acne lesions, or minor trauma. Driven by an exaggerated wound-healing response, the body continuously produces excessive dense collagen bundles, resulting in firm, rubbery, often itchy or tender nodules. Because surgical cutting alone often causes keloids to grow back larger, our clinical approach combines targeted intralesional micro-injections, cryotherapy, and silicone-based barrier compression therapy to systematically flatten the scar tissue, relieve chronic irritation, and prevent recurrence.
                </p>
              </div>

              {/* Molluscum */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Molluscum Contagiosum
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Molluscum Contagiosum is a viral skin condition caused by a poxvirus, presenting as small, firm, dome-shaped papules with a characteristic dimpled or umbilicated center containing an active viral curd. Due to its contagious nature, lesions easily spread across adjacent skin areas through friction or scratching (autoinoculation), and can transmit to family members via skin contact or shared towels. At SK|MD, we provide gentle, sterile in-clinic clearance, utilizing precision topical chemical cautery, targeted cryotherapy, or delicate micro-curettage under topical numbing cream to ensure complete viral eradication without unnecessary discomfort.
                </p>
              </div>

              {/* PCOS */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  PCOS Skin &amp; Hormonal Concerns
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Polycystic Ovary Syndrome (PCOS) frequently presents first through visible skin and hair changes driven by elevated androgen levels and insulin resistance. Common signs include stubborn cystic acne along the jawline and chin, excess facial or body hair (hirsutism), velvety dark patches along the neck and underarms (acanthosis nigricans), and progressive scalp hair thinning. At SK|MD, Dr. Shrea Kapoor addresses both the outward dermatological symptoms and their metabolic triggers through targeted medical acne care, calibrated laser hair reduction, gentle pigment peels, and coordinated systemic guidance.
                </p>
              </div>

              {/* Menopause Dry Skin & Brittle Hair */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Menopause: Dry Skin &amp; Brittle Hair
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  During perimenopause and menopause, declining estrogen levels sharply reduce natural sebum, ceramide, and collagen production. This shift leaves the skin noticeably drier, thinner, and more reactive, while hair often becomes brittle, coarse, and prone to breakage or diffuse thinning. Our clinical approach focuses on barrier-first lipid restoration, deep hydration through skin boosters and bio-remodeling therapies, and targeted follicular nourishment to keep skin supple and hair resilient through every stage of transition.
                </p>
              </div>

              {/* Cracked Feet */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-3">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Cracked Heels &amp; Feet
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Cracked heels (heel fissures) occur when thickened, dehydrated callus skin along the sole splits under weight-bearing pressure. Left untreated, deep fissures can bleed, ache while walking, and allow bacterial or fungal infections to enter, while stubborn scaling can sometimes mimic fungal infections or palmoplantar psoriasis. We evaluate the underlying cause clinically and combine gentle callosity debridement, prescription keratolytic creams (buffered urea and salicylic formulations), and intensive barrier-sealing protocols to restore smooth, pain-free feet.
                </p>
              </div>

              {/* Ingrown Toenails */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Ingrown Toenails
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  An ingrown toenail (onychocryptosis) develops when the sharp edge of the nail plate grows into the surrounding skin fold, causing localized throbbing pain, swelling, redness, and recurrent secondary infection or granulation tissue. Often triggered by tight footwear, curved nail anatomy, or rounded nail trimming, chronic cases require more than temporary soaking. At SK|MD, we provide gentle, sterile minor procedures under local anesthesia (including partial nail border correction and targeted matricectomy) alongside infection care and nail-trimming guidance to prevent painful recurrences.
                </p>
                <div className="pt-2 max-w-sm mx-auto sm:mx-0">
                  <InstagramEmbed
                    url="https://www.instagram.com/p/C14r7vyoTea/"
                    title="Ingrown Toenails: Causes & Clinical Care"
                    caption="Dr. Shrea Kapoor explains why ingrown toenails happen, proper nail trimming habits, and safe dermatological treatment."
                  />
                </div>
              </div>

              {/* Laser Hair Reduction */}
              <div className="p-5 sm:p-6 md:p-8 bg-white rounded-lg border border-accent/15 shadow-sm space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-light text-foreground flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent shrink-0" />
                  Laser Hair Reduction
                </h3>
                <p className="text-foreground/80 font-light leading-relaxed">
                  Unwanted coarse facial, chin, neck, or body hair — often exacerbated by genetics, hormonal fluctuations, or PCOS — can cause persistent razor bumps, ingrown hairs, and post-inflammatory darkening from frequent waxing or threading. At SK|MD, we perform dermatologist-supervised diode and triple-wavelength laser hair reduction calibrated safely for Indian skin tones, selectively targeting hair follicles at the root for progressive, smooth, and long-lasting reduction without irritation or scarring.
                </p>
                <div className="pt-2">
                  <div className="flex flex-col w-full max-w-sm mx-auto sm:mx-0 bg-white/70 border border-accent/15 rounded-3xl p-2.5 sm:p-3 shadow-sm">
                    <div className="p-1.5 sm:p-2 rounded-[1.25rem] bg-accent w-full shadow-inner">
                      <Compare
                        firstImage="/Results/Hair/Laser Hair Chin Neck Before.png"
                        secondImage="/Results/Hair/Laser Hair Chin Neck After.png"
                        firstImageClassName="object-cover object-center"
                        secondImageClassname="object-cover object-center"
                        showLabels
                        className="w-full aspect-[4/5] h-auto rounded-2xl"
                        slideMode="hover"
                      />
                    </div>
                    <div className="px-2 pt-3 pb-1 flex flex-col gap-1">
                      <span className="text-[10px] font-heading tracking-[0.2em] uppercase text-accent">
                        Clinical Result · Laser
                      </span>
                      <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.12em] text-foreground">
                        Laser Hair Reduction Chin and Neck
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
        approach={
          <div className="space-y-4">
            <p>Our clinical approach to common skin lesions and growths is rooted in diagnostic accuracy and tissue-sparing precision. Every treatment begins with a thorough dermatoscopic examination to verify the lesion's benign pathology before recommending removal.</p>
            <p>We select the least invasive, cosmetically superior modality suited to each specific lesion, leveraging advanced Radiofrequency (RF) ablation, cryotherapy, sterile micro-deroofing, or intralesional medical therapies. These tools enable pinpoint vaporization or extraction while protecting surrounding healthy skin.</p>
            <p>To ensure optimal aesthetic outcomes, all procedures are performed under local numbing with structured, easy-to-follow post-procedure wound care protocols for seamless, scar-free healing.</p>
          </div>
        }
        symptoms={[
          "Unwanted skin tags or moles catching on jewelry, collars, or clothing?",
          "Painful corns on the feet, cracked heels, or recurring ingrown toenails?",
          "Spreading warts on the hands, or clustered dimpled bumps (molluscum)?",
          "Tiny, stubborn milia bumps under the eyes or across the cheeks?",
          "PCOS-related jawline acne, excess facial hair, or dark neck/underarm patches?",
          "Menopause-associated skin dryness, sensitivity, or brittle, thinning hair?"
        ]}
        treatments={[
          "Corn & callosity removal",
          "Wart removal (RF or cautery)",
          "Skin tag removal",
          "Milia removal",
          "Mole removal by laser",
          "Keloid treatment",
          "Molluscum removal",
          "Sun spot and freckle treatment",
          "Bikini, underarm pigmentation care",
          "PCOS hormonal skin & hair care",
          "Laser hair reduction (chin, neck & body)",
          "Menopause barrier & hair repair",
          "Cracked heel & ingrown toenail care"
        ]}
        faqs={[
          {
            question: "How are skin tags and warts safely removed by a dermatologist?",
            answer: "Dermatologists remove benign lesions using advanced minor surgical techniques including radiofrequency (RF) ablation, electrocautery, or cryotherapy, which vaporize or excise the growth precisely with minimal bleeding and rapid healing."
          },
          {
            question: "Does removing a skin tag or wart cause more to grow back?",
            answer: "No. Removing a skin tag or wart does not trigger new growths. However, because warts are caused by the Human Papillomavirus (HPV) and skin tags are linked to friction and insulin resistance, new lesions may develop nearby if systemic risk factors persist."
          },
          {
            question: "Is professional wart removal painful?",
            answer: "The procedure is virtually painless because we administer local anesthesia or potent topical numbing prior to treatment, ensuring complete patient comfort throughout the ablation."
          },
          {
            question: "Will there be a visible scar after removing a facial wart or mole?",
            answer: "When performed with high-precision radiofrequency ablation, thermal damage to adjacent healthy tissue is minimized, allowing the spot to heal cleanly with little to no visible mark."
          },
          {
            question: "Can I use home remedies or thread to remove skin tags myself?",
            answer: "DIY removal methods carry severe risks of secondary bacterial infection, profuse bleeding, incomplete excision, and permanent scarring. All skin lesions should first be inspected by a dermatologist to rule out atypical growths before removal."
          }
        ]}
      />
      <Footer />
    </>
  );
}
