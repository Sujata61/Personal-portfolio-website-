import type { Metadata } from "next";
import { ServiceCard } from "@/components/ServiceCard";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description: "Explore AI marketing strategy, automation, content creation, digital growth, Meta ads, and funnel consulting services.",
};

export default function ServicesPage() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">Services</p>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">
            Premium consulting for AI-powered marketing growth
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-400">
            Choose the highest-leverage service for your current growth stage, or combine them into a complete
            marketing operating system.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
