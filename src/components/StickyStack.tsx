"use client";

import { Children, useEffect, useRef } from "react";

export default function StickyStack({
  children,
  topOffset = 104,
  peek = 20,
}: {
  children: React.ReactNode;
  topOffset?: number;
  /** Extra top offset added per card so earlier cards peek out behind later ones. */
  peek?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardRefs.current.filter((c): c is HTMLDivElement => !!c);
    if (cards.length < 2) return;

    let raf = 0;
    let active = false;

    const tick = () => {
      for (let i = 0; i < cards.length - 1; i++) {
        const current = cards[i];
        const next = cards[i + 1];
        const nextStickyTop = topOffset + (i + 1) * peek;
        const nextTop = next.getBoundingClientRect().top;
        const span = next.offsetHeight || 1;
        const progress = Math.min(
          Math.max(1 - (nextTop - nextStickyTop) / span, 0),
          1
        );
        current.style.transform = `scale(${(1 - progress * 0.05).toFixed(4)})`;
        current.style.opacity = (1 - progress * 0.35).toFixed(3);
      }
      if (active) raf = requestAnimationFrame(tick);
    };

    const container = containerRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
        if (active) raf = requestAnimationFrame(tick);
        else cancelAnimationFrame(raf);
      },
      { rootMargin: "200px 0px 200px 0px" }
    );
    if (container) io.observe(container);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [topOffset, peek]);

  const items = Children.toArray(children);

  return (
    <div ref={containerRef} className="relative">
      {items.map((child, i) => (
        <div
          key={i}
          className="pb-[16vh] last:pb-0 sm:pb-[28vh] lg:pb-[40vh]"
          style={{ position: "relative", zIndex: i + 1 }}
        >
          <div className="sticky" style={{ top: topOffset + i * peek }}>
            <div
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="origin-top will-change-transform"
            >
              {child}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
