"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store";
import { Tooltip } from "@/components/ui/tooltip";
import { Separator } from "@/components/ui/separator";
import type { NavItem } from "@/types";

const SIDEBAR_WIDTH = 240;
const SIDEBAR_COLLAPSED_WIDTH = 64;

interface SidebarProps {
  navItems: NavItem[];
  bottomNavItems?: NavItem[];
  logo?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

function SidebarNavItem({
  item,
  collapsed,
  active,
}: {
  item: NavItem;
  collapsed: boolean;
  active: boolean;
}) {
  const Icon = item.icon;

  const content = (
    <Link
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      className={cn(
        "group relative flex h-9 items-center gap-3 rounded-lg px-2.5 text-sm font-medium",
        "transition-all duration-150",
        collapsed ? "justify-center" : "justify-start",
        active
          ? "bg-primary/10 text-primary"
          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
      )}
    >
      {active && (
        <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-r-full bg-primary" />
      )}

      {Icon && (
        <Icon
          className={cn(
            "h-4 w-4 shrink-0 transition-colors",
            active ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
          )}
        />
      )}

      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden whitespace-nowrap"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      {!collapsed && item.badge && (
        <span className="ml-auto rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-semibold text-primary">
          {item.badge}
        </span>
      )}
    </Link>
  );

  if (collapsed) {
    return (
      <Tooltip content={item.label} side="right" delayDuration={200}>
        {content}
      </Tooltip>
    );
  }

  return content;
}

function Sidebar({ navItems, bottomNavItems, logo, footer, className }: SidebarProps) {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useAppStore();

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? SIDEBAR_WIDTH : SIDEBAR_COLLAPSED_WIDTH }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "relative flex h-screen flex-col border-r border-border bg-canvas-elevated",
        "shrink-0 overflow-hidden",
        className
      )}
    >
      {/* Logo */}
      <div className={cn("flex h-14 items-center border-b border-border px-4", !sidebarOpen && "justify-center")}>
        {logo ?? (
          <AnimatePresence initial={false} mode="wait">
            {sidebarOpen ? (
              <motion.div
                key="expanded"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-2.5"
              >
                <div className="h-7 w-7 shrink-0 rounded-lg bg-gradient-brand" />
                <span className="text-sm font-bold tracking-tight text-foreground whitespace-nowrap">
                  Doconomic
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <div className="h-7 w-7 rounded-lg bg-gradient-brand" />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Main nav */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-2 pt-3">
        {navItems.map((item) => (
          <SidebarNavItem
            key={item.href}
            item={item}
            collapsed={!sidebarOpen}
            active={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
          />
        ))}
      </nav>

      {/* Bottom nav */}
      {bottomNavItems && bottomNavItems.length > 0 && (
        <>
          <Separator />
          <nav className="flex flex-col gap-1 p-2 pb-3">
            {bottomNavItems.map((item) => (
              <SidebarNavItem
                key={item.href}
                item={item}
                collapsed={!sidebarOpen}
                active={pathname === item.href}
              />
            ))}
          </nav>
        </>
      )}

      {/* Footer slot */}
      {footer && (
        <>
          <Separator />
          <div className={cn("p-3", !sidebarOpen && "flex justify-center")}>
            {footer}
          </div>
        </>
      )}

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className={cn(
          "absolute -right-3 top-[3.25rem] z-10 flex h-6 w-6 items-center justify-center",
          "rounded-full border border-border bg-card shadow-sm",
          "text-muted-foreground transition-colors hover:text-foreground hover:bg-secondary",
          "focus:outline-none focus:ring-2 focus:ring-ring"
        )}
        aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
      >
        {sidebarOpen ? (
          <ChevronLeft className="h-3 w-3" />
        ) : (
          <ChevronRight className="h-3 w-3" />
        )}
      </button>
    </motion.aside>
  );
}

export { Sidebar };
