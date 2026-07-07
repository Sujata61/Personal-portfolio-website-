import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with Sujata Shrestha for AI marketing strategy, automation, content, ads, and funnel consulting.",
};

export default function ContactPage() {
  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-cyan-300">Contact</p>
          <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">Book an AI marketing consultation.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Tell Sujata what you are building, where growth feels stuck, and which service you are most interested in.
          </p>
          <div className="mt-10 space-y-4 text-slate-300">
            <a href={`mailto:${site.email}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:bg-white/[0.07]">
              <Mail className="h-5 w-5 text-cyan-300" /> {site.email}
            </a>
            <a href={`tel:${site.phone}`} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 hover:bg-white/[0.07]">
              <Phone className="h-5 w-5 text-cyan-300" /> {site.phone}
            </a>
            <p className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <MapPin className="h-5 w-5 text-cyan-300" /> {site.location}
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
