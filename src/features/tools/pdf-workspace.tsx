"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  X, MousePointer2, Type, Highlighter, Pen, Eraser, Square,
  Search, ZoomIn, ZoomOut, Undo2, Redo2,
  Save, Download, FileText, PanelLeft, Loader2,
} from "lucide-react";
import { Tooltip } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/store/editor-store";
import { PdfSearchPanel } from "./pdf-search-panel";
import type { PdfDocumentViewerProps } from "./pdf-viewer";

/* ─── Dynamic import — no SSR ────────────────────────────────── */

const PdfDocumentViewer = dynamic<PdfDocumentViewerProps>(
  () => import("./pdf-viewer").then((m) => m.PdfDocumentViewer),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-1 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground/30" />
      </div>
    ),
  }
);

/* ─── Types ──────────────────────────────────────────────────── */

export interface PdfWorkspaceProps {
  file: File;
  onClose: () => void;
}

/* ─── Toolbar helpers ────────────────────────────────────────── */

import type { ToolId } from "@/store/editor-store";

function ToolBtn({
  icon: Icon,
  label,
  active = false,
  onClick,
  disabled = false,
  className,
}: {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <Tooltip content={label} side="bottom" delayDuration={500}>
      <button
        onClick={onClick}
        disabled={disabled}
        className={cn(
          "flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors",
          "disabled:pointer-events-none disabled:opacity-35",
          active
            ? "bg-primary text-white shadow-glow-sm"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground",
          className
        )}
      >
        <Icon className="h-3.5 w-3.5" />
      </button>
    </Tooltip>
  );
}

const Sep = () => <div className="mx-1.5 h-5 w-px shrink-0 bg-border" />;

const EDIT_TOOLS: { id: ToolId; icon: React.ElementType; label: string }[] = [
  { id: "select", icon: MousePointer2, label: "Select" },
  { id: "text", icon: Type, label: "Add text" },
  { id: "highlight", icon: Highlighter, label: "Highlight" },
  { id: "draw", icon: Pen, label: "Draw" },
  { id: "erase", icon: Eraser, label: "Erase" },
  { id: "shapes", icon: Square, label: "Shapes" },
];

/* ─── Toolbar ────────────────────────────────────────────────── */

function WorkspaceToolbar({ fileName, onClose }: { fileName: string; onClose: () => void }) {
  const {
    activeTool, setActiveTool,
    sidebarOpen, toggleSidebar,
    zoom, zoomIn, zoomOut,
    pageCount, searchOpen, toggleSearch,
  } = useEditorStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-12 shrink-0 items-center gap-0.5 border-b border-border bg-canvas-elevated px-3"
    >
      <ToolBtn icon={PanelLeft} label={sidebarOpen ? "Hide pages" : "Show pages"} onClick={toggleSidebar} active={sidebarOpen} />
      <Sep />

      <div className="flex min-w-0 max-w-[180px] items-center gap-1.5">
        <FileText className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
        <span className="truncate text-xs font-medium text-foreground">{fileName}</span>
        {pageCount > 0 && (
          <Badge variant="default" className="shrink-0 border-border/50 bg-secondary/60 px-1.5 text-[9px] text-muted-foreground">
            {pageCount}p
          </Badge>
        )}
      </div>
      <Sep />

      <ToolBtn icon={Undo2} label="Undo" disabled />
      <ToolBtn icon={Redo2} label="Redo" disabled />
      <Sep />

      <div className="flex items-center gap-0.5 rounded-lg bg-secondary/40 p-0.5">
        {EDIT_TOOLS.map(({ id, icon, label }) => (
          <ToolBtn key={id} icon={icon} label={label} active={activeTool === id} onClick={() => setActiveTool(id)} />
        ))}
      </div>

      <div className="flex-1" />

      <ToolBtn icon={Search} label="Search in document" active={searchOpen} onClick={toggleSearch} />
      <Sep />

      <div className="flex items-center gap-0.5">
        <ToolBtn icon={ZoomOut} label="Zoom out" onClick={zoomOut} disabled={zoom <= 50} />
        <button className="min-w-[48px] rounded-md px-2 py-1 text-center text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          {zoom}%
        </button>
        <ToolBtn icon={ZoomIn} label="Zoom in" onClick={zoomIn} disabled={zoom >= 200} />
      </div>
      <Sep />

      <Button variant="outline" size="sm" className="h-7 gap-1.5 px-2.5 text-xs">
        <Save className="h-3 w-3" />
        <span className="hidden sm:inline">Save</span>
      </Button>
      <Button size="sm" className="h-7 gap-1.5 px-2.5 text-xs">
        <Download className="h-3 w-3" />
        <span className="hidden sm:inline">Download</span>
      </Button>
      <Sep />

      <ToolBtn icon={X} label="Close workspace" onClick={onClose} />
    </motion.div>
  );
}

/* ─── Root Workspace ─────────────────────────────────────────── */

export function PdfWorkspace({ file, onClose }: PdfWorkspaceProps) {
  const { zoom, sidebarOpen, currentPage, pageCount, setCurrentPage, setPageCount, prevPage, nextPage, reset } = useEditorStore();

  React.useEffect(() => { return () => reset(); }, []);

  const handleLoadSuccess = React.useCallback((numPages: number) => {
    setPageCount(numPages);
  }, [setPageCount]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#06090F]"
    >
      <WorkspaceToolbar fileName={file.name} onClose={onClose} />
      <PdfSearchPanel pageCount={pageCount} />

      <PdfDocumentViewer
        file={file}
        activePageIndex={currentPage}
        zoom={zoom}
        sidebarOpen={sidebarOpen}
        pageCount={pageCount}
        onLoadSuccess={handleLoadSuccess}
        onPageSelect={setCurrentPage}
        onPrevPage={prevPage}
        onNextPage={nextPage}
      />
    </motion.div>
  );
}
