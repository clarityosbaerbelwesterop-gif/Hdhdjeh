"use client";

import { useEffect, useRef, useCallback } from "react";

type RealtimeCallback = (data: Record<string, unknown>) => void;

export function useRealtime(channel: string, callback: RealtimeCallback) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  useEffect(() => {
    // Placeholder for Supabase Realtime subscription
    // Will be implemented with Supabase client in Phase 2
    const cleanup = () => {
      // Unsubscribe logic
    };

    return cleanup;
  }, [channel]);
}

export function usePolling(
  fetcher: () => Promise<void>,
  intervalMs = 30000,
  enabled = true
) {
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  useEffect(() => {
    if (!enabled) return;

    const interval = setInterval(() => {
      fetcherRef.current();
    }, intervalMs);

    return () => clearInterval(interval);
  }, [intervalMs, enabled]);
}
