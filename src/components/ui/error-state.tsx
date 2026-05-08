"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  error?: Error | string | null;
  onRetry?: () => void;
  onHome?: () => void;
  className?: string;
  inline?: boolean;
}

function ErrorState({
  title = "Something went wrong",
  description = "An unexpected error occurred. Please try again.",
  error,
  onRetry,
  onHome,
  className,
  inline = false,
}: ErrorStateProps) {
  const errorMessage =
    error instanceof Error ? error.message : typeof error === "string" ? error : null;

  if (inline) {
    return (
      <div
        className={cn(
          "flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3",
          className
        )}
      >
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-destructive">{title}</p>
          {errorMessage && (
            <p className="mt-0.5 text-xs text-destructive/80 truncate">{errorMessage}</p>
          )}
        </div>
        {onRetry && (
          <Button variant="ghost" size="icon-sm" onClick={onRetry} className="shrink-0 text-destructive hover:bg-destructive/10">
            <RefreshCw className="h-3.5 w-3.5" />
          </Button>
        )}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "flex flex-col items-center justify-center py-16 text-center",
        className
      )}
    >
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-destructive/30 bg-destructive/10">
        <AlertTriangle className="h-10 w-10 text-destructive" />
      </div>

      <h3 className="text-lg font-semibold text-foreground">{title}</h3>

      <p className="mt-1.5 max-w-sm text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>

      {errorMessage && (
        <p className="mt-3 max-w-sm rounded-lg border border-border bg-secondary/50 px-3 py-2 font-mono text-xs text-muted-foreground">
          {errorMessage}
        </p>
      )}

      <div className="mt-6 flex items-center gap-3">
        {onRetry && (
          <Button variant="default" onClick={onRetry}>
            <RefreshCw className="h-4 w-4" />
            Try Again
          </Button>
        )}
        {onHome && (
          <Button variant="ghost" onClick={onHome}>
            <Home className="h-4 w-4" />
            Go Home
          </Button>
        )}
      </div>
    </motion.div>
  );
}

export { ErrorState };
