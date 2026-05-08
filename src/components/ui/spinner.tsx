import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const spinnerVariants = cva("animate-spin rounded-full border-2 border-current border-t-transparent", {
  variants: {
    size: {
      xs: "h-3 w-3",
      sm: "h-4 w-4",
      default: "h-5 w-5",
      lg: "h-7 w-7",
      xl: "h-10 w-10",
    },
    tone: {
      default: "text-primary",
      muted: "text-muted-foreground",
      white: "text-white",
      inherit: "text-current",
    },
  },
  defaultVariants: {
    size: "default",
    tone: "default",
  },
});

interface SpinnerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof spinnerVariants> {
  label?: string;
}

function Spinner({ className, size, tone, label = "Loading...", ...props }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(spinnerVariants({ size, tone }), className)}
      {...props}
    >
      <span className="sr-only">{label}</span>
    </div>
  );
}

function FullPageSpinner() {
  return (
    <div className="flex h-full min-h-[400px] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Spinner size="xl" />
        <p className="text-sm text-muted-foreground animate-pulse-slow">Loading...</p>
      </div>
    </div>
  );
}

export { Spinner, FullPageSpinner };
