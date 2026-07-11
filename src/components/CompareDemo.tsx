import React from "react";
import { Compare } from "@/components/ui/compare";

const results = [
  {
    title: "Acne & Scar Correction",
    firstImage: "/Results/Before-1.png",
    secondImage: "/Results/After-1.png",
  },
  {
    title: "Hair Growth Restoration",
    firstImage: "/Results/Before-2.png",
    secondImage: "/Results/After-2.png",
  }
];

export function CompareDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-6xl mx-auto">
      {results.map((result, idx) => (
        <div key={idx} className="flex flex-col items-center gap-6">
          <h3 className="text-xl font-heading text-foreground">{result.title}</h3>
          <div className="p-3 md:p-4 rounded-[2rem] bg-accent w-full flex justify-center items-center shadow-lg">
            <Compare
              firstImage={result.firstImage}
              secondImage={result.secondImage}
              firstImageClassName="object-cover object-left-top"
              secondImageClassname="object-cover object-left-top"
              className="h-[250px] w-full md:h-[400px] md:w-full"
              slideMode="hover"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
