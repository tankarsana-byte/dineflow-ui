"use client";

import * as React from "react";
import { ChevronsLeft, ChevronsRight } from "lucide-react";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { cn } from "@/lib/utils";

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={cn(
        "sticky top-0 hidden h-screen shrink-0 border-r border-border bg-card transition-[width] duration-200 ease-in-out lg:flex lg:flex-col",
        collapsed ? "w-[76px]" : "w-[260px]"
      )}
    >
      <div className="relative flex-1 overflow-hidden">
        <SidebarNav collapsed={collapsed} />
      </div>
      <button
        onClick={onToggle}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="flex items-center justify-center gap-2 border-t border-border py-3 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        {collapsed ? <ChevronsRight className="h-4 w-4" /> : (
          <>
            <ChevronsLeft className="h-4 w-4" />
            Collapse
          </>
        )}
      </button>
    </aside>
  );
}
