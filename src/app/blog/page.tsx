import type { Metadata } from "next";
import { BlogCard } from "@/components/BlogCard";
import { blogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on AI marketing strategy, automation, content systems, paid growth, and funnels.",
};

export default function BlogPage() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">Blog</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">
            AI marketing insights for practical growth
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-400">
            Readable, strategic content designed for future CMS integration.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
