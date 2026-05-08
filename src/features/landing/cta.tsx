"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Upload, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fadeUp, stagger } from "@/lib/animations";
import { ROUTES } from "@/constants/routes";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-canvas py-24 sm:py-32">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center"
        >
          <motion.div variants={fadeUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3.5 py-1.5 text-xs font-medium text-primary">
            Start in 30 seconds
          </motion.div>

          <motion.h2 variants={fadeUp} className="max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Ready to simplify{" "}
            <span className="text-gradient-brand">your PDF workflow?</span>
          </motion.h2>

          <motion.p variants={fadeUp} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Join thousands of teams who already manage their documents smarter with Doconomic. Free to start, no credit card required.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <Button variant="brand" size="xl" asChild>
              <Link href={ROUTES.auth.register}>
                <Upload className="h-5 w-5" />
                Upload your first PDF
              </Link>
            </Button>
            <Button variant="ghost" size="xl" asChild>
              <Link href="#pricing">
                View pricing <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-4 text-xs text-muted-foreground/50">
            5 free operations · No credit card · Cancel anytime
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
