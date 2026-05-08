"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PdfWorkspace } from "@/features/tools/pdf-workspace";
import {
  Files, Scissors, Minimize2, FileOutput, PenLine,
  ScanText, BrainCircuit, MessageSquare, Download, Globe,
  ArrowRight, Shield, Zap, Lock,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PdfUploadZone } from "@/features/tools/pdf-upload-zone";
import { stagger, fadeUp, scaleIn } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/routes";

/* ─── DATA ─────────────────────────────────────────────────── */

const pdfFeatures = [
  {
    label: "Merge PDFs",
    description: "Combine any number of PDFs into one perfectly ordered document in seconds.",
    icon: Files,
    color: "text-sky",
    bg: "bg-sky/10",
    border: "hover:border-sky/30",
    glow: "hover:shadow-[0_0_20px_rgba(56,189,248,0.08)]",
  },
  {
    label: "Split PDF",
    description: "Extract pages, split by range, or break a document into individual pages.",
    icon: Scissors,
    color: "text-blue-accent",
    bg: "bg-blue-accent/10",
    border: "hover:border-blue-accent/30",
    glow: "hover:shadow-[0_0_20px_rgba(96,165,250,0.08)]",
  },
  {
    label: "Compress PDF",
    description: "Reduce file size by up to 90% while keeping visuals crisp and sharp.",
    icon: Minimize2,
    color: "text-success",
    bg: "bg-success/10",
    border: "hover:border-success/30",
    glow: "hover:shadow-[0_0_20px_rgba(34,197,94,0.08)]",
  },
  {
    label: "Convert PDF",
    description: "Transform PDFs to Word, Excel, PowerPoint, or images — and back again.",
    icon: FileOutput,
    color: "text-warning",
    bg: "bg-warning/10",
    border: "hover:border-warning/30",
    glow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.08)]",
  },
  {
    label: "Edit PDF",
    description: "Add text, annotations, signatures, and redactions directly in your browser.",
    icon: PenLine,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "hover:border-primary/30",
    glow: "hover:shadow-glow-sm",
  },
] as const;

const howItWorks = [
  {
    step: "01",
    title: "Upload your file",
    description: "Drag & drop or click to upload. We accept PDFs, Word, Excel, images, and more.",
  },
  {
    step: "02",
    title: "Choose your action",
    description: "Select the tool that fits your task. Merge, split, compress, convert, or edit.",
  },
  {
    step: "03",
    title: "Download instantly",
    description: "Your processed file is ready in seconds. Download it, or save to your workspace.",
  },
] as const;

const relatedTools = [
  {
    label: "OCR",
    description: "Extract text from scanned documents",
    icon: ScanText,
    color: "text-primary",
    bg: "bg-primary/10",
    href: ROUTES.tools.ocr,
  },
  {
    label: "AI Summary",
    description: "Summarize any document with AI",
    icon: BrainCircuit,
    color: "text-sky",
    bg: "bg-sky/10",
    href: ROUTES.tools.summarize,
  },
  {
    label: "AI Chat",
    description: "Chat with your document using AI",
    icon: MessageSquare,
    color: "text-blue-accent",
    bg: "bg-blue-accent/10",
    href: ROUTES.tools.chat,
  },
  {
    label: "Export",
    description: "Batch export in any format",
    icon: Download,
    color: "text-success",
    bg: "bg-success/10",
    href: ROUTES.tools.export,
  },
  {
    label: "Smart Scraper",
    description: "Extract structured data from docs",
    icon: Globe,
    color: "text-warning",
    bg: "bg-warning/10",
    href: ROUTES.tools.scrape,
  },
] as const;

const trustSignals = [
  { icon: Shield, label: "SSL encrypted" },
  { icon: Lock, label: "Files auto-deleted" },
  { icon: Zap, label: "Processes in seconds" },
] as const;

/* ─── COMPONENTS ────────────────────────────────────────────── */

