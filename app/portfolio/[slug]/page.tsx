import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { projects } from "@/lib/data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const otherProjects = projects.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-ink-200 py-16 sm:py-20 dark:border-ink-800">
        <Container>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Badge>{project.category}</Badge>
            <Badge>{project.year}</Badge>
          </div>

          <h1 className="mt-5 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance text-ink-950 sm:text-4xl lg:text-5xl dark:text-white">
            {project.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600 dark:text-ink-300">
            {project.summary}
          </p>
        </Container>
      </section>

      <div
        className={cn("h-72 w-full bg-gradient-to-br sm:h-96", project.image)}
      />

      <section className="py-24 sm:py-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <h2 className="font-display text-2xl font-semibold text-ink-950 dark:text-white">
                Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-700 dark:text-ink-300">
                {project.description}
              </p>

              <h2 className="mt-12 font-display text-2xl font-semibold text-ink-950 dark:text-white">
                Results
              </h2>
              <div className="mt-6 grid grid-cols-3 gap-4">
                {project.results.map((result) => (
                  <div
                    key={result.label}
                    className="rounded-2xl border border-ink-200 bg-white p-5 text-center dark:border-ink-800 dark:bg-ink-900"
                  >
                    <p className="font-display text-2xl font-semibold text-brand-500 dark:text-brand-400">
                      {result.value}
                    </p>
                    <p className="mt-1 text-xs text-ink-500 dark:text-ink-400">
                      {result.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="space-y-6">
              <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-6 dark:border-ink-800 dark:bg-ink-900/40">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-500">
                  Client
                </h3>
                <p className="mt-2 font-medium text-ink-950 dark:text-white">
                  {project.client}
                </p>
              </div>
              <div className="rounded-2xl border border-ink-200 bg-ink-50/60 p-6 dark:border-ink-800 dark:bg-ink-900/40">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-500 dark:text-ink-500">
                  Services provided
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.services.map((service) => (
                    <li
                      key={service}
                      className="text-sm text-ink-700 dark:text-ink-300"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
              <Button href="/contact" className="w-full">
                Start a similar project
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-ink-50/60 py-24 sm:py-28 dark:bg-ink-900/30">
        <Container>
          <h2 className="font-display text-2xl font-semibold text-ink-950 dark:text-white">
            More projects
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {otherProjects.map((p) => (
              <Link
                key={p.slug}
                href={`/portfolio/${p.slug}`}
                className="group overflow-hidden rounded-2xl border border-ink-200 bg-white transition-all hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg dark:border-ink-800 dark:bg-ink-950"
              >
                <div className={cn("h-28 bg-gradient-to-br", p.image)} />
                <div className="p-5">
                  <h3 className="font-semibold text-ink-950 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
                    {p.client}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
