import { Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Client feedback"
          title="Don't just take our word for it."
          align="center"
          className="mx-auto"
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col justify-between rounded-2xl border border-ink-200 bg-white p-8 dark:border-ink-800 dark:bg-ink-900"
            >
              <Quote className="h-8 w-8 text-brand-500/40" />
              <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink-800 dark:text-ink-200">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/10 font-display text-sm font-semibold text-brand-600 dark:text-brand-400">
                  {t.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-950 dark:text-white">
                    {t.name}
                  </p>
                  <p className="text-sm text-ink-500 dark:text-ink-400">
                    {t.role}, {t.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
