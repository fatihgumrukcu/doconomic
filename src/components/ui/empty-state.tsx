"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
    variant?: "default" | "brand" | "outline";
  };
  secondaryAction?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
  size?: "sm" | "default" | "lg";
}

const sizeMap = {
  sm: {
    wrapper: "py-10",
    icon: "h-10 w-10",
    iconWrapper: "h-14 w-14",
    title: "text-base",
    desc: "text-sm",
  },
  default: {
    wrapper: "py-16",
    icon: "h-12 w-12",
    iconWrapper: "h-20 w-20",
    title: "text-lg",
    desc: "text-sm",
  },
  lg: {
    wrapper: "py-24",
    icon: "h-14 w-14",
    iconWrapper: "h-24 w-24",
    title: "text-xl",
    desc: "text-base",
  },
};

function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  className,
  size = "default",
}: EmptyStateProps) {
  const s = sizeMap[size];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "flex flex-col items-center justify-center text-center",
        s.wrapper,
        className
      )}
    >
      {icon && (
        <div
          className={cn(
            "mb-5 flex items-center justify-center rounded-2xl border border-border bg-secondary/50",
            "[&_svg]:text-muted-foreground",
            s.iconWrapper,
            `[&_svg]:${s.icon}`
          )}
        >
          {icon}
        </div>
      )}

      <h3 className={cn("font-semibold text-foreground", s.title)}>{title}</h3>

      {description && (
        <p className={cn("mt-1.5 max-w-sm text-muted-foreground leading-relaxed", s.desc)}>
          {description}
        </p>
      )}

      {(action || secondaryAction) && (
        <div className="mt-6 flex items-center gap-3">
          {action && (
            <Button
              variant={action.variant ?? "default"}
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          )}
          {secondaryAction && (
            <Button variant="ghost" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
}

export { EmptyState };
