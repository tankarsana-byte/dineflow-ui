"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";

export type ConnectionStatus = "connecting" | "connected" | "disconnected";

/**
 * Tracks whether the Supabase realtime socket is currently connected by
 * maintaining a lightweight heartbeat channel. Supabase's client already
 * retries the underlying websocket automatically; this hook surfaces
 * that state to the UI (the "connection lost" banner) and exposes a
 * manual `reconnect()` for the banner's retry button.
 */
export function useRealtimeConnection(): { status: ConnectionStatus; reconnect: () => void } {
  const [status, setStatus] = useState<ConnectionStatus>("connecting");
  const attemptRef = useRef(0);

  const connect = useCallback(() => {
    setStatus("connecting");

    const channel = supabase.channel(`heartbeat:${Date.now()}`);
    channel.subscribe((subscribeStatus) => {
      if (subscribeStatus === "SUBSCRIBED") {
        attemptRef.current = 0;
        setStatus("connected");
      } else if (subscribeStatus === "CHANNEL_ERROR" || subscribeStatus === "TIMED_OUT") {
        setStatus("disconnected");
      } else if (subscribeStatus === "CLOSED") {
        setStatus((prev) => (prev === "connected" ? "disconnected" : prev));
      }
    });

    return channel;
  }, []);

  useEffect(() => {
    let channel = connect();
    let retryTimeout: ReturnType<typeof setTimeout> | null = null;

    const handleOffline = () => setStatus("disconnected");
    const handleOnline = () => {
      supabase.removeChannel(channel);
      channel = connect();
    };

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      if (retryTimeout) clearTimeout(retryTimeout);
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Auto-retry with backoff while disconnected.
  useEffect(() => {
    if (status !== "disconnected") return;
    const delay = Math.min(2000 * 2 ** attemptRef.current, 15000);
    attemptRef.current += 1;
    const timeout = setTimeout(() => {
      const channel = connect();
      return () => supabase.removeChannel(channel);
    }, delay);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  const reconnect = useCallback(() => {
    attemptRef.current = 0;
    connect();
  }, [connect]);

  return { status, reconnect };
}
