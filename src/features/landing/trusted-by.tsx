"use client";

import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

const logos = [
  { name: "Acme Corp", style: "font-bold tracking-tight" },
  { name: "Veritas", style: "font-light tracking-widest uppercase text-[11px]" },
  { name: "NEXUS AI", style: "font-bold tracking-wide" },
  { name: "Horizon", style: "font-semibold tracking-tight" },
  { name: "DataVault", style: "font-medium" },
  { name: "Meridian", style: "font-light tracking-wider" },
  { name: "APEX", style: "font-black tracking-widest text-[11px]" },
  { name: "CloudPath", style: "font-semibold" },
];

export function TrustedBy() {
  const doubled = [...logos, ...logos];

  return (
    <motion.section
      variants={fadeIn}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="border-y border-border/40 bg-canvas-elevated/30 py-12"
    >
      <div className="mx-auto mb-8 max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted-foreground/40">
          Trusted by innovative teams worldwide
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-12 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {doubled.map((logo, i) => (
            <span
              key={i}
              className={`select-none whitespace-nowrap text-sm text-muted-foreground/30 transition-colors hover:text-muted-foreground/60 ${logo.style}`}
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
