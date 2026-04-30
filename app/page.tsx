import HeroVideo from "@/components/HeroVideo";
import ServicesGrid from "@/components/ServicesGrid";
import PPFShowcase from "@/components/PPFShowcase";
import BenefitsGrid from "@/components/BenefitsGrid";
import BeforeAfter from "@/components/BeforeAfter";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <HeroVideo />
      <ServicesGrid />
      <PPFShowcase />
      <BenefitsGrid />
      <BeforeAfter />
      <CTA />
    </>
  );
}
