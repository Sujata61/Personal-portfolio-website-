import type { Metadata } from "next";
import { Award, Brain, Megaphone, Zap } from "lucide-react";
import { MotionSection } from "@/components/Motion";
import { SectionHeader } from "@/components/SectionHeader";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Sujata Shrestha, an AI Marketing Consultant based in Kirtipur, Kathmandu, Nepal.",
};

const skills = [
  "ChatGPT",
  "Claude",
  "Gemini",
  "Canva AI",
  "Meta Ads Manager",
  "Google Analytics",
  "Email automation",
  "CRM workflows",
  "Landing page strategy",
  "Prompt engineering",
  "Content systems",
  "Funnel optimization",
];

const highlights = [
  { icon: Brain, title: "AI-first thinking", body: "Practical AI adoption mapped to business goals and customer journeys." },
  { icon: Megaphone, title: "Marketing depth", body: "Positioning, content, paid traffic, and conversion strategy working together." },
  { icon: Zap, title: "Automation focus", body: "Lean workflows that reduce repetitive work and strengthen follow-up." },
  { icon: Award, title: "Premium execution", body: "Clear strategy, polished messaging, and measurable implementation plans." },
];

export default function AboutPage() {
  return (
    <>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">About Sujata</p>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">
            A strategic partner for AI-powered marketing growth.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            {site.name} helps brands turn emerging AI capabilities into practical systems for strategy, content,
            automation, performance marketing, and conversion-focused digital growth.
          </p>
        </div>
      </section>

      <MotionSection className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.title} className="glass rounded-3xl p-6">
              <item.icon className="h-7 w-7 text-cyan-300" />
              <h2 className="mt-5 text-lg font-bold text-white">{item.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{item.body}</p>
            </div>
          ))}
        </div>
      </MotionSection>

      <MotionSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeader
              eyebrow="Expertise"
              title="Where AI meets high-conversion marketing"
              description="Sujata's work is built for businesses that want cleaner systems, stronger messaging, and better growth decisions."
            />
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-300">
            <p>
              Her consulting approach starts with the business model, offer, audience, and customer journey. From there,
              she identifies where AI can improve output quality, speed, personalization, reporting, or conversion.
            </p>
            <p>
              The result is a practical operating system: clear priorities, useful tools, reusable workflows, and marketing
              assets designed to support revenue.
            </p>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Skills" title="AI tools plus growth marketing fundamentals" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => (
              <div key={skill} className="rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-4 text-sm font-semibold text-slate-200">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </MotionSection>
    </>
  );
}
