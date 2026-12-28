"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";
import type {
  HapticInput,
  TriggerOptions,
  WebHaptics,
  WebHapticsOptions,
} from "web-haptics";
import {
  cancelMobileHaptic,
  createCustomWebHaptics,
  getMobileHapticsServerSnapshot,
  getMobileHapticsSnapshot,
  isMobileHapticSupported,
  subscribeMobileHaptics,
  triggerMobileHaptic,
} from "@/lib/haptics";

/**
 * Wraps `web-haptics` with a shared module-level singleton and an SSR-safe
 * mobile/coarse-pointer guard (`(max-width: 768px), (hover: none) and (pointer: coarse)`).
 * Only allocates a dedicated instance when custom `webHapticsOptions` are supplied.
 */
export function useMobileHaptics(webHapticsOptions?: WebHapticsOptions) {
  const hasCustomOptions =
    webHapticsOptions?.debug !== undefined ||
    webHapticsOptions?.showSwitch !== undefined;
  const debug = webHapticsOptions?.debug;
  const showSwitch = webHapticsOptions?.showSwitch;
  const customInstanceRef = useRef<WebHaptics | null>(null);

  useEffect(() => {
    if (!hasCustomOptions) return undefined;
    const instance = createCustomWebHaptics({ debug, showSwitch });
    customInstanceRef.current = instance;
    return () => {
      instance?.destroy();
      customInstanceRef.current = null;
    };
  }, [hasCustomOptions, debug, showSwitch]);

  useSyncExternalStore(
    subscribeMobileHaptics,
    getMobileHapticsSnapshot,
    getMobileHapticsServerSnapshot,
  );

  const trigger = useCallback(
    (input?: HapticInput, options?: TriggerOptions) => {
      return triggerMobileHaptic(
        input,
        options,
        hasCustomOptions ? customInstanceRef.current : undefined,
      );
    },
    [hasCustomOptions],
  );

  const cancel = useCallback(() => {
    cancelMobileHaptic(
      hasCustomOptions ? customInstanceRef.current : undefined,
    );
  }, [hasCustomOptions]);

  const isSupported = isMobileHapticSupported();
  return useMemo(
    () => ({ trigger, cancel, isSupported }),
    [trigger, cancel, isSupported],
  );
}
