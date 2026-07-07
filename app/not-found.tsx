import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-grid relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/20 blur-[120px]" />
      <Container className="relative text-center">
        <p className="font-display text-8xl font-semibold tracking-tight sm:text-9xl">
          <span className="text-gradient">404</span>
        </p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink-950 sm:text-3xl dark:text-white">
          This page doesn&apos;t exist.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-ink-600 dark:text-ink-400">
          The page you&apos;re looking for may have been moved or removed.
          Let&apos;s get you back on track.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Contact us
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
