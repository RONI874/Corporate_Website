import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { services } from "@/lib/data";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = services.filter((s) => s.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="bg-grid relative overflow-hidden border-b border-ink-200 bg-ink-50/60 py-20 sm:py-24 dark:border-ink-800 dark:bg-ink-900/30">
        <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-brand-500/20 blur-[100px]" />
        <Container className="relative">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All services
          </Link>
          <div className="mt-6 flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white">
              <service.icon className="h-6 w-6" />
            </span>
            <h1 className="max-w-2xl font-display text-3xl font-semibold tracking-tight text-balance text-ink-950 sm:text-4xl dark:text-white">
              {service.title}
            </h1>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-600 dark:text-ink-300">
            {service.description}
          </p>
          <Button href="/contact" size="lg" className="mt-8">
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </Container>
      </section>

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink-950 dark:text-white">
                What&apos;s included
              </h2>
              <ul className="mt-6 space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-ink-700 dark:text-ink-300">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-ink-950 dark:text-white">
                How we work
              </h2>
              <div className="mt-6 space-y-6">
                {service.process.map((step, index) => (
                  <div key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-950 font-display text-sm font-semibold text-white dark:bg-white dark:text-ink-950">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-ink-950 dark:text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-ink-50/60 py-24 sm:py-28 dark:bg-ink-900/30">
        <Container>
          <h2 className="font-display text-2xl font-semibold text-ink-950 dark:text-white">
            Related services
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {otherServices.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-2xl border border-ink-200 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg dark:border-ink-800 dark:bg-ink-950"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                  <s.icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-semibold text-ink-950 dark:text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-ink-600 dark:text-ink-400">
                  {s.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
