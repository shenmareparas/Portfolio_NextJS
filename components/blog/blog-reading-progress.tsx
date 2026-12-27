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
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] bg-transparent"
    >
      <m.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-primary"
      />
    </div>
  );
}
