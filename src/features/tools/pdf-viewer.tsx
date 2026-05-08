"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Document, Page, pdfjs } from "react-pdf";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/store/editor-store";
import { PdfAnnotationLayer } from "./pdf-annotation-layer";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

const BASE_WIDTH = 680;

export interface PdfDocumentViewerProps {
  file: File;
  activePageIndex: number;
  zoom: number;
  sidebarOpen: boolean;
  pageCount: number;
  onLoadSuccess: (numPages: number) => void;
  onPageSelect: (i: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
}

export function PdfDocumentViewer({
  file,
  activePageIndex,
  zoom,
  sidebarOpen,
  pageCount,
  onLoadSuccess,
  onPageSelect,
  onPrevPage,
  onNextPage,
}: PdfDocumentViewerProps) {
  const pageWidth = Math.round(BASE_WIDTH * (zoom / 100));
  const pageHeight = Math.round(pageWidth * 1.414);
  const { activeTool } = useEditorStore();

  return (
    <Document
      file={file}
      onLoadSuccess={({ numPages }) => onLoadSuccess(numPages)}
      onLoadError={console.error}
      loading={null}
    >
      <div className="flex flex-1 overflow-hidden">
        {/* Thumbnail Sidebar */}
        <AnimatePresence initial={false}>
          {sidebarOpen && (
            <motion.aside
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 192, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="shrink-0 overflow-hidden border-r border-border bg-canvas-elevated"
            >
              <div className="flex h-full flex-col overflow-y-auto py-4">
                <p className="mb-3 px-4 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
                  Pages
                </p>
                <div className="flex flex-col items-center gap-3 px-3">
                  {Array.from({ length: pageCount }, (_, i) => (
                    <motion.button
                      key={i}
                      onClick={() => onPageSelect(i)}
                      whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
                      className={cn(
                        "group relative w-full overflow-hidden rounded-lg border bg-white transition-all duration-200",
                        activePageIndex === i
                          ? "border-primary ring-1 ring-primary/30 shadow-glow-sm"
                          : "border-border hover:border-primary/40 hover:shadow-card"
                      )}
                    >
                      <Page
                        pageNumber={i + 1}
                        width={148}
                        renderTextLayer={false}
                        renderAnnotationLayer={false}
                        loading={
                          <div className="flex aspect-[1/1.4] w-full items-center justify-center bg-white">
                            <Loader2 className="h-3 w-3 animate-spin text-slate-300" />
                          </div>
                        }
                      />
                      <div
                        className={cn(
                          "absolute bottom-0 left-0 right-0 py-0.5 text-center text-[8px] font-semibold transition-all",
                          activePageIndex === i
                            ? "bg-primary/15 text-primary"
                            : "bg-black/25 text-white/70 opacity-0 group-hover:opacity-100"
                        )}
                      >
                        {i + 1}
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Preview */}
        <div className="relative flex-1 overflow-hidden">
          <div className="absolute inset-0 overflow-auto">
            <div
              className="flex min-h-full justify-center"
              style={{ padding: "52px 48px", minWidth: pageWidth + 96, alignItems: "flex-start" }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePageIndex}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="relative shrink-0 overflow-hidden rounded-[2px]"
                  style={{
                    boxShadow:
                      "0 2px 6px rgba(0,0,0,0.4), 0 10px 40px rgba(0,0,0,0.65), 0 28px 80px rgba(0,0,0,0.4)",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 z-10 rounded-[2px]"
                    style={{ boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.07)" }}
                  />
                  <Page
                    pageNumber={activePageIndex + 1}
                    width={pageWidth}
                    renderTextLayer={activeTool === "select"}
                    renderAnnotationLayer={false}
                    loading={
                      <div
                        className="flex items-center justify-center bg-white"
                        style={{ width: pageWidth, height: pageHeight }}
                      >
                        <Loader2 className="h-8 w-8 animate-spin text-slate-300" />
                      </div>
                    }
                  />
                  <PdfAnnotationLayer
                    page={activePageIndex}
                    width={pageWidth}
                    height={pageHeight}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Floating page nav */}
          <div className="pointer-events-none absolute bottom-5 left-0 right-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.3 }}
              className="pointer-events-auto flex items-center gap-1 rounded-xl border border-border/70 bg-canvas-elevated/90 px-1.5 py-1.5 shadow-float backdrop-blur-md"
            >
              <button
                onClick={onPrevPage}
                disabled={activePageIndex === 0}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="min-w-[72px] px-1 text-center text-xs font-medium text-foreground">
                <span>{activePageIndex + 1}</span>
                <span className="text-muted-foreground"> / {pageCount || "…"}</span>
              </div>
              <button
                onClick={onNextPage}
                disabled={!pageCount || activePageIndex >= pageCount - 1}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </Document>
  );
}
