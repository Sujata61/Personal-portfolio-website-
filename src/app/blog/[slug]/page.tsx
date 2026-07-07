import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarDays, Clock } from "lucide-react";
import { blogPosts } from "@/lib/content";
import { formatDate } from "@/lib/utils";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-cyan-300" /> {formatDate(post.date)}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-fuchsia-300" /> {post.readTime}
          </span>
        </div>
        <h1 className="mt-6 text-center text-4xl font-black tracking-tight text-white sm:text-6xl">{post.title}</h1>
        <p className="mt-6 text-center text-lg leading-8 text-slate-300">{post.description}</p>
        <div className="mt-14 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <h2 className="text-2xl font-black text-white">{section.heading}</h2>
              <p className="mt-4 text-base leading-8 text-slate-300">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
