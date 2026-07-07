import type { Metadata } from "next";
import { Compass, Eye } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHeader } from "@/components/sections/PageHeader";
import { Stats } from "@/components/sections/Stats";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { coreValues, teamMembers } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Pezkovi Soft — a software engineering company built by engineers, for teams who need software that holds up under real-world pressure.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="Engineers first. Consultants second."
        description="Pezkovi Soft was founded on a simple idea: software companies should be run by the people who build the software, not the people who sell it."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">
            <SectionHeading
              eyebrow="Our story"
              title="From a two-person team to a 38-person engineering studio."
              description="Pezkovi Soft started in 2017 when two engineers, frustrated by watching well-funded products fail from rushed execution, decided to build software the way they wished more teams would. Nine years and 140+ shipped products later, that founding principle hasn't changed: understand the problem deeply, build for the long term, and treat every client's product like it's our own."
            />
            <div className="space-y-6">
              <div className="rounded-2xl border border-ink-200 bg-white p-7 dark:border-ink-800 dark:bg-ink-900">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                  <Compass className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-950 dark:text-white">
                  Our mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                  To give ambitious teams engineering leverage they couldn&apos;t
                  build in-house alone — combining senior technical talent
                  with the process discipline to ship reliably.
                </p>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-white p-7 dark:border-ink-800 dark:bg-ink-900">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                  <Eye className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink-950 dark:text-white">
                  Our vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                  A world where every founder and enterprise team has access
                  to world-class engineering, regardless of the size of their
                  in-house team.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink-50/60 py-24 sm:py-28 dark:bg-ink-900/30">
        <Container>
          <SectionHeading
            eyebrow="What drives us"
            title="Our core values"
            align="center"
            className="mx-auto"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-ink-200 bg-white p-7 dark:border-ink-800 dark:bg-ink-950"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-500 text-white">
                  <value.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-ink-950 dark:text-white">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Stats />

      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Our team"
            title="The people behind the product."
            description="A small, senior team of engineers, designers, and strategists who've built software across fintech, healthcare, logistics, and SaaS."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl border border-ink-200 bg-white p-7 dark:border-ink-800 dark:bg-ink-900"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-display text-lg font-semibold text-white">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <h3 className="mt-5 font-display text-base font-semibold text-ink-950 dark:text-white">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
