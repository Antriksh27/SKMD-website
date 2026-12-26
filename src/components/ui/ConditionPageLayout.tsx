import PageHero from './PageHero';
import BookingCTA from './BookingCTA';
import React from 'react';
import { InstagramVideoSection, VideoSectionProps } from './InstagramEmbed';

interface ConditionPageLayoutProps {
  condition: string;
  category: 'Skin' | 'Hair' | 'Mind-Skin';
  categorySlug: 'skin' | 'hair' | 'mind-skin';
  description: React.ReactNode;
  symptoms: string[];
  approach: React.ReactNode;
  treatments: string[];
  heroTitle?: string;
  heroSubtitle?: string;
  sectionTitle?: string;
  faqs?: { question: string, answer: string }[];
  videoSection?: VideoSectionProps;
}

export default function ConditionPageLayout({
  condition,
  category,
  categorySlug,
  description,
  symptoms,
  approach,
  treatments,
  heroTitle,
  heroSubtitle,
  sectionTitle,
  faqs,
  videoSection,
}: ConditionPageLayoutProps) {
  const breadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: category, href: `/services/${categorySlug}` },
    { label: condition },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHero 
        title={heroTitle || `${condition} Treatment`}
        subtitle={heroSubtitle || "A personalized, clinical approach to lasting skin health."}
        breadcrumbs={breadcrumbs}
      />
      
      <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 py-12 sm:py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-16 lg:gap-24">
          
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-16 lg:space-y-20">
            {/* What is it */}
            <section className="space-y-5 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl font-light text-foreground">{sectionTitle || `What is ${condition}?`}</h2>
              <div className="text-foreground/75 text-sm sm:text-base leading-relaxed space-y-4 font-light">
                {description}
              </div>
            </section>

            {/* The Approach */}
            <section className="space-y-5 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl font-light text-foreground">The Mindful Dermatology Approach</h2>
              <div className="p-6 sm:p-8 bg-foreground text-background/85 text-sm sm:text-base leading-relaxed rounded-sm border border-accent/10 space-y-4 font-light">
                {approach}
              </div>
            </section>
            
            {/* Treatments */}
            <section className="space-y-5 sm:space-y-6">
              <h2 className="text-2xl sm:text-3xl font-light text-foreground">Treatments Offered</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {treatments.map((treatment, idx) => (
                  <div key={idx} className="flex items-start gap-3 sm:gap-4 p-3.5 sm:p-4 border border-accent/10 rounded-sm">
                    <div className="w-1.5 h-1.5 mt-2 rounded-full bg-accent shrink-0" />
                    <span className="text-foreground/80 text-sm sm:text-base">{treatment}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8 sm:space-y-12">
            {/* Symptoms Checklist */}
            <div className="bg-white p-6 sm:p-8 shadow-2xl shadow-foreground/[0.03] rounded-sm border border-accent/5">
              <h3 className="font-sans text-[11px] tracking-[0.25em] sm:tracking-[0.3em] uppercase font-bold text-accent mb-5 sm:mb-6">Are you experiencing?</h3>
              <ul className="space-y-4">
                {symptoms.map((symptom, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <svg className="w-4 h-4 text-accent mt-1 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-foreground/75 leading-relaxed">{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Trust Box */}
            <div className="bg-accent/5 p-6 sm:p-8 rounded-sm border border-accent/10">
              <h3 className="font-sans text-[11px] tracking-[0.25em] sm:tracking-[0.3em] uppercase font-bold text-accent mb-5 sm:mb-6">Why SK|MD?</h3>
              <ul className="space-y-3.5 sm:space-y-4 text-sm text-foreground/80 leading-relaxed">
                <li className="flex gap-3">
                  <span className="text-accent">•</span> Dermatologist-led diagnosis
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">•</span> Comprehensive clinical evaluation
                </li>
                <li className="flex gap-3">
                  <span className="text-accent">•</span> No unnecessary treatments
                </li>
              </ul>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Video Guides & Clinical Insights */}
      {videoSection && <InstagramVideoSection {...videoSection} />}

      {/* FAQs Section */}
      {faqs && faqs.length > 0 && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                "mainEntity": faqs.map((faq) => ({
                  "@type": "Question",
                  "name": faq.question,
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": faq.answer,
                  },
                })),
              }),
            }}
          />
          <section className="py-14 sm:py-20 lg:py-32 bg-white relative border-t border-accent/10">
            <div className="container mx-auto px-5 sm:px-6 md:px-12 lg:px-20 max-w-4xl">
              <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-6 sm:mb-8">Frequently Asked Questions</h2>
              <div className="space-y-4 sm:space-y-6">
                {faqs.map((faq, idx) => (
                  <div key={idx} className="p-5 sm:p-6 bg-pearl rounded-lg border border-accent/10">
                    <h3 className="text-lg sm:text-xl font-medium text-foreground mb-2.5 sm:mb-3">{faq.question}</h3>
                    <p className="text-foreground/80 text-sm sm:text-base font-light leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <BookingCTA />
    </main>
  );
}
