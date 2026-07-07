import { ArrowUpRight, Award, Clock, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const points = [
  {
    icon: Clock,
    title: "9 years in business",
    description: "Nearly a decade of shipping production software across industries.",
  },
  {
    icon: Award,
    title: "140+ products delivered",
    description: "From MVPs to enterprise platforms serving millions of requests.",
  },
  {
    icon: Sparkles,
    title: "Senior-only teams",
    description: "Every engagement is staffed with engineers who've done it before.",
  },
];

export function AboutSummary() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About Pezkovi Soft"
              title="We build the software behind the businesses you rely on."
              description="Founded by engineers who were tired of watching good products fail from bad execution, Pezkovi Soft partners with founders and enterprise teams to design, build, and scale software that holds up under real-world pressure."
            />
            <Button href="/about" variant="outline" size="md" className="mt-8">
              More about us
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid gap-5">
            {points.map((point) => (
              <div
                key={point.title}
                className="flex items-start gap-4 rounded-2xl border border-ink-200 bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-ink-950/5 dark:border-ink-800 dark:bg-ink-900"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                  <point.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold text-ink-950 dark:text-white">
                    {point.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                    {point.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
