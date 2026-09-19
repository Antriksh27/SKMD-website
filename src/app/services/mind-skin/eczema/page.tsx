import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Eczema Treatment in Mumbai | Atopic Dermatitis Care | SK|MD',
  description: 'Get expert care for Eczema and Atopic Dermatitis at SK|MD. We focus on barrier repair and stress management to prevent itchy, inflamed flare-ups.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-skin/eczema',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Eczema Treatment in Mumbai | Atopic Dermatitis Care | SK|MD",
  "description": "Get expert care for Eczema and Atopic Dermatitis at SK|MD. We focus on barrier repair and stress management to prevent itchy, inflamed flare-ups.",
  "url": "https://www.skmdclinic.com/services/mind-skin/eczema",
  "about": {
    "@type": "MedicalCondition",
    "name": "Eczema"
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
        "name": "Eczema",
        "item": "https://www.skmdclinic.com/services/mind-skin/eczema"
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
        condition="Eczema"
        category="Mind-Skin"
        categorySlug="mind-skin"
        heroTitle="Comprehensive Relief for Eczema"
        heroSubtitle="Repair your skin barrier and calm chronic inflammation with our integrated approach to managing eczema."
        description={
          <div className="space-y-4">
            
      <p>Eczema, most commonly known as Atopic Dermatitis, is a chronic, highly inflammatory skin condition characterized by a fundamentally compromised skin barrier and a hyperactive immune system. Because the skin's protective lipid barrier is defective, moisture rapidly escapes (leading to extreme, painful dryness) and environmental allergens and irritants easily penetrate the skin (triggering intense immune reactions).</p>
      <p>This results in the hallmark symptoms of eczema: intensely itchy, red, weeping, or scaly patches of skin. The itching can be so severe that it disrupts sleep and daily life, creating a vicious "itch-scratch cycle" where scratching further damages the barrier, leading to more inflammation and even higher risks of bacterial infection.</p>
      <p>Eczema is inextricably linked to the nervous system. Psychological stress is a major trigger that directly exacerbates inflammation and lowers the itch threshold. At SK|MD, our psychodermatology approach addresses both fronts. We rigorously heal the physical skin barrier while providing crucial strategies to manage the emotional stress and anxiety of living with a chronic skin condition.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>Our eczema management protocol is gentle, structured, and long-term. Physically, we focus on aggressive barrier repair. We prescribe rigorous hydration routines using medical-grade ceramides and emollients to seal in moisture and rebuild the skin's protective shield.</p>
      <p>To control active flare-ups and break the itch-scratch cycle, we utilize safe, targeted anti-inflammatory topicals. While we may use brief courses of topical steroids to rapidly calm severe inflammation, we heavily prioritize non-steroidal alternatives (like calcineurin inhibitors) to maintain clear skin safely over the long term.</p>
      <p>Crucially, we work with you to identify hidden environmental allergens, dietary irritants, and emotional triggers. By integrating stress-management techniques and nervous system regulation, we help calm your body's internal inflammatory responses, resulting in fewer flare-ups and vastly improved quality of life.</p>
    
          </div>
        }
        symptoms={["Intensely itchy, red, and inflamed patches, often in the creases of elbows and knees?","Extremely dry, sensitive, or cracked skin that reacts harshly to soaps, fabrics, or weather changes?","Flare-ups that correspond directly with periods of high emotional stress or anxiety?"]}
        treatments={["Rigorous barrier-repair and ceramide hydration routines","Targeted non-steroidal anti-inflammatory topicals","Identification and management of allergens","Psychodermatological stress-trigger management"]}
        faqs={[
          {
            question: "Why does psychological stress trigger severe eczema flare-ups?",
            answer: "Stress stimulates the autonomic nervous system to release histamine, substance P, and inflammatory cytokines into the skin. These compounds trigger intense pruritus (itching) and further disrupt an already compromised skin barrier."
          },
          {
            question: "Can eczema be cured, or is it a lifelong condition?",
            answer: "While atopic eczema is a chronic genetic predisposition, modern dermatological treatments, barrier repair moisturizers, and stress regulation can keep eczema symptom-free for extended periods."
          },
          {
            question: "What is the 'Itch-Scratch Cycle' in eczema, and how do you break it?",
            answer: "Scratching relieves itch temporarily but damages the epidermis, releasing more inflammatory chemicals that worsen the itch. We break this cycle through barrier repair, prescription non-steroidal anti-inflammatories, and habit-reversal behavioral therapy."
          },
          {
            question: "Are steroid creams safe for managing acute eczema flare-ups?",
            answer: "When prescribed and monitored by a dermatologist, short courses of topical corticosteroids are safe and effective for rapidly calming severe flares. For maintenance, we transition patients to non-steroidal calcineurin inhibitors to protect skin integrity."
          },
          {
            question: "How should eczema patients bathe to prevent drying out their skin?",
            answer: "Take short, lukewarm showers using soap-free, syndet cleansers. Within 3 minutes of stepping out, apply a thick, ceramide-rich emollient onto damp skin to seal in hydration."
          }
        ]}
        videoSection={{
          title: "Eczema & Barrier Care Guide",
          subtitle: "Watch Dr. Shrea Kapoor share dermatologist-approved tips to manage dry, itchy, eczema-prone skin.",
          videos: [
            {
              url: "https://www.instagram.com/reel/Cy091uSpzRl/",
              title: "Dermatologist-Approved Tips for Eczema & Dryness",
              caption: "Maintaining your skin barrier with simple at-home daily practices helps break the exhausting itch-scratch loop."
            }
          ]
        }}
      />
      <Footer />
    </>
  );
}
