import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Psoriasis Treatment in Mumbai | Medical Management | SK|MD',
  description: 'Compassionate, evidence-based psoriasis treatment in Mumbai. SK|MD offers holistic management to reduce plaques and systemic inflammation.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/psoriasis',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Psoriasis Treatment in Mumbai | Medical Management | SK|MD",
  "description": "Compassionate, evidence-based psoriasis treatment in Mumbai. SK|MD offers holistic management to reduce plaques and systemic inflammation.",
  "url": "https://www.skmdclinic.com/services/mind-body/psoriasis",
  "about": {
    "@type": "MedicalCondition",
    "name": "Psoriasis"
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
        "name": "Mind & Body",
        "item": "https://www.skmdclinic.com/services/mind-body"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Psoriasis",
        "item": "https://www.skmdclinic.com/services/mind-body/psoriasis"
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
        condition="Psoriasis"
        category="Mind & Body"
        categorySlug="mind-body"
        heroTitle="Advanced Management for Psoriasis"
        heroSubtitle="Clear plaques and calm systemic inflammation with a holistic, dermatologist-led treatment plan."
        description={
          <div className="space-y-4">
            
      <p>Psoriasis is a chronic, deeply complex autoimmune disease. In a healthy immune system, skin cells turn over and shed every 28 to 30 days. In a patient with psoriasis, a hyperactive immune response mistakenly attacks healthy skin cells, forcing them to multiply at an abnormally rapid rate—turning over in just 3 to 4 days.</p>
      <p>Because these excess cells cannot shed fast enough, they pile up on the surface of the skin, resulting in thick, raised, intensely red plaques covered in silvery-white scales. These plaques are often painful, prone to cracking and bleeding, and can be severely itchy. Crucially, psoriasis is a systemic condition; the inflammation is not just on the skin, but circulating throughout the entire body, occasionally affecting the joints (psoriatic arthritis).</p>
      <p>At SK|MD, we understand the immense physical discomfort and heavy emotional toll psoriasis takes. The visible nature of the plaques often leads to social stigma and profound stress—which, in turn, acts as a primary trigger for further flare-ups. We utilize a highly compassionate, evidence-based approach to clear your skin and improve your overall quality of life.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our management of psoriasis is highly personalized, depending heavily on the severity of the plaques and the extent of body surface area involved. We begin with a thorough clinical evaluation to assess the impact of the condition on both your physical and mental health.</p>
      <p>For mild to moderate cases, we design customized regimens utilizing advanced prescription topicals (such as Vitamin D analogues and targeted corticosteroids) to slow rapid cell growth and aggressively reduce localized inflammation.</p>
      <p>For more severe or systemic cases, we provide comprehensive medical management, which may include oral immunosuppressive medications or coordination for state-of-the-art biologic therapies that target specific parts of the immune system. Alongside medical intervention, we provide crucial psychodermatological support and lifestyle guidance to minimize stress triggers, reduce systemic inflammation, and maintain long-term remission.</p>
    
          </div>
        }
        symptoms={["Raised, inflamed red patches of skin covered with thick, silvery scales (commonly on knees, elbows, or scalp)?","Extremely dry, cracked skin that may bleed or itch intensely?","Changes in your nails, including pitting, thickening, or separation from the nail bed?"]}
        treatments={["Advanced prescription topical therapies","Systemic oral medications for severe cases","Coordination for targeted biologic therapies","Psychodermatological stress and lifestyle management"]}
        faqs={[{"question":"Is psoriasis contagious?","answer":"No, psoriasis is absolutely not contagious. It is an autoimmune condition driven by genetics and the immune system. You cannot catch it from or pass it to another person through physical contact."},{"question":"Can diet affect my psoriasis?","answer":"Yes, because psoriasis is a systemic inflammatory disease, diets high in inflammatory foods (like refined sugars, heavy alcohol, and processed foods) can exacerbate flare-ups. Maintaining a healthy, anti-inflammatory lifestyle can significantly aid in managing the condition."}]}
      />
      <Footer />
    </>
  );
}
