"use client";

import { LayoutDashboard, Files, Wrench, Settings, HelpCircle, LogOut } from "lucide-react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tooltip } from "@/components/ui/tooltip";
import { useAppStore } from "@/store";
import type { NavItem } from "@/types";

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Documents", href: "/dashboard/documents", icon: Files },
  { label: "PDF Tools", href: "/dashboard/tools", icon: Wrench },
];

const bottomNavItems: NavItem[] = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Help", href: "#", icon: HelpCircle },
];

function SidebarFooter({ collapsed }: { collapsed: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-all hover:bg-secondary/50 cursor-pointer ${collapsed ? "justify-center" : ""}`}>
      <Avatar fallback="AD" size="sm" className="shrink-0" />
      {!collapsed && (
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-foreground truncate">Alex Doe</p>
          <Badge variant="brand" className="mt-0.5 text-[9px] px-1.5 py-0">Pro</Badge>
        </div>
      )}
      {!collapsed && (
        <Tooltip content="Sign out" side="right">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <LogOut className="h-3.5 w-3.5" />
          </button>
        </Tooltip>
      )}
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { sidebarOpen } = useAppStore();

  return (
    <div className="flex h-screen overflow-hidden bg-canvas">
      <Sidebar
        navItems={navItems}
        bottomNavItems={bottomNavItems}
        footer={<SidebarFooter collapsed={!sidebarOpen} />}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar showSearch />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
