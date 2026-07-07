import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { BlogCard } from "@/components/BlogCard";
import { ButtonLink } from "@/components/ButtonLink";
import { HeroVisual } from "@/components/HeroVisual";
import { MotionSection } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { blogPosts, services, site, testimonials } from "@/lib/content";

const proofPoints = ["AI strategy", "Automation", "Content systems", "Performance growth"];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
              {site.role} in Kathmandu, Nepal
            </p>
            <h1 className="max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              {site.name}
              <span className="block text-gradient">builds AI-driven growth systems.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Strategy, automation, content, ads, and funnel consulting for brands that want smarter marketing with
              clearer conversion paths.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <ButtonLink href="/contact">Book Consultation</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                Explore Services
              </ButtonLink>
            </div>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              {proofPoints.map((point) => (
                <div key={point} className="flex items-center gap-3 text-sm font-medium text-slate-300">
                  <CheckCircle2 className="h-5 w-5 text-cyan-300" />
                  {point}
                </div>
              ))}
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <MotionSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Services"
            title="Marketing systems made sharper with AI"
            description="Focused consulting services designed to help you move from ideas to implementation."
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">About</p>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">Consulting for the next era of marketing.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-300">
            <p>
              Sujata helps businesses use AI with clarity, not confusion. Her work blends customer insight, practical
              automation, persuasive content, and performance marketing so teams can grow without adding unnecessary
              complexity.
            </p>
            <Link href="/about" className="inline-flex font-semibold text-cyan-200 hover:text-white">
              Learn more about Sujata
            </Link>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Client Words" title="Built around clarity, speed, and measurable growth" />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.name} className="glass rounded-3xl p-6">
                <blockquote className="text-base leading-7 text-slate-200">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-6">
                  <p className="font-bold text-white">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Insights"
            title="Latest thinking on AI, funnels, and growth"
            description="Mock content today, structured for a future CMS tomorrow."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {blogPosts.slice(0, 3).map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-fuchsia-500/20 p-8 text-center shadow-[0_30px_100px_rgba(59,130,246,0.2)] sm:p-12">
          <h2 className="text-3xl font-black text-white sm:text-5xl">Ready to make AI your marketing advantage?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-300">
            Book a consultation to clarify your growth opportunities, automation gaps, and highest-impact next moves.
          </p>
          <div className="mt-8">
            <ButtonLink href="/contact">Book Consultation</ButtonLink>
          </div>
        </div>
      </MotionSection>
    </>
  );
}
