import {
  useCallback,
  useEffect,
  useRef,
  type MutableRefObject,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";
import { keyOf, slotsFor } from "./layout";
import type {
  DragState,
  MasonryItem,
  MasonryParams,
  MasonrySettings,
  MasonrySpring,
} from "./types";

interface UseMasonryDragArgs {
  rootRef: RefObject<HTMLElement | null>;
  nodesRef: MutableRefObject<Map<string, HTMLElement>>;
  springsRef: MutableRefObject<Map<string, MasonrySpring>>;
  settingsRef: MutableRefObject<MasonrySettings>;
  orderedRef: MutableRefObject<MasonryItem[]>;
  paramsRef: MutableRefObject<MasonryParams>;
  openId: string | null;
  paint: (id: string, spring: MasonrySpring) => void;
  kick: () => void;
  setDimmed: (activeId: string | null) => void;
  onOrderChange: (ids: string[]) => void;
}

export function useMasonryDrag({
  rootRef,
  nodesRef,
  springsRef,
  settingsRef,
  orderedRef,
  paramsRef,
  openId,
  paint,
  kick,
  setDimmed,
  onOrderChange,
}: UseMasonryDragArgs) {
  const dragRef = useRef<DragState | null>(null);
  const suppressRef = useRef(false);
  const suppressTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const moveListenerRef = useRef<((event: PointerEvent) => void) | null>(null);
  const finishListenerRef = useRef<(() => void) | null>(null);

  const cleanupListeners = useCallback(() => {
    if (moveListenerRef.current) {
      window.removeEventListener("pointermove", moveListenerRef.current);
      moveListenerRef.current = null;
    }
    if (finishListenerRef.current) {
      window.removeEventListener("pointerup", finishListenerRef.current);
      window.removeEventListener("pointercancel", finishListenerRef.current);
      finishListenerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      cleanupListeners();
      if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current);
    };
  }, [cleanupListeners]);

  const startDrag = useCallback(
    (event: ReactPointerEvent<HTMLElement>, id: string) => {
      const s = settingsRef.current;
      if (
        !s.draggable ||
        event.button !== 0 ||
        event.pointerType === "touch" ||
        openId
      ) {
        return;
      }
      const root = rootRef.current;
      const spring = springsRef.current.get(id);
      if (!root || !spring) return;
      const rect = root.getBoundingClientRect();
      dragRef.current = {
        id,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        offsetX: event.clientX - rect.left - spring.x,
        offsetY: event.clientY - rect.top - spring.y,
        active: false,
        moved: false,
      };

      const finishDrag = () => {
        const drag = dragRef.current;
        window.removeEventListener("pointermove", moveDrag);
        window.removeEventListener("pointerup", finishDrag);
        window.removeEventListener("pointercancel", finishDrag);
        moveListenerRef.current = null;
        finishListenerRef.current = null;
        dragRef.current = null;
        if (!drag?.active) return;
        const activeSpring = springsRef.current.get(drag.id);
        const node = nodesRef.current.get(drag.id);
        if (activeSpring) activeSpring.dragging = false;
        node?.removeAttribute("data-dragging");
        rootRef.current?.removeAttribute("data-dragging");
        suppressRef.current = true;
        if (suppressTimerRef.current) clearTimeout(suppressTimerRef.current);
        suppressTimerRef.current = setTimeout(() => {
          suppressRef.current = false;
        }, 0);
        kick();
        if (drag.moved) settingsRef.current.onReorder?.(orderedRef.current);
      };

      const moveDrag = (moveEvent: PointerEvent) => {
        const drag = dragRef.current;
        const container = rootRef.current;
        if (!drag || !container || moveEvent.pointerId !== drag.pointerId) {
          return;
        }
        if (!drag.active) {
          const distance = Math.hypot(
            moveEvent.clientX - drag.startX,
            moveEvent.clientY - drag.startY,
          );
          if (distance < 6) return;
          const activeSpring = springsRef.current.get(drag.id);
          if (!activeSpring?.shown) return;
          drag.active = true;
          activeSpring.dragging = true;
          activeSpring.vx = 0;
          activeSpring.vy = 0;
          activeSpring.vs = 0;
          nodesRef.current.get(drag.id)?.setAttribute("data-dragging", "");
          container.setAttribute("data-dragging", "");
          setDimmed(null);
        }
        const containerRect = container.getBoundingClientRect();
        const activeSpring = springsRef.current.get(drag.id);
        if (!activeSpring) return;
        activeSpring.x = moveEvent.clientX - containerRect.left - drag.offsetX;
        activeSpring.y = moveEvent.clientY - containerRect.top - drag.offsetY;
        activeSpring.s = 1;
        paint(drag.id, activeSpring);
        kick();

        const list = orderedRef.current;
        const dragged = list.find((item) => keyOf(item) === drag.id);
        const grid = paramsRef.current;
        if (!dragged || !grid.width) return;
        const others = list.filter((item) => keyOf(item) !== drag.id);
        const slots = slotsFor(
          others,
          dragged,
          grid.width,
          grid.columns,
          grid.columnWidth,
          grid.gap,
          grid.measured,
        );
        const cx = activeSpring.x + activeSpring.w / 2;
        const cy = activeSpring.y + activeSpring.h / 2;
        const current = list.indexOf(dragged);
        let best = current;
        let nearest = Math.hypot(slots[current].x - cx, slots[current].y - cy);
        const threshold = nearest * 0.8 - 6;
        slots.forEach((slot, index) => {
          const distance = Math.hypot(slot.x - cx, slot.y - cy);
          if (distance < nearest && distance < threshold) {
            nearest = distance;
            best = index;
          }
        });
        if (best === current) return;
        const ids = others.map(keyOf);
        ids.splice(best, 0, drag.id);
        drag.moved = true;
        onOrderChange(ids);
      };

      cleanupListeners();
      moveListenerRef.current = moveDrag;
      finishListenerRef.current = finishDrag;
      window.addEventListener("pointermove", moveDrag);
      window.addEventListener("pointerup", finishDrag);
      window.addEventListener("pointercancel", finishDrag);
    },
    [
      cleanupListeners,
      kick,
      nodesRef,
      onOrderChange,
      openId,
      orderedRef,
      paint,
      paramsRef,
      rootRef,
      setDimmed,
      settingsRef,
      springsRef,
    ],
  );

  return { dragRef, suppressRef, startDrag };
}
