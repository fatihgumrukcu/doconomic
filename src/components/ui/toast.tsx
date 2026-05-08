"use client";

import { Toaster as SonnerToaster } from "sonner";

function Toaster() {
  return (
    <SonnerToaster
      theme="dark"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group !bg-card !border-border !text-foreground !shadow-float !rounded-xl !font-sans",
          title: "!text-foreground !text-sm !font-semibold",
          description: "!text-muted-foreground !text-xs",
          actionButton:
            "!bg-primary !text-primary-foreground !text-xs !font-medium !rounded-md",
          cancelButton:
            "!bg-secondary !text-muted-foreground !text-xs !font-medium !rounded-md",
          closeButton:
            "!bg-secondary !border-border !text-muted-foreground hover:!text-foreground",
          error: "!border-destructive/30 [&>[data-icon]]:!text-destructive",
          success: "!border-success/30 [&>[data-icon]]:!text-success",
          warning: "!border-warning/30 [&>[data-icon]]:!text-warning",
          info: "!border-primary/30 [&>[data-icon]]:!text-primary",
        },
      }}
      gap={8}
      visibleToasts={4}
    />
  );
}

export { Toaster };
export { toast } from "sonner";
