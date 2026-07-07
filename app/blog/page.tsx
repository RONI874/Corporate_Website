import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/sections/PageHeader";
import { BlogGrid } from "@/components/sections/BlogGrid";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Engineering, product, AI, and design insights from the Pezkovi Soft team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the people building your software."
        description="Practical lessons from client engagements — engineering, product strategy, AI, and design, written by the team doing the work."
      />

      <section className="py-24 sm:py-28">
        <Container>
          <BlogGrid posts={posts} />
        </Container>
      </section>
    </>
  );
}
