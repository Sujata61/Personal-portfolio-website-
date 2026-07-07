import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { ServiceIcon } from "@/components/ServiceIcon";
import { services } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: service.title,
      description: service.description,
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 text-cyan-200 ring-1 ring-white/10">
            <ServiceIcon name={service.icon} />
          </span>
          <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">{service.title}</h1>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">{service.tagline}</p>
          <div className="mt-8">
            <ButtonLink href="/contact">Book Consultation</ButtonLink>
          </div>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_0.85fr]">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">What it includes</p>
            <p className="mt-5 text-lg leading-8 text-slate-200">{service.description}</p>
            <p className="mt-6 text-base leading-8 text-slate-400">{service.audience}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-fuchsia-300">Key benefits</p>
            <div className="mt-6 space-y-4">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-cyan-300" />
                  <p className="text-sm leading-6 text-slate-300">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">Process</p>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">A focused workflow from clarity to execution</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {service.process.map((step, index) => (
              <div key={step} className="rounded-3xl border border-white/10 bg-white/[0.045] p-5">
                <span className="text-sm font-black text-cyan-300">0{index + 1}</span>
                <p className="mt-4 text-sm leading-6 text-slate-300">{step}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-500/15 to-fuchsia-500/15 p-8 text-center">
            <h2 className="text-3xl font-black text-white">Let us map your next growth move.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Share your goals and Sujata will help identify the most practical AI marketing opportunities for your brand.
            </p>
            <div className="mt-7">
              <ButtonLink href="/contact">Book Consultation</ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
