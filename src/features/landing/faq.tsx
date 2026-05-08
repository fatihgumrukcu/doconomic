"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { fadeUp, stagger } from "@/lib/animations";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Is Doconomic free to use?",
    a: "Yes. Our Free plan includes 5 PDF operations per month with no credit card required. Upgrade to Pro for unlimited operations and advanced features.",
  },
  {
    q: "What file formats does Doconomic support?",
    a: "We support PDF, Word (.docx), Excel (.xlsx), PowerPoint (.pptx), JPEG, PNG, and TIFF. Convert any of these to and from PDF in seconds.",
  },
  {
    q: "Is my data secure and private?",
    a: "Absolutely. All files are encrypted in transit and at rest. Your documents are automatically deleted from our servers within 24 hours of processing. We never read or analyze your document content.",
  },
  {
    q: "Can I use Doconomic with my team?",
    a: "Our Enterprise plan includes team management, role-based permissions, shared file libraries, SSO/SAML integration, and a dedicated account manager.",
  },
  {
    q: "Do I need to install any software?",
    a: "No. Doconomic runs entirely in your browser — on any device. No plugins, extensions, or desktop apps required. Works on Mac, Windows, Linux, iOS, and Android.",
  },
  {
    q: "What are the file size limits?",
    a: "Free plan: 10 MB per file. Pro plan: 500 MB per file. Enterprise plan: no limit. Need to process larger files? Contact our sales team for a custom solution.",
  },
];

export function FAQ() {
  const [open, setOpen] = React.useState<number | null>(null);

  return (
    <section id="faq" className="bg-canvas py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14 flex flex-col items-center text-center"
        >
          <motion.p variants={fadeUp} className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
            FAQ
          </motion.p>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base leading-relaxed text-muted-foreground">
            Can&apos;t find what you&apos;re looking for?{" "}
            <a href="mailto:hello@doconomic.com" className="text-primary hover:underline">Reach out to us</a>.
          </motion.p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-2"
        >
          {faqs.map((faq, i) => (
            <motion.div key={i} variants={fadeUp}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className={cn(
                  "w-full rounded-xl border px-5 py-4 text-left transition-all duration-200",
                  open === i
                    ? "border-primary/30 bg-canvas-elevated"
                    : "border-border bg-canvas-elevated hover:border-primary/20"
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm font-semibold text-foreground">{faq.q}</span>
                  <span className="shrink-0 text-muted-foreground">
                    {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </div>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
