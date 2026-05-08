import * as React from "react";
import { cn } from "@/lib/utils";

interface PageContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  padded?: boolean;
}

const maxWidthMap = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-5xl",
  xl: "max-w-6xl",
  "2xl": "max-w-7xl",
  full: "max-w-full",
};

function PageContainer({
  children,
  className,
  maxWidth = "2xl",
  padded = true,
  ...props
}: PageContainerProps) {
  return (
    <main
      className={cn(
        "flex min-h-[calc(100vh-3.5rem)] flex-col",
        className
      )}
      {...props}
    >
      <div
        className={cn(
          "flex-1 w-full mx-auto",
          maxWidthMap[maxWidth],
          padded && "px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
        )}
      >
        {children}
      </div>
    </main>
  );
}

interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}

function PageHeader({ title, description, actions, className, ...props }: PageHeaderProps) {
  return (
    <div
      className={cn("flex items-start justify-between gap-4 mb-8", className)}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
        {description && (
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        )}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </div>
  );
}

export { PageContainer, PageHeader };
