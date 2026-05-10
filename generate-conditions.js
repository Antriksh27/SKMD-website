const fs = require('fs');
const path = require('path');

const generateSchema = (condition, url, description, categoryName) => {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": `${condition} Treatment in Mumbai | SK|MD Clinic`,
    "description": description,
    "url": url,
    "about": {
      "@type": "MedicalCondition",
      "name": condition
    },
    "author": {
      "@type": "Physician",
      "name": "Dr. Shrea Kapoor"
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.skmdclinic.com" },
        { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://www.skmdclinic.com/services" },
        { "@type": "ListItem", "position": 3, "name": categoryName, "item": `https://www.skmdclinic.com/services/${categoryName.toLowerCase().replace(' & ', '-')}` },
        { "@type": "ListItem", "position": 4, "name": condition, "item": url }
      ]
    }
  };
};

const pagesData = [
  // SKIN
  {
    path: "skin/acne",
    condition: "Acne",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Acne Treatment in Mumbai | Dr. Shrea Kapoor – SK|MD Clinic",
    metaDescription: "Expert acne treatment in Juhu, Mumbai. Dr. Shrea Kapoor treats chronic acne with a root-cause medical approach — no quick fixes, long-term clear skin.",
    whatIsIt: "Acne is a chronic inflammatory skin condition affecting the hair follicles and sebaceous glands. It ranges from comedones (blackheads and whiteheads) to nodular and cystic acne. At SK|MD, acne is never just a topical problem — hormonal patterns, dietary factors, stress triggers, and the gut-skin axis are all evaluated.",
    symptoms: ["Persistent breakouts", "Cystic or nodular acne", "Acne that flares with stress or hormonal changes", "Post-acne dark marks", "Acne that didn't respond to earlier treatments"],
    approach: "Comprehensive clinical assessment including hormonal evaluation. Psychodermatological screening for stress and anxiety patterns. Personalised prescription regimen — topical, oral, or combination. No unnecessary treatments. Honest, evidence-based guidance.",
    treatments: ["Prescription topicals and orals (including isotretinoin where appropriate)", "Chemical peels", "LED phototherapy", "Lifestyle and nutritional guidance", "Stress management integration"]
  },
  {
    path: "skin/acne-scars",
    condition: "Acne Scars",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Acne Scar Treatment Mumbai | Laser & Microneedling | SK|MD Clinic",
    metaDescription: "Advanced acne scar treatment in Juhu, Mumbai. Laser resurfacing, microneedling, and collagen induction therapy by Dr. Shrea Kapoor, MD Dermatologist.",
    whatIsIt: "Acne scars represent structural collagen loss caused by inflammatory acne. They are classified as atrophic (ice pick, boxcar, rolling), hypertrophic, or post-inflammatory hyperpigmentation. Treatment requires accurate typing before any intervention.",
    symptoms: ["Pitted or depressed scars", "Raised or thickened scars", "Dark marks remaining after acne", "Uneven skin texture"],
    approach: "We use a multi-modality approach because no single device treats all types of acne scars. After accurate typing, we combine fractional resurfacing with collagen induction for optimal, natural structural recovery.",
    treatments: ["Fractional laser resurfacing", "Microneedling with radiofrequency", "Chemical peels", "PRP (platelet-rich plasma)", "Dermal fillers for deep atrophic scars", "Combination protocols"]
  },
  {
    path: "skin/pigmentation",
    condition: "Pigmentation",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Pigmentation & Melasma Treatment Mumbai | SK|MD Clinic | Dr. Shrea Kapoor",
    metaDescription: "Expert pigmentation and melasma treatment in Juhu, Mumbai. Root-cause diagnosis with laser, peels, and medical management by Dr. Shrea Kapoor.",
    whatIsIt: "Pigmentation disorders including melasma, post-inflammatory hyperpigmentation, and sun spots result from dysregulated melanin production. Triggers include sun exposure, hormonal changes, medications, and inflammation. At SK|MD, pigmentation is always traced to its source before treatment.",
    symptoms: ["Patchy brown or grey discolouration", "Dark spots after acne or injury", "Uneven skin tone", "Darkening around mouth, cheeks, or forehead"],
    approach: "Pigmentation cannot just be 'bleached' away. We identify the trigger, stabilise the melanocyte activity, clear the existing pigment using advanced medical lasers or peels, and establish a strict maintenance routine.",
    treatments: ["Medical-grade peels", "Laser toning", "Prescription depigmenting agents", "SPF and photoprotection protocols", "Hormonal evaluation where relevant"]
  },
  {
    path: "skin/dark-circles",
    condition: "Dark Circles",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Dark Circles Treatment Mumbai | Under-Eye Care | SK|MD Clinic",
    metaDescription: "Precise dark circle treatment in Juhu, Mumbai. Vascular, pigmented, and structural causes diagnosed and treated by Dr. Shrea Kapoor, MD Dermatologist.",
    whatIsIt: "Dark circles are multifactorial. They can be vascular (visible blood vessels), pigmented (excess melanin), or structural (tear trough hollowing). Accurate diagnosis before treatment is essential — the wrong treatment for the wrong cause makes dark circles worse.",
    symptoms: ["Persistent dark discolouration under eyes", "Hollow or sunken under-eye area", "Puffiness combined with darkness", "Dark circles worsening with stress or poor sleep"],
    approach: "We first diagnose the exact cause (or combination of causes) of your dark circles. Only then do we recommend targeted medical or aesthetic interventions, bypassing generic eye creams that rarely work.",
    treatments: ["Vascular laser", "Pigmentation peels and topicals", "Under-eye filler for structural hollowing", "Lifestyle and nutrition guidance"]
  },
  {
    path: "skin/skin-tags-warts",
    condition: "Skin Tags & Warts",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Skin Tag & Wart Removal Mumbai | Safe Dermatologist Removal | SK|MD",
    metaDescription: "Safe, precise removal of skin tags, warts, and benign growths in Juhu, Mumbai by Dr. Shrea Kapoor. Accurate diagnosis before any procedure.",
    whatIsIt: "Skin tags and warts are benign skin growths but require accurate diagnosis before removal. Skin tags (acrochordons) are soft, flesh-coloured growths in skin folds. Warts are caused by HPV and require specific treatment. Moles require evaluation before any intervention.",
    symptoms: ["Flesh-coloured hanging growths (tags)", "Rough, hard bumps (warts)", "Growths that catch on clothing", "Multiple small lesions appearing suddenly"],
    approach: "Clinical diagnosis is mandatory before any destructive procedure to ensure the lesion is completely benign. We then use minimally invasive techniques to ensure cosmetically elegant removal with rapid healing.",
    treatments: ["Radiofrequency ablation", "Cryotherapy", "Laser removal", "Electrocautery — all under sterile conditions with minimal downtime"]
  },
  {
    path: "skin/open-pores",
    condition: "Open Pores",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Open Pores Treatment Mumbai | Pore Minimising Treatments | SK|MD Clinic",
    metaDescription: "Effective open pore treatment in Juhu, Mumbai. Laser, peels, and collagen-stimulating protocols by Dr. Shrea Kapoor to minimise pores and refine skin texture.",
    whatIsIt: "Enlarged or visible pores are caused by excess sebum production, loss of skin elasticity, and collagen decline. They are most prominent on the nose, cheeks, and forehead. They cannot be permanently 'closed' but can be significantly minimised with the right protocols.",
    symptoms: ["Visible indentations on cheeks and nose", "Excessive oiliness or sebum production", "Skin losing firmness causing pores to stretch", "Recurrent blackheads"],
    approach: "We combine sebum-regulating medical therapy with collagen-stimulating procedures. By tightening the skin structure around the pore and reducing the oil flow, we achieve a refined, smoother skin surface.",
    treatments: ["Fractional laser", "Chemical peels (salicylic, glycolic)", "Retinoid-based regimens", "Radiofrequency microneedling", "Sebum-regulating medical therapy"]
  },
  {
    path: "skin/skin-tightening",
    condition: "Skin Tightening",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Skin Tightening & Lifting Mumbai | Non-Invasive Treatments | SK|MD",
    metaDescription: "Non-invasive skin tightening and lifting treatments in Juhu, Mumbai by Dr. Shrea Kapoor. Collagen stimulation, HIFU, and radiofrequency for natural facial lifting.",
    whatIsIt: "With age, collagen and elastin fibres in the skin break down, causing skin to lose firmness and begin to sag. Skin tightening treatments stimulate new collagen production and restore structural support without surgery.",
    symptoms: ["Mild to moderate skin laxity", "Softening of the jawline", "Drooping cheeks or jowls", "Loss of facial contour"],
    approach: "We believe in regenerative lifting. By using energy-based devices and bio-stimulators, we encourage your own body to produce fresh collagen, resulting in a natural, lifted, and refreshed appearance.",
    treatments: ["HIFU (High-Intensity Focused Ultrasound)", "Radiofrequency skin tightening", "Thread lifts (where indicated)", "Collagen-stimulating injectables", "Regenerative protocols"]
  },
  {
    path: "skin/skin-ageing",
    condition: "Skin Ageing",
    category: "Skin",
    categorySlug: "skin",
    metaTitle: "Skin Ageing & Anti-Ageing Treatments Mumbai | SK|MD Clinic",
    metaDescription: "Preventive and regenerative skin ageing treatments in Juhu, Mumbai. Dr. Shrea Kapoor takes a science-backed approach to healthy, graceful skin ageing.",
    whatIsIt: "Healthy skin ageing is about maintaining skin resilience, not reversing time. The SK|MD approach to ageing focuses on collagen preservation, barrier strengthening, and evidence-based regenerative protocols — starting earlier rather than correcting later.",
    symptoms: ["Fine lines and dynamic wrinkles", "Loss of volume or plumpness", "Dull, sluggish skin turnover", "Increased dryness and sensitivity"],
    approach: "We practice 'Pro-Ageing' dermatology. The goal is elegant, healthy skin at any decade. We rely on scientifically proven actives and structural support to keep the skin functioning optimally.",
    treatments: ["Preventive retinoid and antioxidant protocols", "Collagen-stimulating laser treatments", "PRP and growth factor therapies", "Medical-grade skincare regimens", "Nutritional and lifestyle optimisation"]
  },

  // HAIR
  {
    path: "hair/hair-loss",
    condition: "Hair Loss",
    category: "Hair",
    categorySlug: "hair",
    metaTitle: "Hair Loss Treatment Mumbai | PRP & Medical Hair Restoration | SK|MD",
    metaDescription: "Expert hair loss treatment in Juhu, Mumbai. Androgenetic alopecia, stress-related hair fall, and hormonal hair loss treated by Dr. Shrea Kapoor with PRP and medical therapy.",
    whatIsIt: "Hair loss (alopecia) is one of the most emotionally distressing conditions seen at SK|MD. Causes include androgenetic alopecia (pattern hair loss), telogen effluvium (stress-related shedding), hormonal imbalances, nutritional deficiencies, and autoimmune conditions. Dermatologist diagnosis with trichoscopy is essential before starting treatment.",
    symptoms: ["Increased hair fall during washing or brushing", "Widening parting or visible scalp", "Receding hairline", "Hair shedding after illness, pregnancy, or stress"],
    approach: "We never prescribe generic hair supplements without a diagnosis. We perform trichoscopy to assess the follicle, order specific blood panels to check for internal deficiencies, and formulate a targeted recovery plan.",
    treatments: ["PRP (Platelet-Rich Plasma) therapy", "Growth factor therapy", "Mesotherapy", "Microneedling for scalp", "Medical prescription (topical and oral)", "Nutritional and hormonal assessment"]
  },
  {
    path: "hair/dandruff",
    condition: "Dandruff & Scalp",
    category: "Hair",
    categorySlug: "hair",
    metaTitle: "Dandruff & Scalp Treatment Mumbai | Seborrhoeic Dermatitis | SK|MD",
    metaDescription: "Medical treatment for dandruff and scalp conditions in Juhu, Mumbai. Dr. Shrea Kapoor treats seborrhoeic dermatitis and inflammatory scalp disorders at root cause.",
    whatIsIt: "Dandruff (seborrhoeic dermatitis) is an inflammatory scalp condition driven by yeast overgrowth, excess sebum, and immune response. It causes flaking, itching, and scalp redness. Untreated, it contributes to hair fall.",
    symptoms: ["Flaky, itchy scalp", "Red or inflamed patches", "Greasy scales", "Shedding associated with itching"],
    approach: "We treat the scalp as an extension of your facial skin. We focus on reducing inflammation, regulating the microbiome, and restoring the scalp barrier so healthy hair can grow.",
    treatments: ["Medicated shampoo protocols", "Topical anti-inflammatory treatments", "Scalp serums and in-clinic treatments", "Dietary and lifestyle guidance"]
  },
  {
    path: "hair/damaged-hair",
    condition: "Damaged Hair",
    category: "Hair",
    categorySlug: "hair",
    metaTitle: "Damaged Hair Treatment Mumbai | Hair Recovery | SK|MD Clinic",
    metaDescription: "Treatment for damaged, thinning, and brittle hair in Juhu, Mumbai. Dr. Shrea Kapoor addresses post-illness, post-stress, and hormonally damaged hair with targeted recovery protocols.",
    whatIsIt: "Hair damage following periods of physical or psychological stress (illness, surgery, emotional trauma, childbirth) is medically known as telogen effluvium. Hair enters a resting phase and sheds excessively. Treatment focuses on triggering the recovery phase and restoring follicular health.",
    symptoms: ["Sudden, diffuse shedding", "Hair breaking easily", "Loss of volume", "Dull, brittle texture"],
    approach: "We address the underlying stressor or deficiency while simultaneously delivering growth factors directly to the follicle to kickstart the anagen (growth) phase rapidly.",
    treatments: ["Growth factor therapy", "Mesotherapy", "PRP", "Nutritional supplementation protocols", "Scalp health optimisation"]
  },

  // MIND-BODY
  {
    path: "mind-body/psoriasis",
    condition: "Psoriasis",
    category: "Mind & Body",
    categorySlug: "mind-body",
    metaTitle: "Psoriasis Treatment Mumbai | Mind-Skin Approach | SK|MD Clinic",
    metaDescription: "Expert psoriasis management in Juhu, Mumbai. Dr. Shrea Kapoor addresses stress triggers, immune dysregulation, and long-term stability using psychodermatology.",
    whatIsIt: "Psoriasis is a chronic immune-mediated inflammatory skin condition characterised by thick, scaly plaques. Stress is one of its most significant triggers and perpetuators. At SK|MD, management addresses both the inflammatory pathway and the psychological dimension.",
    symptoms: ["Red, scaly, thickened plaques", "Itching or burning skin", "Flares during high stress", "Joint pain (in some cases)"],
    approach: "A purely clinical approach to psoriasis often leads to relapse. We integrate medical clearance of plaques with psychodermatological tools to downregulate the stress-immune response, achieving longer remissions.",
    treatments: ["Prescription topicals (corticosteroids, vitamin D analogues)", "Systemic therapy where needed", "Phototherapy", "Stress regulation and mind-skin practices", "Relapse prevention planning"]
  },
  {
    path: "mind-body/eczema",
    condition: "Eczema",
    category: "Mind & Body",
    categorySlug: "mind-body",
    metaTitle: "Eczema Treatment Mumbai | Atopic Dermatitis | SK|MD Clinic",
    metaDescription: "Medical eczema treatment in Juhu, Mumbai. Dr. Shrea Kapoor treats atopic dermatitis with barrier repair, stress management, and long-term stability protocols.",
    whatIsIt: "Eczema (atopic dermatitis) is a chronic inflammatory condition causing dry, itchy, inflamed skin. Stress dramatically worsens flares by disrupting the skin barrier and increasing inflammation. The SK|MD approach addresses barrier function alongside triggers.",
    symptoms: ["Intense itching", "Dry, cracked, red skin", "Flares linked to emotional or environmental stress", "Poor sleep due to itching"],
    approach: "We focus on repairing the compromised skin barrier medically, while simultaneously addressing the anxiety and stress that often drive the 'itch-scratch' cycle.",
    treatments: ["Prescription emollients and barrier repair", "Topical and systemic anti-inflammatories", "Trigger identification", "Psychodermatological stress management", "Long-term maintenance planning"]
  },
  {
    path: "mind-body/vitiligo",
    condition: "Vitiligo",
    category: "Mind & Body",
    categorySlug: "mind-body",
    metaTitle: "Vitiligo Treatment Mumbai | Inside-Out Approach | SK|MD Clinic",
    metaDescription: "Compassionate vitiligo treatment in Juhu, Mumbai. Dr. Shrea Kapoor combines medical dermatology with psychological support for whole-person care.",
    whatIsIt: "Vitiligo causes loss of skin pigment in patches due to destruction of melanocytes. It is an autoimmune condition often exacerbated by stress. Beyond the clinical dimension, vitiligo deeply affects self-confidence and identity — the psychodermatological component of treatment is essential.",
    symptoms: ["Loss of pigment on skin", "Premature greying of hair", "Patches expanding during stressful periods", "Significant emotional distress"],
    approach: "We provide comprehensive, compassionate care. Medical treatments aim to halt progression and encourage repigmentation, while psychological support helps patients navigate the profound emotional impact of the condition.",
    treatments: ["Phototherapy (NB-UVB)", "Topical immunomodulators", "Systemic treatment (in selected cases)", "Psychodermatological counselling and support"]
  },
  {
    path: "mind-body/urticaria",
    condition: "Urticaria",
    category: "Mind & Body",
    categorySlug: "mind-body",
    metaTitle: "Urticaria Treatment Mumbai | Chronic Hives | SK|MD Clinic",
    metaDescription: "Expert urticaria treatment in Juhu, Mumbai. Dr. Shrea Kapoor identifies stress and immune triggers behind chronic hives for lasting relief.",
    whatIsIt: "Urticaria (hives) causes intensely itchy, raised welts that can appear anywhere on the body. Chronic urticaria lasts more than 6 weeks and is frequently stress-triggered or worsened. Identifying the trigger — immune, physical, or psychological — is the first step to management.",
    symptoms: ["Raised, itchy welts that appear and fade", "Flares linked to anxiety or overwhelm", "Swelling of lips or eyes (angioedema)", "Disrupted sleep"],
    approach: "We work to stabilise the mast cells medically while identifying the exact emotional or physical triggers. Chronic hives are a classic mind-body condition that responds well to dual management.",
    treatments: ["Antihistamine protocols", "Immunomodulatory therapy", "Trigger identification and avoidance", "Stress management integration"]
  },
  {
    path: "mind-body/skin-picking",
    condition: "Skin Picking",
    category: "Mind & Body",
    categorySlug: "mind-body",
    metaTitle: "Skin Picking (Excoriation) Treatment Mumbai | SK|MD Clinic",
    metaDescription: "Compassionate treatment for skin picking disorder in Juhu, Mumbai. Dr. Shrea Kapoor combines dermatology and psychodermatology for lasting recovery.",
    whatIsIt: "Skin picking disorder (excoriation disorder) is a body-focused repetitive behaviour causing skin damage, infection, and significant distress. It sits at the intersection of dermatology and psychiatry. The SK|MD approach addresses both the skin damage and the behavioural pattern.",
    symptoms: ["Recurrent picking resulting in lesions", "Repeated attempts to stop", "Picking triggered by anxiety or boredom", "Significant distress or impairment"],
    approach: "Shame often surrounds this condition. We provide a non-judgmental space, treating the physical wounds medically while using psychodermatological techniques to address the habit loop.",
    treatments: ["Wound care and infection management", "Psychodermatological evaluation", "Habit reversal strategies", "Referral for CBT or psychological support where needed"]
  },
  {
    path: "mind-body/menopause-skin",
    condition: "Menopause & Skin",
    category: "Mind & Body",
    categorySlug: "mind-body",
    metaTitle: "Menopause Skin & Hair Treatment Mumbai | Hormonal Dermatology | SK|MD",
    metaDescription: "Expert dermatological care for menopause-related skin and hair changes in Mumbai. Dr. Shrea Kapoor addresses dullness, hair fall, and hormonal skin shifts.",
    whatIsIt: "Menopause brings significant hormonal shifts that affect the skin and hair — reduced oestrogen leads to collagen loss, dryness, dullness, and increased sensitivity. Hair fall, changes in body composition, and skin laxity are common. These changes deserve specialist dermatological attention.",
    symptoms: ["Sudden dryness and sensitivity", "Accelerated volume loss or sagging", "Thinning hair or widening parting", "Loss of 'glow' or radiance"],
    approach: "We support women through this transition by replacing what the skin is losing hormonally. We use bio-stimulators, deep hydration, and specific topicals to keep the skin matrix strong.",
    treatments: ["Skin barrier restoration", "Collagen-stimulating treatments", "Hair restoration protocols", "Hormonal skin management strategies", "Lifestyle and nutritional guidance"]
  }
];

