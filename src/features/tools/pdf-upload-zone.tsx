"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, FileSpreadsheet, ImageIcon, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { formatBytes } from "@/lib/utils";

interface UploadedFile {
  name: string;
  size: number;
  id: string;
}

interface PdfUploadZoneProps {
  onFilesSelected?: (files: File[]) => void;
  className?: string;
  accept?: string;
  multiple?: boolean;
}

export function PdfUploadZone({
  onFilesSelected,
  className,
  accept = ".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png",
  multiple = true,
}: PdfUploadZoneProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [files, setFiles] = React.useState<UploadedFile[]>([]);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFiles = (incoming: FileList | null) => {
    if (!incoming) return;
    const arr = Array.from(incoming);
    const mapped: UploadedFile[] = arr.map((f) => ({
      name: f.name,
      size: f.size,
      id: `${f.name}-${f.size}-${Date.now()}`,
    }));
    setFiles((prev) => [...prev, ...mapped]);
    onFilesSelected?.(arr);
  };

  const removeFile = (id: string) => setFiles((prev) => prev.filter((f) => f.id !== id));

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const isEmpty = files.length === 0;

  return (
    <div className={cn("space-y-3", className)}>
      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => isEmpty && inputRef.current?.click()}
        className={cn(
          "relative flex min-h-[260px] flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all duration-300",
          isEmpty ? "cursor-pointer" : "cursor-default",
          isDragging
            ? "border-primary bg-primary/5 shadow-glow"
            : isEmpty
            ? "border-border bg-canvas-elevated hover:border-primary/50 hover:bg-primary/[0.03] hover:shadow-glow-sm"
            : "border-primary/30 bg-canvas-elevated"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          multiple={multiple}
          accept={accept}
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />

        {/* Radial glow */}
        <div
          className={cn(
            "pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300",
            isDragging ? "opacity-100" : "opacity-0"
          )}
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(7,68,206,0.12) 0%, transparent 70%)",
          }}
        />

        <AnimatePresence mode="wait">
          {isEmpty ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center px-6 text-center"
            >
              {/* Icon */}
              <motion.div
                animate={isDragging ? { scale: 1.12, y: -6 } : { scale: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border transition-all duration-300",
                  isDragging
                    ? "border-primary/40 bg-primary/15 shadow-glow-sm"
                    : "border-border bg-secondary/40 group-hover:border-primary/20"
                )}
              >
                <Upload
                  className={cn(
                    "h-9 w-9 transition-colors duration-300",
                    isDragging ? "text-primary" : "text-muted-foreground"
                  )}
                />
              </motion.div>

              {/* Text */}
              <p className="text-base font-semibold text-foreground">
                {isDragging ? "Drop your files here" : "Drag & drop your PDFs here"}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">
                or{" "}
                <span className="cursor-pointer font-medium text-primary underline-offset-2 hover:underline">
                  browse to upload
                </span>
              </p>

              {/* Format chips */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {[
                  { icon: FileText, label: "PDF" },
                  { icon: FileSpreadsheet, label: "Excel" },
                  { icon: ImageIcon, label: "Image" },
                  { icon: FileText, label: "Word" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-1.5 rounded-lg border border-border bg-secondary/30 px-2.5 py-1"
                  >
                    <Icon className="h-3 w-3 text-muted-foreground" />
                    <span className="text-[11px] font-medium text-muted-foreground">{label}</span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[11px] text-muted-foreground/50">
                Max 500 MB per file · No registration required
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="files"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full px-5 py-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-medium text-foreground">
                  {files.length} file{files.length > 1 ? "s" : ""} selected
                </p>
                <button
                  onClick={() => inputRef.current?.click()}
                  className="text-xs font-medium text-primary hover:underline underline-offset-2"
                >
                  + Add more
                </button>
              </div>
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                <AnimatePresence>
                  {files.map((f) => (
                    <motion.div
                      key={f.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.2 }}
                      className="flex items-center gap-3 rounded-xl border border-border bg-secondary/30 px-3 py-2.5"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                      <div className="flex-1 min-w-0">
                        <p className="truncate text-xs font-medium text-foreground">{f.name}</p>
                        <p className="text-[10px] text-muted-foreground">{formatBytes(f.size)}</p>
                      </div>
                      <button
                        onClick={() => removeFile(f.id)}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action */}
      {!isEmpty && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="flex items-center gap-3"
        >
          <Button className="flex-1 sm:flex-none sm:px-8">
            Process Files
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setFiles([])}>
            Clear all
          </Button>
        </motion.div>
      )}
    </div>
  );
}
