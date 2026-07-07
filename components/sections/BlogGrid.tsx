"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { blogCategories } from "@/lib/data";
import type { Post } from "@/types";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogGrid({ posts }: { posts: Post[] }) {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? posts : posts.filter((p) => p.category === active);
  const [featured, ...rest] = filtered;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {blogCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === category
                ? "border-brand-500 bg-brand-500 text-white"
                : "border-ink-200 text-ink-600 hover:border-brand-500 hover:text-brand-600 dark:border-ink-800 dark:text-ink-400 dark:hover:border-brand-400 dark:hover:text-brand-400",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {!featured ? (
        <p className="mt-14 text-ink-500 dark:text-ink-400">
          No articles in this category yet.
        </p>
      ) : (
        <>
          <Link
            href={`/blog/${featured.slug}`}
            className="group mt-10 grid overflow-hidden rounded-2xl border border-ink-200 bg-white transition-all hover:border-brand-500/40 hover:shadow-xl hover:shadow-ink-950/5 sm:grid-cols-2 dark:border-ink-800 dark:bg-ink-900"
          >
            <div className={cn("h-56 bg-gradient-to-br sm:h-full", featured.image)} />
            <div className="flex flex-col justify-center p-8">
              <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                {featured.category}
              </span>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink-950 dark:text-white">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                {featured.excerpt}
              </p>
              <div className="mt-5 flex items-center gap-3 text-xs text-ink-500 dark:text-ink-500">
                <span>{formatDate(featured.date)}</span>
                <span>&middot;</span>
                <span>{featured.readTime}</span>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 dark:text-brand-400">
                Read article
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-all hover:-translate-y-1 hover:border-brand-500/40 hover:shadow-xl hover:shadow-ink-950/5 dark:border-ink-800 dark:bg-ink-900"
              >
                <div className={cn("h-40 bg-gradient-to-br", post.image)} />
                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600 dark:bg-brand-500/10 dark:text-brand-400">
                    {post.category}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-ink-950 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600 dark:text-ink-400">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-3 text-xs text-ink-500 dark:text-ink-500">
                    <span>{formatDate(post.date)}</span>
                    <span>&middot;</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