function HeroSection({ onFileSelected }: { onFileSelected: (file: File) => void }) {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      {/* Background radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(7,68,206,0.18) 0%, transparent 65%)",
        }}
      />
      {/* Dot pattern */}
      <div className="bg-dot pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeUp}>
            <Badge variant="default" className="mb-6 gap-1.5 border border-primary/30 bg-primary/10 text-primary px-3 py-1">
              <Zap className="h-3 w-3" />
              Free PDF Tool — No signup required
            </Badge>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            PDF tools that{" "}
            <span className="text-gradient-brand">just work.</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Merge, split, compress, convert, and edit PDFs — directly in your browser.
            No software. No account. No limits.
          </motion.p>

          {/* Trust signals */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center justify-center gap-4"
          >
            {trustSignals.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Icon className="h-3.5 w-3.5 text-success" />
                {label}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Upload zone */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="show"
          className="mt-10"
        >
          <PdfUploadZone onFilesSelected={(files) => files[0] && onFileSelected(files[0])} />
        </motion.div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-12 text-center"
        >
          <motion.p variants={fadeUp} className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
            All-in-one toolkit
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Five powerful PDF tools, one platform
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Everything you need to work with PDFs — without switching between apps.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {pdfFeatures.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.label}
                variants={fadeUp}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={cn(
                  "group relative flex flex-col gap-4 rounded-2xl border border-border bg-canvas-elevated p-6 transition-all duration-200",
                  tool.border,
                  tool.glow
                )}
              >
                <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl", tool.bg)}>
                  <Icon className={cn("h-5 w-5", tool.color)} />
                </div>

                <div className="flex-1">
                  <h3 className="text-base font-semibold text-foreground">{tool.label}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{tool.description}</p>
                </div>

                <div className={cn(
                  "flex items-center gap-1.5 text-xs font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100",
                  tool.color
                )}>
                  Use tool <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </motion.div>
            );
          })}

          {/* CTA card */}
          <motion.div
            variants={fadeUp}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-canvas-elevated p-6 text-center transition-all hover:border-primary/30"
          >
            <p className="text-sm font-medium text-muted-foreground">More tools coming soon</p>
            <Button variant="ghost" size="sm" asChild>
              <Link href={ROUTES.auth.register}>Join the waitlist →</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  return (
    <section className="border-y border-border bg-canvas-elevated py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-14 text-center"
        >
          <motion.p variants={fadeUp} className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">
            Simple process
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Done in three steps
          </motion.h2>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="relative grid gap-8 sm:grid-cols-3"
        >
          {/* Connecting line (desktop) */}
          <div className="pointer-events-none absolute top-8 left-[calc(16.67%+1.5rem)] right-[calc(16.67%+1.5rem)] hidden h-px bg-gradient-to-r from-border via-primary/30 to-border sm:block" />

          {howItWorks.map((step, i) => (
            <motion.div
              key={step.step}
              variants={fadeUp}
              className="relative flex flex-col items-center text-center"
            >
              {/* Number circle */}
              <div className={cn(
                "relative z-10 mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border text-lg font-bold tracking-tight transition-all",
                i === 0
                  ? "border-primary/40 bg-primary/10 text-primary shadow-glow-sm"
                  : "border-border bg-canvas text-muted-foreground"
              )}>
                {step.step}
                {i === 0 && (
                  <CheckCircle2 className="absolute -right-1.5 -top-1.5 h-5 w-5 rounded-full bg-canvas text-primary" />
                )}
              </div>

              <h3 className="text-sm font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground max-w-[200px]">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function RelatedToolsSection() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mb-10 flex items-end justify-between gap-4"
        >
          <div>
            <motion.p variants={fadeUp} className="mb-1 text-xs font-semibold uppercase tracking-widest text-primary">
              Explore more
            </motion.p>
            <motion.h2 variants={fadeUp} className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              More AI-powered tools
            </motion.h2>
          </div>
          <motion.div variants={fadeUp}>
            <Button variant="ghost" size="sm" asChild>
              <Link href={ROUTES.dashboard}>View all tools →</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={stagger(0.07)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-40px" }}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
        >
          {relatedTools.map((tool) => {
            const Icon = tool.icon;
            return (
              <motion.div key={tool.label} variants={fadeUp} whileHover={{ y: -3, transition: { duration: 0.2 } }}>
                <Link
                  href={tool.href}
                  className="group flex flex-col gap-3 rounded-2xl border border-border bg-canvas-elevated p-5 transition-all hover:border-primary/30 hover:shadow-card"
                >
                  <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", tool.bg)}>
                    <Icon className={cn("h-4 w-4", tool.color)} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{tool.label}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">{tool.description}</p>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Try it <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── PAGE ──────────────────────────────────────────────────── */

export function PdfToolPage() {
  const [activeFile, setActiveFile] = React.useState<File | null>(null);

  return (
    <>
      <AnimatePresence>
        {activeFile && (
          <PdfWorkspace
            key="workspace"
            file={activeFile}
            onClose={() => setActiveFile(null)}
          />
        )}
      </AnimatePresence>

      <motion.main
        animate={activeFile ? { opacity: 0, pointerEvents: "none" } : { opacity: 1, pointerEvents: "auto" }}
        transition={{ duration: 0.2 }}
      >
        <HeroSection onFileSelected={setActiveFile} />
        <FeaturesSection />
        <HowItWorksSection />
        <RelatedToolsSection />
      </motion.main>
    </>
  );
}
