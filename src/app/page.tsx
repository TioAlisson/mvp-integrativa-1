import SectionBenefits from "./components/SectionBenefits";
import SectionFeatures from "./components/SectionFeatures";
import SectionHero from "./components/SectionHero";
import SectionPrcing from "./components/SectionPricing";
import SectionReduce from "./components/SectionReduce";

export default function Home() {
  return (
    <>
      <SectionHero />
      <SectionFeatures />
      <SectionBenefits />
      <SectionPrcing />
      <SectionReduce />
    </>
  );
}
