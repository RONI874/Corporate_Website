import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function ContactCTA() {
  return (
    <section className="py-24 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-ink-800 bg-ink-950 px-8 py-16 text-center sm:px-16 sm:py-20 dark:border-white/10 dark:bg-ink-900/40">
          <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-[100%] bg-brand-500/25 blur-[110px]" />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              <span className="bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
                Have a project in mind?
                <br />
                Let&apos;s build it together.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-ink-400">
              Tell us about your goals and we&apos;ll get back to you within
              one business day with next steps.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                href="/contact"
                size="lg"
                variant="secondary"
                className="bg-white text-ink-950 hover:bg-ink-200"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button
                href="/portfolio"
                variant="outline"
                size="lg"
                className="border-white/15 bg-white/5 text-white hover:border-white/25 hover:bg-white/10"
              >
                See our work
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
