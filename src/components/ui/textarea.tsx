import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
  showCount?: boolean;
  maxLength?: number;
  containerClassName?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      hint,
      error,
      showCount,
      maxLength,
      containerClassName,
      id,
      value,
      onChange,
      ...props
    },
    ref
  ) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const currentLength = typeof value === "string" ? value.length : 0;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        {label && (
          <div className="flex items-center justify-between">
            <label
              htmlFor={inputId}
              className="text-sm font-medium text-foreground"
            >
              {label}
            </label>
            {showCount && maxLength && (
              <span className="text-xs text-muted-foreground">
                {currentLength}/{maxLength}
              </span>
            )}
          </div>
        )}

        <textarea
          id={inputId}
          ref={ref}
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          className={cn(
            "flex min-h-[100px] w-full rounded-lg border bg-secondary/30 px-3 py-2.5 text-sm text-foreground",
            "placeholder:text-muted-foreground/60",
            "border-border",
            "transition-all duration-150",
            "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
            "hover:border-border/80 hover:bg-secondary/50",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "resize-y",
            error &&
              "border-destructive focus:ring-destructive/40 focus:border-destructive",
            className
          )}
          {...props}
        />

        {(hint || error) && (
          <p
            className={cn(
              "text-xs",
              error ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {error ?? hint}
          </p>
        )}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
