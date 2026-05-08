"use client";

import * as React from "react";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  animate?: boolean;
  delay?: number;
  title?: string;
  description?: string;
  actions?: React.ReactNode;
}

function SectionWrapper({
  children,
  className,
  animate = true,
  delay = 0,
  title,
  description,
  actions,
  ...props
}: SectionWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const content = (
    <>
      {(title || description || actions) && (
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h2 className="text-lg font-semibold tracking-tight text-foreground">{title}</h2>
            )}
            {description && (
              <p className="mt-1 text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          {actions && (
            <div className="flex shrink-0 items-center gap-2">{actions}</div>
          )}
        </div>
      )}
      {children}
    </>
  );

  if (!animate) {
    return (
      <div ref={ref} className={cn("", className)} {...props}>
        {content}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.45, ease: "easeOut", delay }}
      className={cn("", className)}
    >
      {content}
    </motion.div>
  );
}

export { SectionWrapper };
