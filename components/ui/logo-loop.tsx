"use client";

import React, {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./logo-loop.css";
import {
  clamp,
  computeDirSign,
  computeHoverValue,
  computeContainerStyle,
} from "./logo-loop/math";
import { createEngine } from "./logo-loop/engine";
import { LogoLoopItem } from "./logo-loop/logo-loop-item";
import type { LogoItem, LogoLoopProps, EngineConfig } from "./logo-loop/types";

export type { LogoItem, LogoLoopProps };

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export const LogoLoop = memo(
  ({
    logos,
    speed = 120,
    direction = "left",
    width = "100%",
    logoHeight = 28,
    gap = 32,
    pauseOnHover,
    hoverSpeed,
    fadeOut = true,
    fadeOutWidth = 0.12,
    scaleOnHover = false,
    layout = "line",
    bend = 0.5,
    focus = 0,
    magnify = 0,
    tiltX = 0,
    tiltY = 0,
    step = false,
    muted = 0,
    labels = "none",
    draggable = true,
    scrollBoost = 0,
    intro = true,
    renderItem,
    ariaLabel = "Partner logos",
    className,
    style,
    disableLinks = false,
  }: LogoLoopProps) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const engineRef = useRef<ReturnType<typeof createEngine> | null>(null);
    const [{ copies, primary }, setLayout] = useState({
      copies: 3,
      primary: 1,
    });
    const [introPending] = useState(intro);

    const vertical = direction === "up" || direction === "down";
    const dirSign = computeDirSign(vertical, direction);
    const hoverValue = computeHoverValue(hoverSpeed, pauseOnHover);

    const currentConfig: EngineConfig = useMemo(
      () => ({
        speed,
        dirSign,
        hoverValue,
        vertical,
        layout,
        bend,
        focus,
        magnify,
        tiltX,
        tiltY,
        step,
        draggable,
        scrollBoost,
        intro,
        scaleOnHover,
        labels,
        links: logos.some((item) => !disableLinks && !!item.href),
      }),
      [
        speed,
        dirSign,
        hoverValue,
        vertical,
        layout,
        bend,
        focus,
        magnify,
        tiltX,
        tiltY,
        step,
        draggable,
        scrollBoost,
        intro,
        scaleOnHover,
        labels,
        logos,
        disableLinks,
      ],
    );

    const config = useRef<EngineConfig>(currentConfig);

    useIsomorphicLayoutEffect(() => {
      config.current = currentConfig;
    }, [currentConfig]);

    useIsomorphicLayoutEffect(() => {
      if (!rootRef.current || !trackRef.current) return;
      const engine = createEngine(
        rootRef.current,
        trackRef.current,
        config,
        setLayout,
      );
      engineRef.current = engine;
      return () => {
        engine.destroy();
        engineRef.current = null;
      };
    }, []);

    useIsomorphicLayoutEffect(() => {
      engineRef.current?.refresh();
    }, [
      copies,
      primary,
      logos,
      vertical,
      logoHeight,
      gap,
      labels,
      layout,
      bend,
      focus,
      magnify,
      tiltX,
      tiltY,
      scaleOnHover,
    ]);

    useEffect(() => {
      engineRef.current?.wake();
    });

    const lists = useMemo(
      () =>
        Array.from({ length: copies }, (_, copyIndex) => {
          const isPrimary = copyIndex === primary;
          return (
            <ul
              className="logoloop__list"
              key={copyIndex}
              aria-hidden={isPrimary ? undefined : true}
            >
              {logos.map((item, itemIndex) => (
                <LogoLoopItem
                  key={`${copyIndex}-${itemIndex}`}
                  keyProp={`${copyIndex}-${itemIndex}`}
                  item={item}
                  isPrimary={isPrimary}
                  labels={labels}
                  renderItem={renderItem}
                  disableLinks={disableLinks}
                />
              ))}
            </ul>
          );
        }),
      [copies, primary, logos, renderItem, labels, disableLinks],
    );

    const amount = clamp(muted, 0, 1);
    const containerStyle = computeContainerStyle(
      vertical,
      width,
      gap,
      logoHeight,
      muted,
      fadeOut,
      fadeOutWidth,
      style,
    );

    const rootClassName = [
      "logoloop",
      vertical ? "logoloop--vertical" : "logoloop--horizontal",
      scaleOnHover && "logoloop--scale-hover",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={rootRef}
        className={rootClassName}
        style={containerStyle}
        role="region"
        aria-label={ariaLabel}
        data-intro={introPending ? "" : undefined}
        data-draggable={draggable ? "" : undefined}
        data-muted={amount > 0 ? "" : undefined}
        data-labels={labels !== "none" ? labels : undefined}
      >
        <div className="logoloop__track" ref={trackRef}>
          {lists}
        </div>
      </div>
    );
  },
);

LogoLoop.displayName = "LogoLoop";

export default LogoLoop;
