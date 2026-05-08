"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Upload, ArrowRight, TrendingDown, CheckCircle, Sparkles, FileText, PenLine, Scissors, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger, float, floatDelayed } from "@/lib/animations";
import { ROUTES } from "@/constants/routes";

function DocMockup() {
  return (
    <div className="relative mx-auto w-full max-w-2xl">
      {/* Main app window */}
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
        className="rounded-2xl border border-border/60 bg-canvas-elevated shadow-float overflow-hidden"
        style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.04), 0 32px 80px rgba(0,0,0,0.6), 0 0 60px rgba(7,68,206,0.12)" }}
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-3 border-b border-border/60 bg-canvas px-4 py-3">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-[#FF5F57]" />
            <div className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
            <div className="h-3 w-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex flex-1 items-center gap-2 rounded-md bg-secondary/50 px-3 py-1">
            <div className="h-3 w-3 rounded-sm bg-primary/40" />
            <span className="text-[11px] text-muted-foreground/60">app.doconomic.com/editor</span>
          </div>
          <div className="flex gap-1.5">
            {[PenLine, Scissors, Minimize2].map((Icon, i) => (
              <div key={i} className="flex h-6 w-6 items-center justify-center rounded-md bg-secondary/50 hover:bg-secondary cursor-pointer transition-colors">
                <Icon className="h-3 w-3 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        {/* Editor area */}
        <div className="flex h-52 sm:h-64">
          {/* Tool sidebar */}
          <div className="hidden sm:flex w-12 flex-col items-center gap-2 border-r border-border/60 bg-canvas py-3">
            {[FileText, PenLine, Scissors, Minimize2, Upload].map((Icon, i) => (
              <button key={i} className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${i === 0 ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"}`}>
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          {/* Document */}
          <div className="flex flex-1 items-center justify-center bg-secondary/10 p-4 sm:p-6">
            <div className="w-full max-w-[220px] rounded-lg bg-white p-5 shadow-[0_4px_24px_rgba(0,0,0,0.25)]">
              <div className="mb-3 h-3 w-2/3 rounded bg-gray-700" />
              <div className="space-y-1.5">
                {[100, 88, 94, 72, 96].map((w, i) => (
                  <div key={i} className="h-2 rounded bg-gray-200" style={{ width: `${w}%` }} />
                ))}
                <div className="h-2 w-4/5 rounded bg-blue-200" />
                <div className="h-2 rounded bg-gray-200" style={{ width: "90%" }} />
              </div>
              <div className="my-3 h-14 rounded-md bg-gray-100" />
              <div className="space-y-1.5">
                {[82, 96, 68, 90].map((w, i) => (
                  <div key={i} className="h-2 rounded bg-gray-200" style={{ width: `${w}%` }} />
                ))}
              </div>
            </div>
          </div>

          {/* Properties panel */}
          <div className="hidden lg:block w-40 border-l border-border/60 bg-canvas p-3 space-y-2">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">Properties</p>
            {["Font size", "Alignment", "Spacing"].map((label) => (
              <div key={label}>
                <p className="text-[10px] text-muted-foreground/60 mb-1">{label}</p>
                <div className="h-6 rounded-md bg-secondary/60" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Floating card: Compressed */}
      <motion.div
        {...float}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0, ...float.animate }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute -right-4 top-8 z-10 rounded-xl border border-border bg-card/90 p-3 shadow-float backdrop-blur-sm hidden sm:block"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-success/10">
            <TrendingDown className="h-4 w-4 text-success" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Compressed</p>
            <p className="text-xs font-semibold text-foreground">2.4 MB → 340 KB</p>
          </div>
        </div>
      </motion.div>

      {/* Floating card: Merged */}
      <motion.div
        {...floatDelayed}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0, ...floatDelayed.animate }}
        transition={{ delay: 1.1, duration: 0.5 }}
        className="absolute -left-4 bottom-10 z-10 rounded-xl border border-border bg-card/90 p-3 shadow-float backdrop-blur-sm hidden sm:block"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <CheckCircle className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Merge complete</p>
            <p className="text-xs font-semibold text-foreground">3 files combined</p>
          </div>
        </div>
      </motion.div>

      {/* Floating card: AI */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.5 }}
        className="absolute left-1/2 -bottom-5 z-10 -translate-x-1/2 rounded-xl border border-primary/20 bg-card/90 px-3 py-2 shadow-float backdrop-blur-sm hidden md:flex items-center gap-2"
      >
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        <span className="text-xs font-medium text-foreground">AI summary ready</span>
        <span className="text-[10px] text-muted-foreground">· 3 key points extracted</span>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-canvas pt-16">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/4 rounded-full bg-primary/8 blur-[120px]" />
        <div className="absolute left-1/4 top-1/3 h-[300px] w-[400px] rounded-full bg-sky/5 blur-[80px]" />
      </div>

      {/* Grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-dot opacity-30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.1, 0.1)}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeUp}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1.5 text-xs font-medium text-primary">
              <Sparkles className="h-3 w-3" />
              PDF Intelligence Platform
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="max-w-4xl text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          >
            Your PDFs,{" "}
            <span className="text-gradient-brand">Perfectly Managed</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg leading-relaxed"
          >
            Edit, merge, split, compress, and convert PDFs in seconds.
            No software. No friction. Built for teams who demand more.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            <Button variant="brand" size="lg" asChild className="w-full sm:w-auto">
              <Link href={ROUTES.auth.register}>
                <Upload className="h-4 w-4" />
                Upload PDF — free
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto">
              <Link href="#showcase">
                See it in action <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-3 text-xs text-muted-foreground/60">
            No credit card required · 5 free operations/month
          </motion.p>

          {/* Hero visual */}
          <motion.div variants={fadeUp} className="mt-16 w-full pb-10 sm:pb-16">
            <DocMockup />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
