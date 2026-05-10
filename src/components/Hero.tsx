'use client';

import { HeroSection } from '@/components/ui/hero-section-2';

const Hero = () => {
  return (
    <HeroSection
      title={
        <>
          The Art & Science Of <br />
          Mindful Dermatology
        </>
      }
      subtitle="Excellence in Clinical & Psychodermatological Care"
      benefits={[
        "Mind-Body Clinical Approach",
        "Harvard-Trained Excellence",
        "Personalized Skin Biology",
        "Psychodermatology Focused"
      ]}
      callToAction={{
        text: "Schedule Consultation",
        href: "https://web.docterz.in/#/clinics/5263/book_online_appointment",
      }}
      backgroundImage="/untitled-design-2.png"
      sectionBackgroundImage="/hero-bg.png"
      className="" 
    />
  );
};

export default Hero;
