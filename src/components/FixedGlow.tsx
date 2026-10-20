"use client";

import { useEffect, useRef } from "react";

export default function FixedGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const y = window.scrollY || 0;
      el.style.transform = `translateX(-50%) translateY(${(y * 0.12).toFixed(1)}px)`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="animate-glow pointer-events-none fixed left-1/2 top-[-25vh] z-0 h-[80vh] w-[120vw] -translate-x-1/2"
      style={{
        background:
          "radial-gradient(ellipse at center, rgba(201,162,75,.13), rgba(201,162,75,0) 62%)",
      }}
    />
  );
}
