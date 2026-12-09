export const DRAG_THRESHOLD = 5;
export const SMOOTH_TAU = 0.25;
export const GLIDE_TAU = 0.8;
export const MAX_FLING = 3000;

export function parseMarqueeDuration(className?: string): number {
  const durationMatch =
    typeof className === "string"
      ? className.match(/--duration:\s*(\d+(?:\.\d+)?)s/i)
      : null;
  return durationMatch ? parseFloat(durationMatch[1]) : 40;
}

export function measureMarqueePeriod(
  track: HTMLDivElement,
  vertical: boolean,
): number {
  const lists = track.children;
  if (lists.length < 2) {
    if (lists.length === 1) {
      const r = lists[0].getBoundingClientRect();
      return vertical ? r.height : r.width;
    }
    return 0;
  }
  const r0 = lists[0].getBoundingClientRect();
  const r1 = lists[1].getBoundingClientRect();
  const p = vertical ? r1.top - r0.top : r1.left - r0.left;
  return p > 0 ? p : 0;
}

export function wrapMarqueeOffset(offset: number, period: number): number {
  if (period <= 0) return offset;
  return ((offset % period) + period) % period;
}

export function computeFlingVelocity(
  samples: [number, number][],
  now: number,
): number | null {
  if (samples.length < 2) return null;
  const [t0, p0] = samples[0];
  const [t1, p1] = samples[samples.length - 1];
  const dt = t1 - t0;
  if (dt <= 10 || now - t1 >= 80) return null;
  const v = -((p1 - p0) / dt) * 1000;
  return Math.min(MAX_FLING, Math.max(-MAX_FLING, v));
}
