import React from "react";
import MatrixHero from "../components/hero/MatrixHero";
import ProblemSection from "../components/sections/ProblemSection";
import SolutionSection from "../components/sections/SolutionSection";
import PlaygroundSection from "../components/sections/PlaygroundSection";
import HowItWorksSection from "../components/sections/HowItWorksSection";
import CTASection from "../components/sections/CTASection";

export default function Home() {
  return (
    <div className="bg-black">
      <MatrixHero />
      <PlaygroundSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <CTASection />
    </div>
  );
}