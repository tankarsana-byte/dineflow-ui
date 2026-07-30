"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChefHat } from "lucide-react";

import { NAV_ITEMS, APP_NAME, APP_TAGLINE } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface SidebarNavProps {
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function SidebarNav({ collapsed = false, onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className={cn("flex items-center gap-2.5 px-5 py-5", collapsed && "justify-center px-0")}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-soft">
          <ChefHat className="h-5 w-5" />
        </div>
        {!collapsed && (
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-bold tracking-tight">{APP_NAME}</span>
            <span className="text-[11px] text-muted-foreground">{APP_TAGLINE}</span>
          </div>
        )}
      </div>

      {/* Nav items */}
      <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-thin px-3 py-2">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/dashboard" ? pathname === item.href : pathname.startsWith(item.href);
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                collapsed && "justify-center px-0",
                isActive
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-950/60 dark:text-primary-400"
                  : "text-slate-600 hover:bg-muted hover:text-foreground dark:text-slate-400"
              )}
              title={collapsed ? item.label : undefined}
            >
              {isActive && (
                <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-primary-600" />
              )}
              <Icon className={cn("h-[18px] w-[18px] shrink-0", isActive && "text-primary-600")} />
              {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
              {!collapsed && item.badge !== undefined && (
                <Badge
                  variant={isActive ? "default" : "muted"}
                  className="h-5 min-w-[1.25rem] justify-center px-1.5 text-[10px]"
                >
                  {item.badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Manager profile */}
      <div className={cn("border-t border-border p-3", collapsed && "flex justify-center")}>
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg p-2 hover:bg-muted transition-colors cursor-pointer",
            collapsed && "justify-center p-0 hover:bg-transparent"
          )}
        >
          <Avatar className="h-9 w-9 border border-border">
            <AvatarFallback>RS</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="truncate text-sm font-semibold">Ritika Sharma</span>
              <span className="truncate text-xs text-muted-foreground">Restaurant Manager</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
