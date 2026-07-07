import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { posts } from "@/lib/data";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const otherPosts = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <section className="border-b border-ink-200 py-16 sm:py-20 dark:border-ink-800">
        <Container>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-600 hover:text-brand-600 dark:text-ink-400 dark:hover:text-brand-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All articles
          </Link>

          <span className="mt-6 inline-flex w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
            {post.category}
          </span>

          <h1 className="mt-5 max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance text-ink-950 sm:text-4xl lg:text-5xl dark:text-white">
            {post.title}
          </h1>

          <div className="mt-6 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 font-display text-sm font-semibold text-white">
              {post.author
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
            <div className="text-sm">
              <p className="font-medium text-ink-950 dark:text-white">
                {post.author}
              </p>
              <p className="text-ink-500 dark:text-ink-400">
                {post.authorRole} &middot; {formatDate(post.date)} &middot;{" "}
                {post.readTime}
              </p>
            </div>
          </div>
        </Container>
      </section>

      <div
        className={cn("h-64 w-full bg-gradient-to-br sm:h-80", post.image)}
      />

      <section className="py-24 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6">
            {post.content.map((paragraph, index) => (
              <p
                key={index}
                className="text-lg leading-relaxed text-ink-700 dark:text-ink-300"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink-50/60 py-24 sm:py-28 dark:bg-ink-900/30">
        <Container>
          <h2 className="font-display text-2xl font-semibold text-ink-950 dark:text-white">
            More articles
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {otherPosts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group overflow-hidden rounded-2xl border border-ink-200 bg-white transition-all hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-lg dark:border-ink-800 dark:bg-ink-950"
              >
                <div className={cn("h-28 bg-gradient-to-br", p.image)} />
                <div className="p-5">
                  <h3 className="font-semibold text-ink-950 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-ink-600 dark:text-ink-400">
                    {formatDate(p.date)}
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
