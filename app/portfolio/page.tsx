import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Case studies from Pezkovi Soft — fintech platforms, mobile apps, SaaS products, cloud migrations, and AI-powered tools we've shipped.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Products we've built, and the results they drove."
        description="A selection of engagements across fintech, logistics, healthcare, and SaaS — each one solving a real business constraint, not just a technical one."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <PortfolioGrid projects={projects} />
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
