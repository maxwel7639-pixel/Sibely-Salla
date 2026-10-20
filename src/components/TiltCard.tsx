"use client";

import { useRef } from "react";

export default function TiltCard({
  children,
  max = 10,
  className = "",
  style,
}: {
  children: React.ReactNode;
  max?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const onPointerMove = (ev: React.PointerEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const r = wrap.getBoundingClientRect();
    const px = (ev.clientX - r.left) / r.width - 0.5;
    const py = (ev.clientY - r.top) / r.height - 0.5;
    inner.style.transition = "transform .18s ease-out";
    inner.style.transform = `rotateY(${(px * max).toFixed(2)}deg) rotateX(${(-py * max).toFixed(
      2
    )}deg) translateZ(14px) scale(1.012)`;
  };

  const onPointerLeave = () => {
    const inner = innerRef.current;
    if (!inner) return;
    inner.style.transition = "transform .7s cubic-bezier(.2,.7,.2,1)";
    inner.style.transform = "none";
  };

  return (
    <div
      ref={wrapRef}
      className={className}
      style={{ perspective: "900px", ...style }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div
        ref={innerRef}
        style={{
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform .5s cubic-bezier(.2,.7,.2,1)",
        }}
      >
        {children}
      </div>
    </div>
  );
}
