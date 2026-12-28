"use client";

import { useEffect, useRef, type MutableRefObject } from "react";
import { useLightboxSwipe } from "./use-lightbox-swipe";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { triggerMobileHaptic } from "@/lib/haptics";
import { animateLightboxOpen, frameFor, useIsoLayoutEffect } from "./layout";
import type { LightboxFrame, MasonryItem } from "./types";

interface MasonryLightboxProps {
  openId: string;
  openItem: MasonryItem;
  count: number;
  radius: number;
  measured: Record<string, number>;
  closing: boolean;
  nodesRef: MutableRefObject<Map<string, HTMLElement>>;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
  boxRef: MutableRefObject<HTMLDialogElement | null>;
}

function LightboxCaption({ item, top }: { item: MasonryItem; top: number }) {
  return (
    <div className="masonry-lightbox__caption" data-box-fade="" style={{ top }}>
      {item.title && <span>{item.title}</span>}
      {item.description && (
        <span className="masonry-lightbox__muted">{item.description}</span>
      )}
      {item.url && (
        <a href={item.url} target="_blank" rel="noopener noreferrer">
          Open
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function LightboxControls({
  count,
  onClose,
  onStep,
}: {
  count: number;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) {
  return (
    <>
      <button
        type="button"
        className="masonry-lightbox__button masonry-lightbox__close"
        data-box-fade=""
        data-box-close=""
        aria-label="Close"
        onClick={() => {
          triggerMobileHaptic("light");
          onClose();
        }}
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
      {count > 1 && (
        <>
          <button
            type="button"
            className="masonry-lightbox__button masonry-lightbox__prev"
            data-box-fade=""
            aria-label="Previous"
            onClick={() => {
              triggerMobileHaptic("selection");
              onStep(-1);
            }}
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="masonry-lightbox__button masonry-lightbox__next"
            data-box-fade=""
            aria-label="Next"
            onClick={() => {
              triggerMobileHaptic("selection");
              onStep(1);
            }}
          >
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </>
      )}
    </>
  );
}

export function MasonryLightbox({
  openId,
  openItem,
  count,
  radius,
  measured,
  closing,
  nodesRef,
  onClose,
  onStep,
  boxRef,
}: MasonryLightboxProps) {
  const openedRef = useRef<string | null>(null);
  const lastShownRef = useRef<string>(openId);
  const callbacksRef = useRef({ onClose, onStep });

  useIsoLayoutEffect(() => {
    lastShownRef.current = openId;
    callbacksRef.current = { onClose, onStep };
  }, [openId, onClose, onStep]);

  useIsoLayoutEffect(() => {
    const node = nodesRef.current.get(openId);
    node?.setAttribute("data-hidden", "");
    return () => {
      node?.removeAttribute("data-hidden");
    };
  }, [nodesRef, openId]);

  useIsoLayoutEffect(() => {
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const map = nodesRef.current;
    boxRef.current
      ?.querySelector<HTMLButtonElement>("[data-box-close]")
      ?.focus({ preventScroll: true });
    return () => {
      document.documentElement.style.overflow = previous;
      map
        .get(lastShownRef.current)
        ?.querySelector<HTMLElement>("[data-card]")
        ?.focus({ preventScroll: true });
    };
  }, [boxRef, nodesRef]);

  useIsoLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) {
      openedRef.current = null;
      return;
    }
    if (openedRef.current === openId) return;
    const isStep = openedRef.current !== null;
    openedRef.current = openId;
    animateLightboxOpen(box, nodesRef.current, openId, radius, isStep);
  }, [boxRef, nodesRef, openId, radius]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        callbacksRef.current.onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        event.stopPropagation();
        callbacksRef.current.onStep(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        event.stopPropagation();
        callbacksRef.current.onStep(-1);
      }
    };
    window.addEventListener("keydown", onKey, { capture: true });
    return () =>
      window.removeEventListener("keydown", onKey, { capture: true });
  }, []);

  useLightboxSwipe(boxRef, count, onStep, onClose);

  const box: LightboxFrame | null =
    typeof window !== "undefined" ? frameFor(openItem, measured) : null;
  if (!box || typeof document === "undefined") return null;

  return createPortal(
    <dialog
      ref={boxRef}
      open
      className="masonry-lightbox"
      aria-label={openItem.title || openItem.alt || "Image"}
      data-closing={closing ? "" : undefined}
    >
      <button
        type="button"
        className="masonry-lightbox__backdrop"
        data-box-backdrop=""
        onClick={() => {
          triggerMobileHaptic("light");
          onClose();
        }}
        aria-label="Close lightbox"
        tabIndex={-1}
      />
      <button
        type="button"
        className="masonry-lightbox__image-btn"
        style={{
          position: "fixed",
          left: box.left,
          top: box.top,
          width: box.width,
          height: box.height,
          padding: 0,
          border: 0,
          background: "transparent",
          cursor: "zoom-out",
        }}
        onClick={() => {
          triggerMobileHaptic("light");
          onClose();
        }}
        aria-label={`Close ${openItem.title || openItem.alt || "image"}`}
        tabIndex={-1}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="masonry-lightbox__image"
          data-box-image=""
          src={openItem.img}
          alt={openItem.alt ?? openItem.title ?? ""}
          draggable={false}
          style={{
            width: box.width,
            height: box.height,
            left: box.left,
            top: box.top,
            borderRadius: 6,
          }}
        />
      </button>
      {box.room > 0 && (
        <LightboxCaption item={openItem} top={box.top + box.height + 18} />
      )}
      <LightboxControls count={count} onClose={onClose} onStep={onStep} />
    </dialog>,
    document.body,
  );
}
