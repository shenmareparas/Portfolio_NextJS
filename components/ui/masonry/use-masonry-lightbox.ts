import { useCallback, useRef, useState, type MutableRefObject } from "react";
import { animateLightboxClose, keyOf } from "./layout";
import type { MasonryItem } from "./types";

export function useMasonryLightbox(
  ordered: MasonryItem[],
  nodesRef: MutableRefObject<Map<string, HTMLElement>>,
  radius: number,
) {
  const boxRef = useRef<HTMLDialogElement>(null);
  const tokenRef = useRef(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const [closing, setClosing] = useState(false);

  const openIndex = openId
    ? ordered.findIndex((item) => keyOf(item) === openId)
    : -1;
  const openItem = openIndex >= 0 ? ordered[openIndex] : null;

  const openBox = useCallback((id: string) => {
    tokenRef.current += 1;
    setClosing(false);
    setOpenId(id);
  }, []);

  const closeBox = useCallback(() => {
    if (!openId || closing) return;
    tokenRef.current += 1;
    const token = tokenRef.current;
    setClosing(true);
    animateLightboxClose(
      boxRef.current,
      nodesRef.current,
      openId,
      radius,
      () => {
        if (token !== tokenRef.current) return;
        setOpenId(null);
        setClosing(false);
      },
    );
  }, [closing, nodesRef, openId, radius]);

  const stepBox = useCallback(
    (direction: 1 | -1) => {
      if (!openItem || closing || ordered.length < 2) return;
      const next =
        ordered[(openIndex + direction + ordered.length) % ordered.length];
      setOpenId(keyOf(next));
    },
    [closing, openIndex, openItem, ordered],
  );

  return { boxRef, openId, openItem, closing, openBox, closeBox, stepBox };
}
