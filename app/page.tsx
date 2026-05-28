import HeroSection from "@/components/sections/HeroSection";
import IntroStatement from "@/components/home/IntroStatement";
import ServicesPreview from "@/components/home/ServicesPreview";
import ClientsMarquee from "@/components/home/ClientsMarquee";
import CTABanner from "@/components/home/CTABanner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroStatement />
      <ServicesPreview />
      <ClientsMarquee />
      <CTABanner />
    </>
  );
}
