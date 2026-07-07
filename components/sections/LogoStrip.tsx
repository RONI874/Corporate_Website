import { Container } from "@/components/ui/Container";
import { projects } from "@/lib/data";

export function LogoStrip() {
  const clients = Array.from(new Set(projects.map((p) => p.client)));

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <p className="text-center text-[13px] font-medium text-ink-500 dark:text-ink-500">
          Trusted by teams building at scale
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
          {clients.map((client) => (
            <span
              key={client}
              className="font-display text-lg font-medium tracking-tight text-ink-400 transition-colors hover:text-ink-700 dark:text-ink-600 dark:hover:text-ink-300"
            >
              {client}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
