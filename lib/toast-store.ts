"use client";

import { useSyncExternalStore, type ReactNode } from "react";

interface Toast {
  title: ReactNode;
  description?: ReactNode;
  variant?: "default" | "destructive" | "success";
  duration?: number;
}

const listeners = new Set<() => void>();
let current: (Toast & { id: number }) | null = null;
let nextId = 0;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useActiveToast() {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => null,
  );
}

export function showToast(message: Toast) {
  current = { ...message, id: ++nextId };
  listeners.forEach((listener) => listener());
}

// SwipeToast calls this after its exit animation. A newer notification may already be visible.
export function dismissToast(id: number) {
  if (current?.id !== id) return;
  current = null;
  listeners.forEach((listener) => listener());
}
