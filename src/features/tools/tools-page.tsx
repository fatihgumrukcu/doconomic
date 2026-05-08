"use client";

import { motion } from "framer-motion";
import { Files, Scissors, Minimize2, FileOutput, PenLine, Download, Upload, ArrowRight } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { stagger, fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const tools = [
  {
    label: "Merge PDFs",
    description: "Combine multiple PDF files into a single document. Reorder pages and set merge preferences.",
    icon: Files,
    color: "text-sky",
    bg: "bg-sky/10",
    border: "border-sky/20",
    badge: "Popular",
    badgeVariant: "brand" as const,
    accepts: "Multiple PDFs",
  },
  {
    label: "Split PDF",
    description: "Extract specific pages or split a PDF into multiple files by page ranges.",
    icon: Scissors,
    color: "text-blue-accent",
    bg: "bg-blue-accent/10",
    border: "border-blue-accent/20",
    badge: null,
    accepts: "Single PDF",
  },
  {
    label: "Compress PDF",
    description: "Reduce file size while maintaining quality. Choose between low, medium, and high compression.",
    icon: Minimize2,
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
    badge: null,
    accepts: "Single PDF",
  },
  {
    label: "Convert",
    description: "Convert PDFs to Word, Excel, PowerPoint, or images. Supports batch conversion.",
    icon: FileOutput,
    color: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/20",
    badge: "New",
    badgeVariant: "success" as const,
    accepts: "PDF or Office file",
  },
  {
    label: "Edit PDF",
    description: "Add text, annotations, highlights, and signatures. Redact sensitive information.",
    icon: PenLine,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
    badge: null,
    accepts: "Single PDF",
  },
  {
    label: "Export & Download",
    description: "Batch download your processed documents. Choose format and compression settings.",
    icon: Download,
    color: "text-muted-foreground",
    bg: "bg-secondary/60",
    border: "border-border",
    badge: null,
    accepts: "Any document",
  },
] as const;

function ToolCard({ tool }: { tool: typeof tools[number] }) {
  const Icon = tool.icon;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={cn(
        "group relative flex flex-col gap-4 rounded-2xl border bg-canvas-elevated p-6 transition-all hover:shadow-card",
        tool.border
      )}
    >
      {/* Badge */}
      {"badge" in tool && tool.badge && (
        <div className="absolute right-4 top-4">
          <Badge variant={tool.badgeVariant ?? "default"} className="text-[10px]">
            {tool.badge}
          </Badge>
        </div>
      )}

      {/* Icon */}
      <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl", tool.bg)}>
        <Icon className={cn("h-6 w-6", tool.color)} />
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-foreground">{tool.label}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{tool.description}</p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 rounded-md border border-border bg-secondary/30 px-2 py-1">
          <Upload className="h-3 w-3 text-muted-foreground" />
          <span className="text-[10px] text-muted-foreground">{tool.accepts}</span>
        </div>
        <Button variant="ghost" size="sm" className={cn("gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity", tool.color)}>
          Open <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </motion.div>
  );
}

export function ToolsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="PDF Tools"
        description="Powerful tools to edit, convert, and manage your documents."
      />

      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {tools.map((tool) => (
          <ToolCard key={tool.label} tool={tool} />
        ))}
      </motion.div>
    </PageContainer>
  );
}
