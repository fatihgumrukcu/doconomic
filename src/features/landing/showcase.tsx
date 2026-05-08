"use client";

import { motion } from "framer-motion";
import { FileText, Scissors, Files, Minimize2, CheckCircle, TrendingDown, Sparkles, PenLine } from "lucide-react";
import { fadeUp, stagger, float, floatDelayed } from "@/lib/animations";

const tools = [
  { icon: PenLine, label: "Edit", active: true },
  { icon: Files, label: "Merge", active: false },
  { icon: Scissors, label: "Split", active: false },
  { icon: Minimize2, label: "Compress", active: false },
];

export function Showcase() {
  return (
    <section id="showcase" className="relative overflow-hidden bg-canvas-elevated/30 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-primary/6 blur-[100px]" />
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
            Product showcase
          </motion.p>
          <motion.h2 variants={fadeUp} className="max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A workspace built for speed
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
            Intuitive tools. Instant results. A clean interface that gets out of your way.
          </motion.p>
        </motion.div>

        {/* App mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-4xl"
        >
          {/* Main window */}
          <div
            className="overflow-hidden rounded-2xl border border-border/50"
            style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.04), 0 40px 100px rgba(0,0,0,0.5), 0 0 60px rgba(7,68,206,0.08)" }}
          >
            {/* Chrome */}
            <div className="flex items-center gap-3 border-b border-border/50 bg-canvas px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
                <div className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
              </div>
              <div className="flex h-6 flex-1 items-center gap-2 rounded-md bg-secondary/40 px-3">
                <span className="text-[10px] text-muted-foreground/50">app.doconomic.com/editor</span>
              </div>
            </div>

            <div className="flex">
              {/* Sidebar */}
              <div className="flex w-52 flex-col border-r border-border/50 bg-canvas">
                <div className="border-b border-border/50 p-3">
                  <div className="flex items-center gap-2 rounded-lg bg-secondary/50 px-2.5 py-1.5">
                    <FileText className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs font-medium text-foreground truncate">Annual_Report.pdf</span>
                  </div>
                </div>
                <div className="flex-1 p-2 space-y-0.5">
                  <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/50">Tools</p>
                  {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <div
                        key={tool.label}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors ${tool.active ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"}`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        {tool.label}
                        {tool.active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Main content */}
              <div className="flex flex-1 flex-col">
                {/* Toolbar */}
                <div className="flex items-center gap-2 border-b border-border/50 bg-canvas-elevated px-4 py-2">
                  {["Text", "Image", "Highlight", "Annotate", "Sign"].map((t, i) => (
                    <button
                      key={t}
                      className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${i === 0 ? "bg-primary text-white" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"}`}
                    >
                      {t}
                    </button>
                  ))}
                  <div className="ml-auto flex items-center gap-1.5">
                    <div className="h-6 w-px bg-border" />
                    <button className="rounded-md bg-primary/10 px-2.5 py-1 text-[11px] font-medium text-primary">Save</button>
                    <button className="rounded-md bg-primary px-2.5 py-1 text-[11px] font-medium text-white">Export</button>
                  </div>
                </div>

                {/* Document canvas */}
                <div className="flex flex-1 items-center justify-center bg-secondary/10 p-6 sm:p-10">
                  <div className="w-full max-w-[240px] rounded-lg bg-white p-6 shadow-[0_4px_30px_rgba(0,0,0,0.2)]">
                    <div className="mb-4 h-3.5 w-3/4 rounded bg-gray-800" />
                    <div className="space-y-2">
                      {[100, 90, 95, 70, 88].map((w, i) => (
                        <div key={i} className="h-2 rounded bg-gray-200" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                    <div className="my-4 rounded-lg border-2 border-primary/30 bg-blue-50 p-2">
                      <div className="h-2 w-2/3 rounded bg-blue-300" />
                      <div className="mt-1 h-2 rounded bg-blue-200" />
                    </div>
                    <div className="space-y-2">
                      {[92, 85, 100, 60].map((w, i) => (
                        <div key={i} className="h-2 rounded bg-gray-200" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                    <div className="my-3 h-16 rounded-md bg-gray-100" />
                    <div className="space-y-2">
                      {[80, 94].map((w, i) => (
                        <div key={i} className="h-2 rounded bg-gray-200" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating: AI Summary */}
          <motion.div
            {...float}
            className="absolute -right-4 top-24 hidden rounded-xl border border-primary/20 bg-card/95 p-3 shadow-float backdrop-blur-sm lg:block"
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-foreground">AI Summary</span>
            </div>
            <div className="space-y-1">
              {["Q4 revenue up 24%", "3 action items flagged", "2 signatures needed"].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="h-1 w-1 rounded-full bg-primary/60" />
                  <span className="text-[10px] text-muted-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Floating: Compression result */}
          <motion.div
            {...floatDelayed}
            className="absolute -left-4 bottom-20 hidden rounded-xl border border-border bg-card/95 p-3 shadow-float backdrop-blur-sm lg:block"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
                <TrendingDown className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground">Size reduced</p>
                <p className="text-xs font-bold text-success">−86%</p>
              </div>
            </div>
          </motion.div>

          {/* Floating: Merge notification */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="absolute -bottom-5 left-1/2 -translate-x-1/2 hidden rounded-full border border-success/20 bg-card/95 px-4 py-2 shadow-float backdrop-blur-sm md:flex items-center gap-2"
          >
            <CheckCircle className="h-3.5 w-3.5 text-success" />
            <span className="text-xs font-medium text-foreground">5 pages merged successfully</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
