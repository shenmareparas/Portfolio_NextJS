"use client";

import type { MouseEvent, PointerEvent as ReactPointerEvent } from "react";
import type {
  MasonryCaptionMode,
  MasonryGhost,
  MasonryItem,
  MasonryTile,
} from "./types";

interface MasonryTileItemProps {
  tile: MasonryTile;
  index: number;
  lightbox: boolean;
  hasClickHandler: boolean;
  captionMode: MasonryCaptionMode;
  stacked?: boolean;
  onCardClick: (
    event: MouseEvent<HTMLElement>,
    item: MasonryItem,
    index: number,
  ) => void;
  onPointerDown: (event: ReactPointerEvent<HTMLElement>, id: string) => void;
  onEnter: (id: string) => void;
  onLeave: (event: ReactPointerEvent<HTMLElement>) => void;
  onTilt: (event: ReactPointerEvent<HTMLElement>) => void;
  onBlur: () => void;
  onMarkLoaded: (id: string) => void;
  registerNode: (id: string, node: HTMLLIElement | null) => void;
}

export function MasonryTileItem({
  tile,
  index,
  lightbox,
  hasClickHandler,
  captionMode,
  stacked = false,
  onCardClick,
  onPointerDown,
  onEnter,
  onLeave,
  onTilt,
  onBlur,
  onMarkLoaded,
  registerNode,
}: MasonryTileItemProps) {
  const { item, id } = tile;
  const label = item.title || item.alt || undefined;
  const hasCaption = Boolean(item.title || item.description);
  const showOverlayCaption =
    captionMode !== "none" && captionMode !== "below" && hasCaption;
  const showBelowCaption = captionMode === "below" && hasCaption;

  const content = (
    <>
      <span className="masonry__media" data-media="">
        <span className="masonry__parallax" data-parallax="">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="masonry__image"
            src={item.img}
            alt={item.alt ?? item.title ?? ""}
            draggable={false}
            decoding="async"
            ref={(image) => {
              if (image?.complete && image.naturalWidth) {
                onMarkLoaded(id);
              }
            }}
            onLoad={() => onMarkLoaded(id)}
            onError={() => onMarkLoaded(id)}
          />
        </span>
        {showOverlayCaption && (
          <span className="masonry__caption" data-mode={captionMode}>
            {item.title && <span className="masonry__title">{item.title}</span>}
            {item.description && (
              <span className="masonry__text">{item.description}</span>
            )}
          </span>
        )}
      </span>
      {showBelowCaption && (
        <span className="masonry__caption" data-mode="below">
          {item.title && <span className="masonry__title">{item.title}</span>}
          {item.description && (
            <span className="masonry__text">{item.description}</span>
          )}
        </span>
      )}
    </>
  );

  const pointerHandlers = {
    className: "masonry__card",
    "data-card": "",
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) =>
      onPointerDown(event, id),
    onPointerEnter: () => onEnter(id),
    onPointerLeave: onLeave,
    onPointerMove: onTilt,
    onFocus: () => onEnter(id),
    onBlur,
  };

  return (
    <li
      ref={(node) => registerNode(id, node)}
      className="masonry__item"
      style={stacked ? undefined : { width: tile.w, height: tile.h }}
      data-id={id}
    >
      {!lightbox && item.url ? (
        <a
          {...pointerHandlers}
          onClick={(event) => onCardClick(event, item, index)}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          draggable={false}
          aria-label={label}
        >
          {content}
        </a>
      ) : lightbox || hasClickHandler ? (
        <button
          {...pointerHandlers}
          onClick={(event) => onCardClick(event, item, index)}
          type="button"
          aria-label={label}
        >
          {content}
        </button>
      ) : (
        <div {...pointerHandlers}>{content}</div>
      )}
    </li>
  );
}

interface MasonryGhostItemProps {
  ghost: MasonryGhost;
  registerGhost: (id: string, node: HTMLLIElement | null) => void;
}

export function MasonryGhostItem({
  ghost,
  registerGhost,
}: MasonryGhostItemProps) {
  return (
    <li
      ref={(node) => registerGhost(ghost.id, node)}
      className="masonry__ghost"
      style={{
        width: ghost.w,
        height: ghost.h,
        transform: `translate3d(${ghost.x}px, ${ghost.y}px, 0) scale(${ghost.s})`,
      }}
      aria-hidden="true"
    >
      <div className="masonry__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="masonry__image"
          src={ghost.item.img}
          alt=""
          data-loaded=""
          draggable={false}
        />
      </div>
    </li>
  );
}
