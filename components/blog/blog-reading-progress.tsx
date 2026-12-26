"use client";

import { m, useScroll, useSpring } from "framer-motion";

export function BlogReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-16 left-0 right-0 z-40 h-[2px] bg-transparent"
    >
      <m.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-primary"
      />
    </div>
  );
}
