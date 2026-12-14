import React from "react";
import { Compare } from "@/components/ui/compare";

const results = [
  {
    caseNumber: "01",
    category: "Skin",
    title: "Acne & Scar Correction",
    firstImage: "/Results/Before Treatment Portrait.png",
    secondImage: "/Results/After Treatment Portrait.png",
    firstImageStyle: { transform: "translate(-1.2%, -2.2%) scale(1.15)" },
    secondImageStyle: { transform: "translate(1.7%, -1.6%) scale(1.115)" },
  },
  {
    caseNumber: "02",
    category: "Hair",
    title: "Hair Growth Restoration",
    firstImage: "/Results/Before_ Crown Hair Thinning Close-Up.png",
    secondImage: "/Results/After_ Crown Hair Thinning Close-Up.png",
    firstImageStyle: { transform: "translate(2.0%, -4.5%) scale(1.18)" },
    secondImageStyle: { transform: "translate(-2.6%, -4.5%) scale(1.174)" },
  },
  {
    caseNumber: "03",
    category: "Skin",
    title: "Acne & Mark Clearance",
    firstImage: "/Results/Clinical Acne Before Treatment Profile.png",
    secondImage: "/Results/Pixelated Dermatology After Profile.png",
    firstImageStyle: { transform: "translate(1.0%, -4.5%) scale(1.22)" },
    secondImageStyle: { transform: "translate(-1.3%, -7.4%) scale(1.22)" },
  },
  {
    caseNumber: "04",
    category: "Laser",
    title: "Laser Hair Reduction",
    firstImage: "/Results/Clinical Before_ Cheek and Jawline Assessment.png",
    secondImage: "/Results/Clinical After Cheek and Jawline Assessment.png",
    firstImageStyle: { transform: "translate(2.8%, -1.0%) scale(1.18)" },
    secondImageStyle: { transform: "translate(-3.5%, -3.3%) scale(1.086)" },
  },
  {
    caseNumber: "05",
    category: "Rejuvenation",
    title: "Forehead & Skin Renewal",
    firstImage: "/Results/Clinical Skincare Before Portrait.png",
    secondImage: "/Results/Clinical Skincare after Portrait.png",
    firstImageStyle: { transform: "translate(-0.5%, -3.0%) scale(1.15)" },
    secondImageStyle: { transform: "translate(0.6%, -0.7%) scale(1.196)" },
  },
  {
    caseNumber: "06",
    category: "Skin",
    title: "DPN & Blemish Removal",
    firstImage: "/Results/Clinical Skincare Before_ Textured Profile.png",
    secondImage: "/Results/Clinical Skincare after Textured Profile.png",
    firstImageStyle: { transform: "translate(2.5%, -5.5%) scale(1.15)" },
    secondImageStyle: { transform: "translate(-3.2%, 2.5%) scale(1.271)" },
  },
];

export function CompareDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-6xl mx-auto items-stretch">
      {results.map((result) => (
        <div
          key={result.caseNumber}
          className="flex flex-col w-full bg-white/70 border border-accent/15 rounded-3xl sm:rounded-[2rem] p-2.5 sm:p-3.5 shadow-sm hover:shadow-md transition-shadow duration-500"
        >
          <div className="p-1.5 sm:p-2 rounded-[1.25rem] sm:rounded-[1.5rem] bg-accent w-full shadow-inner">
            <Compare
              firstImage={result.firstImage}
              secondImage={result.secondImage}
              firstImageClassName="object-cover object-center"
              secondImageClassname="object-cover object-center"
              firstImageStyle={result.firstImageStyle}
              secondImageStyle={result.secondImageStyle}
              showLabels
              className="w-full aspect-[3/4] h-auto rounded-2xl"
              slideMode="hover"
            />
          </div>

          <div className="px-2 pt-3.5 sm:pt-4 pb-2 flex flex-col gap-1.5 sm:gap-2 text-left">
            <div className="flex items-center justify-between text-[10px] font-heading tracking-[0.2em] uppercase text-accent">
              <span>Case {result.caseNumber}</span>
              <span className="text-foreground/50">{result.category}</span>
            </div>
            <div className="w-8 h-[1px] bg-accent/40" />
            <h3 className="text-sm md:text-base font-heading tracking-[0.12em] text-foreground truncate">
              {result.title}
            </h3>
          </div>
        </div>
      ))}
    </div>
  );
}
