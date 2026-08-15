"use client";

import { Children, useEffect, useRef } from "react";

const DESKTOP_QUERY = "(min-width: 768px)";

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

    const mq = window.matchMedia(DESKTOP_QUERY);

    let raf = 0;
    let inView = false;

    const resetCards = () => {
      cards.forEach((c) => {
        c.style.transform = "";
        c.style.opacity = "";
      });
    };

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
      if (inView && !mq.matches) raf = requestAnimationFrame(tick);
    };

    const container = containerRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !mq.matches) raf = requestAnimationFrame(tick);
        else cancelAnimationFrame(raf);
      },
      { rootMargin: "200px 0px 200px 0px" }
    );
    if (container) io.observe(container);

    // The stack effect is mobile-only: bail out (and clear any inline
    // styles left over) once the viewport crosses into desktop.
    const onMqChange = () => {
      cancelAnimationFrame(raf);
      if (mq.matches) {
        resetCards();
      } else if (inView) {
        raf = requestAnimationFrame(tick);
      }
    };
    mq.addEventListener("change", onMqChange);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", onMqChange);
    };
  }, [topOffset, peek]);

  const items = Children.toArray(children);

  return (
    <div ref={containerRef} className="relative">
      {items.map((child, i) => (
        <div
          key={i}
          className="pb-[16vh] last:pb-0 sm:pb-[24vh]"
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
