import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">{site.description}</p>
        </div>
        <div className="space-y-3 text-sm text-slate-300">
          <a className="flex items-center gap-3 hover:text-white" href={`mailto:${site.email}`}>
            <Mail className="h-4 w-4 text-cyan-300" /> {site.email}
          </a>
          <a className="flex items-center gap-3 hover:text-white" href={`tel:${site.phone}`}>
            <Phone className="h-4 w-4 text-cyan-300" /> {site.phone}
          </a>
          <p className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-cyan-300" /> {site.location}
          </p>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© 2026 {site.name}. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/services" className="hover:text-slate-300">
            Services
          </Link>
          <Link href="/contact" className="hover:text-slate-300">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
