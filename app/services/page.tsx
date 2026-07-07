import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software development, web & mobile apps, cloud & DevOps, UI/UX design, AI automation, and IT consulting from Pezkovi Soft.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Everything you need to ship, scale, and maintain great software."
        description="We work as an embedded extension of your team, or as a standalone build partner — whichever your project needs."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-xl hover:shadow-ink-950/5 dark:border-ink-800 dark:bg-ink-900"
              >
                <span className="font-display text-sm font-semibold text-ink-300 dark:text-ink-700">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mt-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white dark:bg-brand-500/10 dark:text-brand-400">
                  <service.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-xl font-semibold text-ink-950 dark:text-white">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                  {service.shortDescription}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.features.slice(0, 3).map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-ink-600 dark:text-ink-400"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                  Explore service
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
