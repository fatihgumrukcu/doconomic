"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Search, LayoutGrid, List, Download, Trash2, ExternalLink, MoreHorizontal, Clock, Filter } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/page-container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/ui/empty-state";
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { Spinner } from "@/components/ui/spinner";
import { stagger, fadeUp } from "@/lib/animations";
import { formatBytes } from "@/lib/utils";
import { mockDocuments } from "@/features/documents/mock-data";
import { cn } from "@/lib/utils";
import type { Document } from "@/types";

const statusConfig: Record<Document["status"], { label: string; variant: "success" | "default" | "destructive" }> = {
  ready: { label: "Ready", variant: "success" },
  processing: { label: "Processing", variant: "default" },
  error: { label: "Failed", variant: "destructive" },
};

function DocumentCard({ doc }: { doc: Document }) {
  const status = statusConfig[doc.status];
  const date = new Date(doc.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <motion.div
      variants={fadeUp}
      className="group relative rounded-2xl border border-border bg-canvas-elevated p-4 transition-all hover:border-primary/30 hover:shadow-card"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary/40">
          {doc.status === "processing" ? (
            <Spinner size="sm" />
          ) : (
            <FileText className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
        <Dropdown>
          <DropdownTrigger asChild>
            <Button
              variant="ghost"
              size="icon-sm"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownTrigger>
          <DropdownContent align="end">
            <DropdownItem icon={<ExternalLink />}>Open</DropdownItem>
            <DropdownItem icon={<Download />}>Download</DropdownItem>
            <DropdownSeparator />
            <DropdownItem icon={<Trash2 />} destructive>Delete</DropdownItem>
          </DropdownContent>
        </Dropdown>
      </div>

      {/* Name */}
      <p className="mt-3 line-clamp-2 text-sm font-medium text-foreground leading-snug">{doc.name}</p>

      {/* Meta */}
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
        <span>{formatBytes(doc.size)}</span>
        <span>·</span>
        <span>{doc.pageCount} pages</span>
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between">
        <Badge variant={status.variant} className="text-[10px]">{status.label}</Badge>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Clock className="h-3 w-3" />
          {date}
        </div>
      </div>
    </motion.div>
  );
}

function DocumentRow({ doc }: { doc: Document }) {
  const status = statusConfig[doc.status];
  const date = new Date(doc.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <motion.div
      variants={fadeUp}
      className="group flex items-center gap-4 rounded-xl border border-transparent px-4 py-3 transition-all hover:border-border hover:bg-canvas-elevated"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/40">
        {doc.status === "processing" ? <Spinner size="sm" /> : <FileText className="h-4 w-4 text-muted-foreground" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{doc.name}</p>
        <p className="text-xs text-muted-foreground">{formatBytes(doc.size)} · {doc.pageCount} pages</p>
      </div>
      <Badge variant={status.variant} className="hidden sm:flex shrink-0">{status.label}</Badge>
      <div className="hidden md:flex items-center gap-1 text-xs text-muted-foreground shrink-0">
        <Clock className="h-3 w-3" />{date}
      </div>
      <Dropdown>
        <DropdownTrigger asChild>
          <Button variant="ghost" size="icon-sm" className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownTrigger>
        <DropdownContent align="end">
          <DropdownItem icon={<ExternalLink />}>Open</DropdownItem>
          <DropdownItem icon={<Download />}>Download</DropdownItem>
          <DropdownSeparator />
          <DropdownItem icon={<Trash2 />} destructive>Delete</DropdownItem>
        </DropdownContent>
      </Dropdown>
    </motion.div>
  );
}

function DocumentsSkeleton({ view }: { view: "grid" | "list" }) {
  if (view === "grid") {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-2xl border border-border bg-canvas-elevated p-4 space-y-3">
            <Skeleton className="h-10 w-10 rounded-xl" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
            <div className="flex justify-between">
              <Skeleton className="h-5 w-14 rounded-full" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-1">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-4 py-3">
          <Skeleton className="h-9 w-9 rounded-lg shrink-0" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-48" />
            <Skeleton className="h-3 w-32" />
          </div>
          <Skeleton className="h-5 w-16 rounded-full hidden sm:block" />
          <Skeleton className="h-3 w-20 hidden md:block" />
        </div>
      ))}
    </div>
  );
}

export function DocumentsPage() {
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [search, setSearch] = React.useState("");
  const [loading] = React.useState(false);

  const filtered = mockDocuments.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageContainer>
      <PageHeader
        title="Documents"
        description={`${mockDocuments.length} documents in your workspace`}
        actions={
          <Button>Upload PDF</Button>
        }
      />

      {/* Toolbar */}
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="w-full rounded-lg border border-border bg-canvas-elevated py-2 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm">
            <Filter className="h-3.5 w-3.5 mr-1.5" />
            Filter
          </Button>
          <div className="flex items-center rounded-lg border border-border bg-canvas-elevated p-0.5">
            <button
              onClick={() => setView("grid")}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                view === "grid" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setView("list")}
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                view === "list" ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <DocumentsSkeleton view={view} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<FileText />}
          title={search ? "No results found" : "No documents yet"}
          description={search ? `No documents match "${search}"` : "Upload your first PDF to get started."}
          action={search ? { label: "Clear search", onClick: () => setSearch("") } : { label: "Upload PDF", onClick: () => {} }}
        />
      ) : (
        <AnimatePresence mode="wait">
          {view === "grid" ? (
            <motion.div
              key="grid"
              variants={stagger(0.04)}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filtered.map((doc) => (
                <DocumentCard key={doc.id} doc={doc} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              variants={stagger(0.04)}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0 }}
              className="-mx-2"
            >
              {filtered.map((doc) => (
                <DocumentRow key={doc.id} doc={doc} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </PageContainer>
  );
}
