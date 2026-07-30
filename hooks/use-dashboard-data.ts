"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import type { ApiResponse } from "@/types";
import { supabase } from "@/lib/supabase";

interface UseAsyncDataState<T> {
  data: T | null;
  isLoading: boolean;
  isError: boolean;
  errorMessage: string | null;
  refetch: () => void;
}

/**
 * Generic hook that wraps any mock-api.ts fetcher and exposes
 * loading / error / data state. Swapping mock-api.ts for real network
 * calls (e.g. Supabase) requires no changes here.
 */
export function useAsyncData<T>(
  fetcher: () => Promise<ApiResponse<T>>,
  deps: unknown[] = []
): UseAsyncDataState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isMounted = useRef(true);
  const [refetchIndex, setRefetchIndex] = useState(0);

  const refetch = useCallback(() => setRefetchIndex((i) => i + 1), []);

  useEffect(() => {
    isMounted.current = true;
    setIsLoading(true);
    setIsError(false);
    setErrorMessage(null);

    fetcher()
      .then((response) => {
        if (!isMounted.current) return;
        if (response.success) {
          setData(response.data);
        } else {
          setIsError(true);
          setErrorMessage(response.error ?? "Something went wrong.");
        }
      })
      .catch((err: unknown) => {
        if (!isMounted.current) return;
        setIsError(true);
        setErrorMessage(err instanceof Error ? err.message : "Unexpected error.");
      })
      .finally(() => {
        if (isMounted.current) setIsLoading(false);
      });

    return () => {
      isMounted.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refetchIndex, ...deps]);

  return { data, isLoading, isError, errorMessage, refetch };
}

/**
 * Same contract as `useAsyncData`, but also subscribes to Supabase
 * realtime changes on the given tables and silently re-fetches when any
 * of them change (insert/update/delete) — no skeleton flash on live
 * updates, only on the very first load. This is what makes the
 * dashboard and kitchen board "update automatically" per the backend
 * contract's realtime tables: orders, queue, menu_items, notifications.
 */
export function useRealtimeAsyncData<T>(
  fetcher: () => Promise<ApiResponse<T>>,
  tables: string[],
  deps: unknown[] = []
): UseAsyncDataState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isMounted = useRef(true);
  const isFirstLoad = useRef(true);
  const [refetchIndex, setRefetchIndex] = useState(0);

  const refetch = useCallback(() => setRefetchIndex((i) => i + 1), []);

  const load = useCallback(() => {
    if (isFirstLoad.current) {
      setIsLoading(true);
      setIsError(false);
      setErrorMessage(null);
    }

    fetcher()
      .then((response) => {
        if (!isMounted.current) return;
        if (response.success) {
          setData(response.data);
          setIsError(false);
          setErrorMessage(null);
        } else {
          setIsError(true);
          setErrorMessage(response.error ?? "Something went wrong.");
        }
      })
      .catch((err: unknown) => {
        if (!isMounted.current) return;
        setIsError(true);
        setErrorMessage(err instanceof Error ? err.message : "Unexpected error.");
      })
      .finally(() => {
        if (isMounted.current) setIsLoading(false);
        isFirstLoad.current = false;
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fetcher, ...deps]);

  useEffect(() => {
    isMounted.current = true;
    isFirstLoad.current = true;
    load();

    return () => {
      isMounted.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refetchIndex, ...deps]);

  useEffect(() => {
    if (tables.length === 0) return;

    const channel = supabase.channel(`realtime:${tables.join("+")}:${Math.random().toString(36).slice(2)}`);

    for (const table of tables) {
      channel.on(
        "postgres_changes",
        { event: "*", schema: "public", table },
        () => {
          load();
        }
      );
    }

    channel.subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tables.join(",")]);

  return { data, isLoading, isError, errorMessage, refetch };
}
