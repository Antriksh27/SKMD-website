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
      description="Expert dermatology for skin, hair and the stress patterns that drive both"
      benefits={[
        "Mind-Skin Clinical Approach",
        "Harvard-Trained Excellence",
        "Personalized Skin Biology"
      ]}
      callToAction={{
        text: "Schedule Consultation",
        href: "https://web.docterz.in/#/clinics/5263/book_online_appointment",
      }}
      backgroundImage="/untitled-design-2.png"
      sectionBackgroundImage="/hero-bg-chatgpt.png"
      className="" 
    />
  );
};

export default Hero;
