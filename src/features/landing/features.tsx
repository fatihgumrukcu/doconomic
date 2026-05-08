"use client";

import { motion } from "framer-motion";
import { PenLine, Files, Scissors, Minimize2, FileOutput, Download, ArrowRight } from "lucide-react";
import { fadeUp, stagger } from "@/lib/animations";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: PenLine,
    title: "PDF Editing",
    description: "Edit text, images, and annotations directly in your browser without any software installation.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Files,
    title: "Merge PDFs",
    description: "Combine multiple documents into one clean, organized file. Reorder pages with drag-and-drop ease.",
    color: "text-sky",
    bg: "bg-sky/10",
  },
  {
    icon: Scissors,
    title: "Split PDFs",
    description: "Extract specific pages or split a document at any point. Precise control over every page.",
    color: "text-blue-accent",
    bg: "bg-blue-accent/10",
  },
  {
    icon: Minimize2,
    title: "Compress PDFs",
    description: "Reduce file size by up to 90% without sacrificing visual quality. Share smaller, faster files.",
    color: "text-success",
    bg: "bg-success/10",
  },
  {
    icon: FileOutput,
    title: "Convert Files",
    description: "Transform PDFs to Word, Excel, PowerPoint, and images. Convert back to PDF with one click.",
    color: "text-warning",
    bg: "bg-warning/10",
  },
  {
    icon: Download,
    title: "Export & Download",
    description: "Download your processed files instantly in any format. Batch export multiple documents at once.",
    color: "text-primary",
    bg: "bg-primary/10",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            Everything you need
          </motion.p>
          <motion.h2 variants={fadeUp} className="max-w-2xl text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            A complete toolkit for every PDF task
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">
            Six powerful tools, one seamless platform. Stop switching between apps — everything you need is right here.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="group relative rounded-2xl border border-border bg-canvas-elevated p-6 transition-colors hover:border-primary/30 hover:shadow-glow-sm"
              >
                <div className={cn("mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl", feature.bg)}>
                  <Icon className={cn("h-5 w-5", feature.color)} />
                </div>
                <h3 className="mb-2 text-base font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  Learn more <ArrowRight className="h-3 w-3" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
