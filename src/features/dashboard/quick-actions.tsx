"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Files, Scissors, Minimize2, FileOutput, PenLine, Download } from "lucide-react";
import { stagger, fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/constants/routes";

const actions = [
  { label: "Merge PDFs", icon: Files, description: "Combine multiple files", color: "text-sky", bg: "bg-sky/10", href: ROUTES.tools.pdf },
  { label: "Split PDF", icon: Scissors, description: "Extract pages", color: "text-blue-accent", bg: "bg-blue-accent/10", href: ROUTES.tools.pdf },
  { label: "Compress", icon: Minimize2, description: "Reduce file size", color: "text-success", bg: "bg-success/10", href: ROUTES.tools.pdf },
  { label: "Convert", icon: FileOutput, description: "Change format", color: "text-warning", bg: "bg-warning/10", href: ROUTES.tools.pdf },
  { label: "Edit PDF", icon: PenLine, description: "Annotate & edit", color: "text-primary", bg: "bg-primary/10", href: ROUTES.tools.pdf },
  { label: "Export", icon: Download, description: "Download files", color: "text-muted-foreground", bg: "bg-secondary/60", href: ROUTES.tools.pdf },
];

export function QuickActions() {
  return (
    <motion.div
      variants={stagger(0.05)}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3"
    >
      {actions.map((action) => {
        const Icon = action.icon;
        return (
          <motion.div key={action.label} variants={fadeUp}>
            <Link
              href={action.href}
              className={cn(
                "group flex flex-col gap-2 rounded-xl border border-border bg-canvas-elevated p-4",
                "transition-all duration-200 hover:border-primary/30 hover:shadow-glow-sm hover:-translate-y-px"
              )}
            >
              <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg", action.bg)}>
                <Icon className={cn("h-4 w-4", action.color)} />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">{action.label}</p>
                <p className="text-[11px] text-muted-foreground">{action.description}</p>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
