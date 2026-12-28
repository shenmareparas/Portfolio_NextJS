"use client";

import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import "./masonry.css";
import {
  ANIMATE_FROM,
  CAPTION_MODES,
  clamp,
  HOVER_EFFECTS,
  keyOf,
  useIsoLayoutEffect,
} from "./masonry/layout";
import { useMasonryEngine } from "./masonry/use-masonry-engine";
import { useMasonryDrag } from "./masonry/use-masonry-drag";
import { useMasonryLightbox } from "./masonry/use-masonry-lightbox";
import { MasonryLightbox } from "./masonry/masonry-lightbox";
import { MasonryGhostItem, MasonryTileItem } from "./masonry/masonry-tile";
import type {
  MasonryItem,
  MasonryParams,
  MasonryProps,
  MasonrySettings,
  MasonrySpring,
  MasonryStyleProperties,
} from "./masonry/types";

export type {
  MasonryAnimateFrom,
  MasonryCaptionMode,
  MasonryHoverEffect,
  MasonryItem,
  MasonryProps,
} from "./masonry/types";

const EMPTY_ITEMS: MasonryItem[] = [];

export function Masonry({
  items = EMPTY_ITEMS,
  columns = "auto",
  columnWidth = 240,
  gap = 12,
  radius = 12,
  animateFrom = "bottom",
  stagger = 0.05,
  duration = 0.6,
  bounce = 0.15,
  blurToFocus = true,
  revealOnScroll = true,
  hoverEffect = "zoom",
  focusOnHover = false,
  captions = "hover",
  parallax = 0,
  lightbox = true,
  draggable = true,
  onItemClick,
  onReorder,
  className = "",
  style,
}: MasonryProps) {
  const rootRef = useRef<HTMLUListElement>(null);
  const nodesRef = useRef<Map<string, HTMLElement>>(new Map());
  const springsRef = useRef<Map<string, MasonrySpring>>(new Map());
  const loadedRef = useRef<Set<string>>(new Set());
  const waitingRef = useRef<Set<string>>(new Set());
  const pendingRef = useRef<Set<string>>(new Set());

  const [orderState, setOrderState] = useState<{
    itemsKey: string;
    ids: string[];
  } | null>(null);

  const settings = useMemo<MasonrySettings>(
    () => ({
      gap: Math.max(0, gap),
      animateFrom: ANIMATE_FROM.includes(animateFrom) ? animateFrom : "bottom",
      stagger: Math.max(0, stagger),
      duration: Math.max(0.05, duration),
      bounce: clamp(bounce, 0, 0.9),
      blurToFocus,
      revealOnScroll,
      hoverEffect: HOVER_EFFECTS.includes(hoverEffect) ? hoverEffect : "zoom",
      focusOnHover,
      parallax: clamp(parallax, 0, 1),
      lightbox,
      draggable,
      onItemClick,
      onReorder,
    }),
    [
      gap,
      animateFrom,
      stagger,
      duration,
      bounce,
      blurToFocus,
      revealOnScroll,
      hoverEffect,
      focusOnHover,
      parallax,
      lightbox,
      draggable,
      onItemClick,
      onReorder,
    ],
  );

  const settingsRef = useRef<MasonrySettings>(settings);
  useIsoLayoutEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  const itemsKey = useMemo(() => items.map(keyOf).join("\u0000"), [items]);

  const ordered = useMemo(() => {
    if (!orderState || orderState.itemsKey !== itemsKey) return items;
    const byId = new Map(items.map((item) => [keyOf(item), item]));
    const orderSet = new Set(orderState.ids);
    const list: MasonryItem[] = [];
    for (const id of orderState.ids) {
      const found = byId.get(id);
      if (found) list.push(found);
    }
    for (const item of items) {
      if (!orderSet.has(keyOf(item))) list.push(item);
    }
    return list;
  }, [items, itemsKey, orderState]);

  const orderedRef = useRef<MasonryItem[]>(ordered);
  useIsoLayoutEffect(() => {
    orderedRef.current = ordered;
  }, [ordered]);

  const captionMode = CAPTION_MODES.includes(captions) ? captions : "hover";
  const isStacked = captionMode === "below" && columns === 1;

  const engine = useMasonryEngine({
    rootRef,
    nodesRef,
    springsRef,
    loadedRef,
    waitingRef,
    pendingRef,
    settingsRef,
    items,
    ordered,
    itemsKey,
    columns,
    columnWidth,
    gap: settings.gap,
    revealOnScroll,
    parallax,
    stacked: isStacked,
  });

  const params = useMemo<MasonryParams>(
    () => ({
      width: engine.width,
      columns,
      columnWidth,
      gap: settings.gap,
      measured: engine.measured,
    }),
    [engine.width, columns, columnWidth, settings.gap, engine.measured],
  );
  const paramsRef = useRef<MasonryParams>(params);
  useIsoLayoutEffect(() => {
    paramsRef.current = params;
  }, [params]);

  const { boxRef, openId, openItem, closing, openBox, closeBox, stepBox } =
    useMasonryLightbox(ordered, nodesRef, radius);

  const setDimmed = useCallback((activeId: string | null) => {
    nodesRef.current.forEach((node, id) => {
      if (activeId && id !== activeId) node.setAttribute("data-dimmed", "");
      else node.removeAttribute("data-dimmed");
    });
  }, []);

  const handleOrderChange = useCallback(
    (ids: string[]) => setOrderState({ itemsKey, ids }),
    [itemsKey],
  );

  const { dragRef, suppressRef, startDrag } = useMasonryDrag({
    rootRef,
    nodesRef,
    springsRef,
    settingsRef,
    orderedRef,
    paramsRef,
    openId,
    paint: engine.paint,
    kick: engine.kick,
    setDimmed,
    onOrderChange: handleOrderChange,
  });

  const handleEnter = useCallback(
    (id: string) => {
      if (settingsRef.current.focusOnHover && !dragRef.current?.active) {
        setDimmed(id);
      }
    },
    [dragRef, setDimmed],
  );

  const handleLeave = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (settingsRef.current.focusOnHover) setDimmed(null);
      event.currentTarget.style.removeProperty("--masonry-tilt-x");
      event.currentTarget.style.removeProperty("--masonry-tilt-y");
    },
    [setDimmed],
  );

  const handleBlur = useCallback(() => {
    if (settingsRef.current.focusOnHover) setDimmed(null);
  }, [setDimmed]);

  const handleTilt = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      if (
        settingsRef.current.hoverEffect !== "tilt" ||
        dragRef.current?.active
      ) {
        return;
      }
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--masonry-tilt-x", `${(-py * 10).toFixed(2)}deg`);
      card.style.setProperty("--masonry-tilt-y", `${(px * 10).toFixed(2)}deg`);
    },
    [dragRef],
  );

  const handleCardClick = useCallback(
    (event: MouseEvent<HTMLElement>, item: MasonryItem, index: number) => {
      if (suppressRef.current) {
        event.preventDefault();
        return;
      }
      const s = settingsRef.current;
      s.onItemClick?.(item, index, event);
      if (event.defaultPrevented) return;
      if (s.lightbox) {
        event.preventDefault();
        openBox(keyOf(item));
      }
    },
    [openBox, suppressRef],
  );

  const registerNode = useCallback((id: string, node: HTMLLIElement | null) => {
    if (node) nodesRef.current.set(id, node);
    else nodesRef.current.delete(id);
  }, []);

  const registerGhost = useCallback(
    (id: string, node: HTMLLIElement | null) => {
      if (node) engine.ghostsRef.current.set(id, node);
      else engine.ghostsRef.current.delete(id);
    },
    [engine.ghostsRef],
  );

  const rootStyle: MasonryStyleProperties = {
    "--masonry-radius": `${Math.max(0, radius)}px`,
    "--masonry-gap": `${Math.max(0, gap)}px`,
    ...style,
  };

  const renderTiles = isStacked
    ? ordered.map((item) => ({ item, id: keyOf(item), x: 0, y: 0, w: 0, h: 0 }))
    : (engine.layout?.tiles ?? []);

  return (
    <ul
      ref={rootRef}
      className={["masonry", className].filter(Boolean).join(" ")}
      style={rootStyle}
      data-hover={settings.hoverEffect}
      data-layout={isStacked ? "stack" : undefined}
    >
      {renderTiles.map((tile, index) => (
        <MasonryTileItem
          key={tile.id}
          tile={tile}
          index={index}
          lightbox={lightbox}
          hasClickHandler={Boolean(onItemClick)}
          captionMode={captionMode}
          stacked={isStacked}
          onCardClick={handleCardClick}
          onPointerDown={startDrag}
          onEnter={handleEnter}
          onLeave={handleLeave}
          onTilt={handleTilt}
          onBlur={handleBlur}
          onMarkLoaded={engine.markLoaded}
          registerNode={registerNode}
        />
      ))}
      {engine.ghosts.map((ghost) => (
        <MasonryGhostItem
          key={`ghost-${ghost.id}`}
          ghost={ghost}
          registerGhost={registerGhost}
        />
      ))}
      {openItem && openId && (
        <MasonryLightbox
          openId={openId}
          openItem={openItem}
          count={ordered.length}
          radius={radius}
          measured={engine.measured}
          closing={closing}
          nodesRef={nodesRef}
          onClose={closeBox}
          onStep={stepBox}
          boxRef={boxRef}
        />
      )}
    </ul>
  );
}

export default Masonry;
