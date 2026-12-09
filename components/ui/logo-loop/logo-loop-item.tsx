import React from "react";
import type { LogoItem } from "./types";

const renderVisual = (
  item: LogoItem,
  keyProp: string,
  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode,
): React.ReactNode => {
  if (renderItem) return renderItem(item, keyProp);
  if ("node" in item) {
    return (
      <span
        className="logoloop__node"
        aria-hidden={!!item.href && !item.ariaLabel}
      >
        {item.node}
      </span>
    );
  }
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={item.src}
      srcSet={item.srcSet}
      sizes={item.sizes}
      width={item.width}
      height={item.height}
      alt={item.alt ?? ""}
      title={item.title}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
};

const getItemName = (item: LogoItem): string => {
  if ("node" in item) {
    return item.ariaLabel || item.title || "logo link";
  }
  return item.alt || item.title || "logo link";
};

const getItemStyle = (hoverColor?: string): React.CSSProperties | undefined => {
  if (!hoverColor) return undefined;
  return {
    "--logoloop-item-color": hoverColor,
  } as React.CSSProperties;
};

interface LogoLoopItemProps {
  item: LogoItem;
  keyProp: string;
  isPrimary: boolean;
  labels: "none" | "inline" | "below" | "hover";
  renderItem?: (item: LogoItem, key: React.Key) => React.ReactNode;
  disableLinks?: boolean;
}

export const LogoLoopItem = ({
  item,
  keyProp,
  isPrimary,
  labels,
  renderItem,
  disableLinks,
}: LogoLoopItemProps) => {
  const isNode = "node" in item;
  const visual = renderVisual(item, keyProp, renderItem);
  const showText = (labels === "inline" || labels === "below") && !!item.title;
  const name = getItemName(item);
  const hasLink = !disableLinks && !!item.href;

  const inner = (
    <>
      {visual}
      {showText && (
        <span className="logoloop__label" aria-hidden={!isNode && !!item.alt}>
          {item.title}
        </span>
      )}
    </>
  );

  return (
    <li
      className="logoloop__item"
      data-color={item.hoverColor ? "" : undefined}
      style={getItemStyle(item.hoverColor)}
    >
      {hasLink ? (
        <a
          className="logoloop__content"
          href={item.href}
          aria-label={name}
          target="_blank"
          rel="noreferrer noopener"
          draggable={false}
          tabIndex={isPrimary ? undefined : -1}
        >
          {inner}
        </a>
      ) : (
        <div className="logoloop__content">{inner}</div>
      )}
      {labels === "hover" && item.title && (
        <span className="logoloop__tip" aria-hidden="true">
          {item.title}
        </span>
      )}
    </li>
  );
};
