"use client";

import * as React from "react";
import { Bell, Menu, Search, LogOut, Settings, User } from "lucide-react";

import { RESTAURANT_NAME } from "@/lib/constants";
import { formatDateLong } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/dashboard/theme-toggle";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  fetchNotifications,
  markNotificationRead,
  subscribeToNotifications,
} from "@/services/notificationService";

export function Header() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [notifications, setNotifications] = React.useState<
    Awaited<ReturnType<typeof fetchNotifications>>["data"]
  >([]);
  const [notificationsLoading, setNotificationsLoading] = React.useState(true);

  const loadNotifications = React.useCallback(() => {
    fetchNotifications().then((res) => {
      if (res.success) setNotifications(res.data);
      setNotificationsLoading(false);
    });
  }, []);

  React.useEffect(() => {
    loadNotifications();
    const unsubscribe = subscribeToNotifications(loadNotifications);
    return unsubscribe;
  }, [loadNotifications]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const handleOpenNotification = (id: string) => {
    markNotificationRead(id).then(() => loadNotifications());
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-card/80 px-4 backdrop-blur-md sm:px-6">
      {/* Mobile menu trigger */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
          </SheetHeader>
          <SidebarNav onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>

      {/* Restaurant name + date */}
      <div className="flex min-w-0 flex-col leading-tight">
        <h1 className="truncate text-sm font-semibold sm:text-base">{RESTAURANT_NAME}</h1>
        <span className="hidden truncate text-xs text-muted-foreground sm:block">
          {formatDateLong()}
        </span>
      </div>

      {/* Search */}
      <div className="ml-2 hidden flex-1 max-w-md md:flex">
        <div className="relative w-full">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search orders, tables, dishes..."
            className="pl-9"
          />
        </div>
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search">
          <Search className="h-[1.15rem] w-[1.15rem]" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
              <Bell className="h-[1.15rem] w-[1.15rem]" />
              {unreadCount > 0 && (
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-secondary-500 ring-2 ring-card" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between text-sm font-semibold text-foreground">
              Notifications
              <Badge variant="secondary" className="text-[10px]">
                {unreadCount} new
              </Badge>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notificationsLoading ? (
              <div className="px-2 py-4 text-center text-xs text-muted-foreground">Loading…</div>
            ) : notifications.length === 0 ? (
              <div className="px-2 py-4 text-center text-xs text-muted-foreground">
                You&apos;re all caught up.
              </div>
            ) : (
              notifications.map((n) => (
                <DropdownMenuItem
                  key={n.id}
                  className="flex flex-col items-start gap-0.5 py-2.5"
                  onSelect={() => handleOpenNotification(n.id)}
                >
                  <span className={`text-sm leading-snug ${n.isRead ? "font-normal" : "font-medium"}`}>
                    {n.title}
                  </span>
                  <span className="text-xs text-muted-foreground">{n.timeAgo}</span>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <ThemeToggle />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 flex items-center gap-2 rounded-lg p-1 pr-2 hover:bg-muted transition-colors">
              <Avatar className="h-8 w-8 border border-border">
                <AvatarFallback>RS</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium sm:block">Ritika</span>
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">Ritika Sharma</span>
                <span className="text-xs font-normal text-muted-foreground">
                  ritika@dineflow.ai
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="h-4 w-4" /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="h-4 w-4" /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600 focus:bg-red-50 dark:focus:bg-red-950/40">
              <LogOut className="h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
