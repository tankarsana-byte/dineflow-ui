"use client";

import { WifiOff, RefreshCw } from "lucide-react";

import { useRealtimeConnection } from "@/hooks/use-realtime-connection";
import { Button } from "@/components/ui/button";

export function ConnectionBanner() {
  const { status, reconnect } = useRealtimeConnection();

  if (status !== "disconnected") return null;

  return (
    <div className="flex items-center justify-center gap-3 border-b border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400">
      <WifiOff className="h-4 w-4 shrink-0" />
      <span>Connection lost — live updates are paused. Reconnecting automatically…</span>
      <Button
        variant="outline"
        size="sm"
        onClick={reconnect}
        className="h-7 gap-1.5 border-red-300 bg-transparent px-2 text-xs text-red-700 hover:bg-red-100 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950"
      >
        <RefreshCw className="h-3 w-3" />
        Retry now
      </Button>
    </div>
  );
}
