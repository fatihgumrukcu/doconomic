"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FileText, MoreHorizontal, Download, Trash2, ExternalLink, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dropdown, DropdownTrigger, DropdownContent, DropdownItem, DropdownSeparator } from "@/components/ui/dropdown";
import { Spinner } from "@/components/ui/spinner";
import { EmptyState } from "@/components/ui/empty-state";
import { stagger, fadeUp } from "@/lib/animations";
import { formatBytes } from "@/lib/utils";
import { mockDocuments } from "@/features/documents/mock-data";
import { ROUTES } from "@/constants/routes";
import type { Document } from "@/types";

const statusConfig: Record<Document["status"], { label: string; variant: "success" | "default" | "destructive" }> = {
  ready: { label: "Ready", variant: "success" },
  processing: { label: "Processing", variant: "default" },
  error: { label: "Failed", variant: "destructive" },
};

function DocRow({ doc }: { doc: Document }) {
  const status = statusConfig[doc.status];
  const date = new Date(doc.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <motion.div
      variants={fadeUp}
      className="group flex items-center gap-4 rounded-xl border border-transparent px-4 py-3 transition-all hover:border-border hover:bg-canvas-elevated"
    >
      {/* Icon */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary/40">
        {doc.status === "processing" ? (
          <Spinner size="sm" />
        ) : (
          <FileText className="h-4 w-4 text-muted-foreground" />
        )}
      </div>

      {/* Name */}
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{doc.name}</p>
        <p className="text-xs text-muted-foreground">
          {formatBytes(doc.size)} · {doc.pageCount} pages
        </p>
      </div>

      {/* Status */}
      <Badge variant={status.variant} className="hidden sm:flex shrink-0">
        {status.label}
      </Badge>

      {/* Date */}
      <div className="hidden md:flex items-center gap-1 text-xs text-muted-foreground shrink-0">
        <Clock className="h-3 w-3" />
        {date}
      </div>

      {/* Actions */}
      <Dropdown>
        <DropdownTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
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
    </motion.div>
  );
}

export function RecentDocuments() {
  const docs = mockDocuments.slice(0, 5);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">Recent Documents</h2>
        <Button variant="ghost" size="sm" asChild>
          <Link href={ROUTES.dashboard + "/documents"}>View all →</Link>
        </Button>
      </div>

      {docs.length === 0 ? (
        <EmptyState
          icon={<FileText />}
          title="No documents yet"
          description="Upload your first PDF to get started."
          size="sm"
          action={{ label: "Upload PDF", onClick: () => {} }}
        />
      ) : (
        <motion.div
          variants={stagger(0.05)}
          initial="hidden"
          animate="show"
          className="-mx-2"
        >
          {docs.map((doc) => (
            <DocRow key={doc.id} doc={doc} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
