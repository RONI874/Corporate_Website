import { Container } from "@/components/ui/Container";

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="bg-grid relative overflow-hidden border-b border-ink-200 bg-ink-50/60 py-20 sm:py-24 dark:border-white/[0.06] dark:bg-ink-900/30">
      <div className="pointer-events-none absolute -top-32 right-0 h-72 w-72 rounded-full bg-brand-500/20 blur-[100px]" />
      <Container className="relative">
        <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 dark:text-brand-400">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
          {eyebrow}
        </span>
        <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          <span className="text-gradient">{title}</span>
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-600 dark:text-ink-400">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
