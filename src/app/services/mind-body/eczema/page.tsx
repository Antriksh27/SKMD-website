import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'Eczema Treatment in Mumbai | Atopic Dermatitis Care | SK|MD',
  description: 'Get expert care for Eczema and Atopic Dermatitis at SK|MD. We focus on barrier repair and stress management to prevent itchy, inflamed flare-ups.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-body/eczema',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "Eczema Treatment in Mumbai | Atopic Dermatitis Care | SK|MD",
  "description": "Get expert care for Eczema and Atopic Dermatitis at SK|MD. We focus on barrier repair and stress management to prevent itchy, inflamed flare-ups.",
  "url": "https://www.skmdclinic.com/services/mind-body/eczema",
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
        "name": "Mind & Body",
        "item": "https://www.skmdclinic.com/services/mind-body"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Eczema",
        "item": "https://www.skmdclinic.com/services/mind-body/eczema"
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
        category="Mind & Body"
        categorySlug="mind-body"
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
        faqs={[{"question":"Is it possible to outgrow eczema?","answer":"Many children outgrow atopic dermatitis as their immune system matures. However, for those who develop or retain it into adulthood, it typically becomes a chronic condition that requires careful, long-term management of the skin barrier and triggers."},{"question":"Why does stress make my eczema so much worse?","answer":"Stress causes your body to release cortisol and other neuropeptides. These chemicals directly increase inflammation in the skin, impair the skin barrier's ability to heal, and make your nerve endings far more sensitive to itching."}]}
      />
      <Footer />
    </>
  );
}
