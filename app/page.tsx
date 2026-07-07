import { Hero } from "@/components/sections/Hero";
import { LogoStrip } from "@/components/sections/LogoStrip";
import { AboutSummary } from "@/components/sections/AboutSummary";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <AboutSummary />
      <ServicesPreview />
      <Stats />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
