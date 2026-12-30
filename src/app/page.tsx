import { BenefitsStrip } from "@/components/BenefitsStrip";
import { CustomizationSection } from "@/components/CustomizationSection";
import { DockCompanion } from "@/components/DockCompanion";
import { Environments } from "@/components/Environments";
import { FAQ } from "@/components/FAQ";
import { FeaturesBento } from "@/components/FeaturesBento";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { MeetPets } from "@/components/MeetPets";
import { Nav } from "@/components/Nav";
import { Personalities } from "@/components/Personalities";
import { Pricing } from "@/components/Pricing";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <BenefitsStrip />
        <MeetPets />
        <DockCompanion />
        <CustomizationSection />
        <Personalities />
        <Environments />
        <FeaturesBento />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
