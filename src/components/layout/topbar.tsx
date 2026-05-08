"use client";

import * as React from "react";
import { Menu, Bell, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";

interface TopbarProps {
  title?: string;
  actions?: React.ReactNode;
  showSearch?: boolean;
  onSearch?: (query: string) => void;
  className?: string;
}

function Topbar({ title, actions, showSearch, onSearch, className }: TopbarProps) {
  const { toggleSidebar } = useAppStore();
  const [searchValue, setSearchValue] = React.useState("");

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border",
        "bg-canvas-elevated/80 px-4 backdrop-blur-xl",
        className
      )}
    >
      {/* Sidebar toggle (mobile / tablet) */}
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={toggleSidebar}
        className="lg:hidden shrink-0"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-4 w-4" />
      </Button>

      {/* Title / breadcrumb slot */}
      {title && (
        <h1 className="text-sm font-semibold text-foreground truncate">{title}</h1>
      )}

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      {showSearch && (
        <div className="hidden md:flex items-center gap-2 rounded-lg border border-border bg-secondary/30 px-3 py-1.5 w-52 lg:w-72 transition-all focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/30">
          <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => {
              setSearchValue(e.target.value);
              onSearch?.(e.target.value);
            }}
            className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
          />
          <kbd className="hidden pointer-events-none select-none items-center gap-0.5 rounded border border-border bg-secondary px-1 font-mono text-[10px] text-muted-foreground lg:flex">
            ⌘K
          </kbd>
        </div>
      )}

      {/* Notifications */}
      <Button variant="ghost" size="icon-sm" className="relative shrink-0">
        <Bell className="h-4 w-4" />
        <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
      </Button>

      {/* Right actions slot */}
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}

export { Topbar };
