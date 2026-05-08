"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { fadeUp, stagger } from "@/lib/animations";

const testimonials = [
  {
    quote: "Doconomic replaced three separate PDF tools we were paying for. The compression alone saves us hours every week when sending client deliverables.",
    name: "Sarah Chen",
    role: "CTO",
    company: "Acme Corp",
    initials: "SC",
    color: "bg-primary/20 text-primary",
  },
  {
    quote: "We process hundreds of legal documents daily. The merge and split tools are flawless, and the AI summary feature has become essential for our team.",
    name: "Marcus Rodriguez",
    role: "Legal Director",
    company: "Veritas Law",
    initials: "MR",
    color: "bg-sky/20 text-sky",
  },
  {
    quote: "Finally a PDF platform that doesn't feel like it was designed in 2010. Clean, fast, and the batch export feature is a game-changer for our workflow.",
    name: "Priya Sharma",
    role: "Head of Product",
    company: "Nexus Labs",
    initials: "PS",
    color: "bg-success/20 text-success",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-canvas-elevated/30 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Testimonials
          </motion.p>
          <motion.h2 variants={fadeUp} className="max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by teams worldwide
          </motion.h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-6 md:grid-cols-3"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className="flex flex-col rounded-2xl border border-border bg-canvas-elevated p-7 transition-all hover:border-primary/20 hover:shadow-glow-sm"
            >
              {/* Stars */}
              <div className="mb-5 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                ))}
              </div>

              {/* Quote */}
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
