import HeroSection from "./components/HeroSection";
import ScreenPreview from "./components/ScreenPreview";
import FeaturesSection from "./components/FeaturesSection";
import StepByStepGuide from "./components/StepByStepGuide";
import EnvelopePreview from "./components/EnvelopePreview";
import PDFExport from "./components/PDFExport";
import FinalCTA from "./components/FinalCTA";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ScreenPreview />
      <FeaturesSection />
      <StepByStepGuide />
      <EnvelopePreview />
      <PDFExport />
      <FinalCTA />
    </>
  );
}
