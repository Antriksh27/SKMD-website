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
        href: "#book",
      }}
      backgroundImage="/prof-dr-blue.avif"
      className="" 
    />
  );
};

export default Hero;
