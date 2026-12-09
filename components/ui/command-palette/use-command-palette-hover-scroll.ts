"use client";

import { useEffect, useRef, useCallback } from "react";

interface UseCommandPaletteHoverScrollProps {
  listRef: React.RefObject<HTMLDivElement | null>;
  selectedIndex: number;
  setSelectedIndex: React.Dispatch<React.SetStateAction<number>>;
}

export function useCommandPaletteHoverScroll({
  listRef,
  selectedIndex,
  setSelectedIndex,
}: UseCommandPaletteHoverScrollProps) {
  const isKeyboardNavRef = useRef(true);
  const lastMousePosRef = useRef({ screenX: -1, screenY: -1 });
  const mouseClientPosRef = useRef({ clientX: -1, clientY: -1 });
  const selectedIndexRef = useRef(selectedIndex);
  const rafScrollRef = useRef<number | null>(null);

  useEffect(() => {
    selectedIndexRef.current = selectedIndex;
  }, [selectedIndex]);

  useEffect(() => {
    return () => {
      if (rafScrollRef.current !== null) {
        cancelAnimationFrame(rafScrollRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      mouseClientPosRef.current = { clientX: e.clientX, clientY: e.clientY };

      if (lastMousePosRef.current.screenX === -1) {
        lastMousePosRef.current = { screenX: e.screenX, screenY: e.screenY };
        return;
      }

      const dx = Math.abs(e.screenX - lastMousePosRef.current.screenX);
      const dy = Math.abs(e.screenY - lastMousePosRef.current.screenY);

      if (dx > 3 || dy > 3) {
        isKeyboardNavRef.current = false;
        lastMousePosRef.current = { screenX: e.screenX, screenY: e.screenY };
      }
    };

    window.addEventListener("mousemove", handleWindowMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
    };
  }, []);

  const handleHoverIndex = useCallback(
    (index: number) => {
      if (!isKeyboardNavRef.current) {
        setSelectedIndex(index);
      }
    },
    [setSelectedIndex],
  );

  const handleScroll = useCallback(() => {
    if (isKeyboardNavRef.current) return;
    if (rafScrollRef.current !== null) return;

    rafScrollRef.current = requestAnimationFrame(() => {
      rafScrollRef.current = null;
      if (isKeyboardNavRef.current) return;

      const { clientX, clientY } = mouseClientPosRef.current;
      if (clientX === -1 || clientY === -1) return;
      if (!listRef.current) return;

      const rect = listRef.current.getBoundingClientRect();
      const isInsideList =
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom;

      if (!isInsideList) {
        setSelectedIndex(-1);
        return;
      }

      const el = document.elementFromPoint(clientX, clientY);
      const itemEl = el?.closest("[data-item-index]");
      if (itemEl && listRef.current.contains(itemEl)) {
        const idxStr = itemEl.getAttribute("data-item-index");
        if (idxStr !== null) {
          const idx = parseInt(idxStr, 10);
          if (!isNaN(idx)) {
            setSelectedIndex(idx);
            return;
          }
        }
      }

      const currentSelectedEl = listRef.current.querySelector(
        `[data-item-index="${selectedIndexRef.current}"]`,
      );
      if (currentSelectedEl) {
        const itemRect = currentSelectedEl.getBoundingClientRect();
        if (itemRect.bottom < rect.top || itemRect.top > rect.bottom) {
          setSelectedIndex(-1);
        }
      } else {
        setSelectedIndex(-1);
      }
    });
  }, [listRef, setSelectedIndex]);

  const handleWheel = useCallback(() => {
    isKeyboardNavRef.current = false;
    handleScroll();
  }, [handleScroll]);

  const handlePointerDown = useCallback(() => {
    isKeyboardNavRef.current = false;
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (!isKeyboardNavRef.current) {
      setSelectedIndex(-1);
    }
  }, [setSelectedIndex]);

  const setKeyboardNavActive = useCallback((active = true) => {
    isKeyboardNavRef.current = active;
  }, []);

  return {
    isKeyboardNavRef,
    handleHoverIndex,
    handleScroll,
    handleWheel,
    handlePointerDown,
    handleMouseLeave,
    setKeyboardNavActive,
  };
}
