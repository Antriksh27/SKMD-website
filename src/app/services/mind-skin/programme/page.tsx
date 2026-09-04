import { Metadata } from 'next';
import { Navbar1 } from '@/components/ui/navbar-1';
import Footer from '@/components/Footer';
import ConditionPageLayout from '@/components/ui/ConditionPageLayout';

export const metadata: Metadata = {
  title: 'The Mind-Skin Programme | Psychodermatology Mumbai | SK|MD',
  description: 'A structured 8-week psychodermatology intervention at SK|MD for chronic, stress-exacerbated skin conditions. Heal the connection between mind and skin.',
  alternates: {
    canonical: 'https://www.skmdclinic.com/services/mind-skin/programme',
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  "name": "The Mind-Skin Programme | Psychodermatology Mumbai | SK|MD",
  "description": "A structured 8-week psychodermatology intervention at SK|MD for chronic, stress-exacerbated skin conditions. Heal the connection between mind and skin.",
  "url": "https://www.skmdclinic.com/services/mind-skin/programme",
  "about": {
    "@type": "MedicalCondition",
    "name": "The Mind-Skin Programme"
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
        "name": "The Mind-Skin Programme",
        "item": "https://www.skmdclinic.com/services/mind-skin/programme"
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
        condition="The Mind-Skin Programme"
        category="Mind-Skin"
        categorySlug="mind-skin"
        heroTitle="The SK|MD Mind-Skin Programme"
        heroSubtitle="An 8-week structured intervention designed for chronic, inflammatory, and stress-exacerbated skin conditions."
        description={
          <div className="space-y-4">
            
      <p>The skin and the brain share an incredibly intimate connection; they develop from the exact same embryonic tissue (the ectoderm) and remain hardwired together through a complex network of nerves and chemical messengers. When you experience psychological stress, anxiety, or emotional trauma, your brain signals the release of cortisol and neuropeptides directly into your skin. This instantly triggers severe inflammation, impairs the skin's ability to heal, and exacerbates chronic skin conditions.</p>
      <p>For patients suffering from chronic psoriasis, persistent eczema, severe adult acne, or compulsive skin-picking disorders, this creates a devastating cycle. The stress causes a skin flare-up, and the visible skin flare-up causes immense social anxiety and further stress, continuing the loop indefinitely. Standard dermatological creams alone cannot break this cycle.</p>
      <p>The SK|MD Mind-Skin Programme is a pioneering, Harvard-inspired 8-week intervention that bridges the critical gap between medical dermatology and mental well-being. It goes beyond treating the surface, integrating intensive medical therapy with nervous system regulation to heal the mind-skin connection.</p>
    
          </div>
        }
        approach={
          <div className="space-y-4">
            
      <p>The programme begins with a deeply holistic assessment of your current skin health, hormonal balance, lifestyle factors, and chronic stress levels. We construct a robust medical-grade dermatological treatment plan to aggressively calm the physical inflammation and heal the skin barrier.</p>
      <p>Simultaneously, we introduce proven psychodermatological practices. This includes guided nervous system regulation, stress-management tools, and habit-reversal techniques designed specifically to calm the body's internal fight-or-flight response, thereby shutting off the inflammatory signals being sent to your skin.</p>
      <p>Over the 8 weeks, we work closely with you to restructure lifestyle triggers, improve sleep quality, and build emotional resilience. The ultimate goal is not just temporary clearance, but creating a long-term stability plan that prevents relapse and empowers you to reclaim control over both your skin and your confidence.</p>
    
          </div>
        }
        symptoms={["A chronic skin condition (acne, eczema, psoriasis) that flares up exclusively during stressful life events?","Feeling trapped in an endless, exhausting cycle of treating symptoms without finding long-term relief?","Your skin condition is causing significant anxiety, impacting your confidence, mood, and daily social life?"]}
        treatments={["Intensive, root-cause medical dermatology","Targeted nervous system regulation techniques","Comprehensive hormonal and lifestyle assessment","Habit-reversal and emotional resilience building"]}
        faqs={[
          {
            question: "Who is the ideal candidate for the 8-Week Mind-Skin Programme?",
            answer: "Patients with chronic, recurrent skin conditions (acne, eczema, psoriasis, hives, or skin picking) that worsen during stress, or those who feel frustrated by endless cycles of short-term topical treatments, benefit most from this programme."
          },
          {
            question: "How is the Mind-Skin Programme structured over 8 weeks?",
            answer: "Week 1–2 focuses on thorough clinical assessment, baseline bloodwork, and medical stabilization. Weeks 3–5 introduce autonomic nervous system regulation and trigger identification. Weeks 6–8 focus on habit reversal, barrier strengthening, and long-term relapse prevention."
          },
          {
            question: "Does the programme require stopping my current medical prescriptions?",
            answer: "No. The programme enhances, rather than replaces, medical therapy. We optimize your medical prescriptions while simultaneously addressing psychological triggers, creating faster and longer-lasting remission."
          },
          {
            question: "Can the Mind-Skin Programme be completed through online tele-consultations?",
            answer: "Yes. The educational, behavioral, and psychodermatological consultations can be conducted virtually, with in-clinic medical procedures scheduled for local Mumbai patients as needed."
          },
          {
            question: "What outcomes can I expect after completing the 8-week intervention?",
            answer: "Participants experience a significant reduction in flare-up frequency and severity, improved skin barrier repair, decreased skin-related anxiety, and concrete lifelong tools to manage stress-induced dermatological symptoms."
          }
        ]}
      />
      <Footer />
    </>
  );
}
