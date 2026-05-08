"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Upload, FileText, ImageIcon, FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";

interface UploadZoneProps {
  onFilesSelected?: (files: File[]) => void;
}

export function UploadZone({ onFilesSelected }: UploadZoneProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length) onFilesSelected?.(files);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={cn(
        "group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-200",
        isDragging
          ? "border-primary bg-primary/5 shadow-glow-sm"
          : "border-border bg-canvas-elevated hover:border-primary/50 hover:bg-primary/3"
      )}
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
        className="sr-only"
        onChange={(e) => {
          const files = Array.from(e.target.files ?? []);
          if (files.length) onFilesSelected?.(files);
        }}
      />

      {/* Icon */}
      <motion.div
        animate={isDragging ? { scale: 1.1, y: -4 } : { scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border transition-colors",
          isDragging ? "border-primary/30 bg-primary/15" : "border-border bg-secondary/50 group-hover:border-primary/20 group-hover:bg-primary/5"
        )}
      >
        <Upload className={cn("h-7 w-7 transition-colors", isDragging ? "text-primary" : "text-muted-foreground group-hover:text-primary")} />
      </motion.div>

      <p className="text-sm font-semibold text-foreground">
        {isDragging ? "Drop files here" : "Upload documents"}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Drag & drop or{" "}
        <span className="text-primary">browse files</span>
      </p>

      {/* Supported formats */}
      <div className="mt-5 flex items-center gap-2.5">
        {[
          { icon: FileText, label: "PDF" },
          { icon: FileSpreadsheet, label: "Excel" },
          { icon: ImageIcon, label: "Image" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-1 rounded-md border border-border bg-secondary/30 px-2 py-1">
            <Icon className="h-3 w-3 text-muted-foreground" />
            <span className="text-[10px] text-muted-foreground">{label}</span>
          </div>
        ))}
        <span className="text-[10px] text-muted-foreground/60">+more</span>
      </div>

      <p className="mt-3 text-[10px] text-muted-foreground/50">Max 500 MB per file</p>
    </div>
  );
}
