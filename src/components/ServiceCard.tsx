"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Service } from "@/lib/content";
import { ServiceIcon } from "./ServiceIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div whileHover={{ y: -8, scale: 1.01 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
      <Link
        href={`/services/${service.slug}`}
        className="group block h-full rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.24)] transition duration-300 hover:border-cyan-300/35 hover:bg-white/[0.07] hover:shadow-[0_24px_90px_rgba(59,130,246,0.18)]"
      >
        <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/20 to-fuchsia-500/20 text-cyan-200 ring-1 ring-white/10">
          <ServiceIcon name={service.icon} />
        </span>
        <h3 className="text-xl font-bold text-white">{service.title}</h3>
        <p className="mt-3 text-sm leading-6 text-slate-400">{service.description}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200">
          Explore service <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </Link>
    </motion.div>
  );
}
