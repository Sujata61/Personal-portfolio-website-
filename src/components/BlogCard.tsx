import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";
import { BlogPost } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block rounded-3xl border border-white/10 bg-white/[0.045] p-6 transition duration-300 hover:border-fuchsia-300/35 hover:bg-white/[0.07]"
    >
      <div className="flex flex-wrap gap-3 text-xs text-slate-400">
        <span className="inline-flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-cyan-300" /> {formatDate(post.date)}
        </span>
        <span className="inline-flex items-center gap-2">
          <Clock className="h-4 w-4 text-fuchsia-300" /> {post.readTime}
        </span>
      </div>
      <h3 className="mt-5 text-xl font-bold text-white transition group-hover:text-cyan-100">{post.title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-400">{post.description}</p>
    </Link>
  );
}
