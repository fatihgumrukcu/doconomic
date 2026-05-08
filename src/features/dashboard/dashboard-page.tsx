"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, HardDrive, Zap, Clock } from "lucide-react";
import { PdfWorkspace } from "@/features/tools/pdf-workspace";
import { PageContainer, PageHeader } from "@/components/layout/page-container";
import { StatCard } from "@/features/dashboard/stat-card";
import { UploadZone } from "@/features/dashboard/upload-zone";
import { QuickActions } from "@/features/dashboard/quick-actions";
import { RecentDocuments } from "@/features/dashboard/recent-documents";
import { stagger, fadeUp } from "@/lib/animations";

const stats = [
  {
    label: "Total Documents",
    value: "47",
    icon: FileText,
    trend: { value: "+12%", positive: true, label: "vs last month" },
    iconColor: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    label: "Storage Used",
    value: "234 MB",
    icon: HardDrive,
    progress: { value: 234, max: 500, label: "234 MB of 500 MB used" },
    iconColor: "text-sky",
    iconBg: "bg-sky/10",
  },
  {
    label: "Operations Today",
    value: "23",
    icon: Zap,
    progress: { value: 23, max: 50, label: "23 of 50 daily operations" },
    iconColor: "text-warning",
    iconBg: "bg-warning/10",
  },
  {
    label: "Avg. Process Time",
    value: "1.4s",
    icon: Clock,
    trend: { value: "-0.3s", positive: true, label: "faster than yesterday" },
    iconColor: "text-success",
    iconBg: "bg-success/10",
  },
] as const;

export function DashboardPage() {
  const [activeFile, setActiveFile] = React.useState<File | null>(null);

  return (
    <>
      <AnimatePresence>
        {activeFile && (
          <PdfWorkspace
            key="workspace"
            file={activeFile}
            onClose={() => setActiveFile(null)}
          />
        )}
      </AnimatePresence>

    <PageContainer>
      <PageHeader
        title="Dashboard"
        description="Welcome back, Alex. Here's what's happening today."
      />

      {/* Stats */}
      <motion.div
        variants={stagger(0.06)}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </motion.div>

      {/* Main content */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <UploadZone onFilesSelected={(files) => files[0] && setActiveFile(files[0])} />
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="rounded-2xl border border-border bg-canvas-elevated p-5"
          >
            <h2 className="mb-4 text-sm font-semibold text-foreground">Quick Actions</h2>
            <QuickActions />
          </motion.div>
        </div>

        {/* Right column */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="rounded-2xl border border-border bg-canvas-elevated p-5"
        >
          <RecentDocuments />
        </motion.div>
      </div>
    </PageContainer>
    </>
  );
}
