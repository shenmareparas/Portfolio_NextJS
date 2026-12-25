"use client";

import { WebHaptics } from "web-haptics";
import type {
  HapticInput,
  TriggerOptions,
  WebHapticsOptions,
} from "web-haptics";

const MOBILE_HAPTICS_QUERY =
  "(max-width: 768px), (hover: none) and (pointer: coarse)";
const MIN_INTERVAL_MS = 35;

/**
 * Calibrated pulse for Android `navigator.vibrate`, where stock `selection`
 * (8ms @ 0.3 -> [2, 6] PWM) can feel too faint or be dropped by linear motors.
 */
const ANDROID_SELECTION_CALIBRATION: HapticInput = {
  pattern: [{ duration: 12, intensity: 0.5 }],
};

let singletonInstance: WebHaptics | null = null;
let lastTriggerTime = 0;

function getSingletonInstance(): WebHaptics | null {
  if (typeof window === "undefined") return null;
  if (!singletonInstance) {
    singletonInstance = new WebHaptics();
  }
  return singletonInstance;
}

export function subscribeMobileHaptics(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(MOBILE_HAPTICS_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

export function getMobileHapticsSnapshot(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(MOBILE_HAPTICS_QUERY).matches;
}

export function getMobileHapticsServerSnapshot(): boolean {
  return false;
}

export function isMobileHapticSupported(): boolean {
  return WebHaptics.isSupported;
}

function resolveHapticInput(
  input: HapticInput | undefined,
  options: TriggerOptions | undefined,
): HapticInput | undefined {
  if (input === "selection" && !options && WebHaptics.isSupported) {
    return ANDROID_SELECTION_CALIBRATION;
  }
  return input;
}

function shouldSkipTrigger(): boolean {
  if (typeof window === "undefined") return true;
  if (document.hidden) return true;
  if (!getMobileHapticsSnapshot()) return true;

  const now = performance.now();
  if (now - lastTriggerTime < MIN_INTERVAL_MS) return true;
  lastTriggerTime = now;
  return false;
}

/**
 * Imperative mobile-guarded haptic trigger backed by a module-level singleton
 * so active multi-pulse patterns survive route transitions and only one hidden
 * iOS `<input switch>` node is ever injected into `document.body`.
 */
export function triggerMobileHaptic(
  input?: HapticInput,
  options?: TriggerOptions,
  instance?: WebHaptics | null,
): Promise<void> | undefined {
  if (shouldSkipTrigger()) return undefined;
  const target = instance ?? getSingletonInstance();
  if (!target) return undefined;
  return target.trigger(resolveHapticInput(input, options), options);
}

export function cancelMobileHaptic(instance?: WebHaptics | null): void {
  const target = instance ?? singletonInstance;
  target?.cancel();
}

export function createCustomWebHaptics(
  options: WebHapticsOptions,
): WebHaptics | null {
  if (typeof window === "undefined") return null;
  return new WebHaptics(options);
}