const basePath = path.join(__dirname, 'src', 'app', 'services');

pagesData.forEach(page => {
  const dirPath = path.join(basePath, page.path);
  fs.mkdirSync(dirPath, { recursive: true });

  const schema = generateSchema(
    page.condition, 
    `https://www.skmdclinic.com/services/${page.path}`, 
    page.metaDescription, 
    page.category
  );

  const content = `import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: '${page.metaTitle.replace(/'/g, "\\'")}',
  description: '${page.metaDescription.replace(/'/g, "\\'")}',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/${page.path}',
  },
};

const schema = ${JSON.stringify(schema, null, 2)};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="${page.condition}"
        category="${page.category}"
        categorySlug="${page.categorySlug}"
        description="${page.whatIsIt.replace(/'/g, "\\'")}"
        approach="${page.approach.replace(/'/g, "\\'")}"
        symptoms={${JSON.stringify(page.symptoms)}}
        treatments={${JSON.stringify(page.treatments)}}
      />
      {/* Note: ConditionPageLayout already includes BookingCTA. And we just need to add Footer. Wait, does ConditionPageLayout include Footer? No. */}
      {/* We need Footer at the end of the page, but let's just make sure it's not nested inside a main tag twice. ConditionPageLayout returns a main tag. */}
      {/* We can just add Footer inside the layout or here. Actually, we'll just put Footer here. Oh wait, ConditionPageLayout returns a main tag, so placing Footer outside is fine, but Navbar1 should probably be outside too. We'll put it here. */}
    </>
  );
}
`;

  // Actually, since ConditionPageLayout returns <main>, we should probably just include Navbar and Footer in ConditionPageLayout.
  // Wait, let's look at ConditionPageLayout: it returns `<main><PageHero/><div/><BookingCTA/></main>`. 
  // It's totally fine to do `<Navbar1/><ConditionPageLayout/><Footer/>` but wrapped in a React Fragment.

  const fileContent = `import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: '${page.metaTitle.replace(/'/g, "\\'")}',
  description: '${page.metaDescription.replace(/'/g, "\\'")}',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/${page.path}',
  },
};

const schema = ${JSON.stringify(schema, null, 2)};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Navbar1 />
      <ConditionPageLayout
        condition="${page.condition}"
        category="${page.category}"
        categorySlug="${page.categorySlug}"
        description="${page.whatIsIt.replace(/'/g, "\\'")}"
        approach="${page.approach.replace(/'/g, "\\'")}"
        symptoms={${JSON.stringify(page.symptoms)}}
        treatments={${JSON.stringify(page.treatments)}}
      />
      <Footer />
    </>
  );
}
`;

  fs.writeFileSync(path.join(dirPath, 'page.tsx'), fileContent);
});

console.log('Generated all 17 condition pages.');
