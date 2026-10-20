"use client";

import { useEffect, useState } from "react";

const WA_BASE = "https://wa.me/5554991222522";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onResize = () => setIsDesktop(window.innerWidth >= 900);
    onScroll();
    onResize();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <nav
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between gap-5 border-b border-gold/15 backdrop-blur-xl transition-[background,padding] duration-[400ms]"
      style={{
        background: scrolled ? "rgba(10,9,8,.9)" : "rgba(12,12,12,.55)",
        padding: scrolled
          ? "12px clamp(20px,5vw,64px)"
          : "18px clamp(20px,5vw,64px)",
      }}
    >
      <a href="#top" className="flex flex-none flex-col gap-1 leading-none">
        <span className="font-serif text-[18px] tracking-[0.06em] text-cream sm:text-[22px]">
          Sibéllÿ Sãlla
        </span>
        <span className="text-[8px] tracking-[0.28em] uppercase text-gold sm:text-[9px] sm:tracking-[0.34em]">
          Espaço Terapêutico
        </span>
      </a>

      {isDesktop && (
        <div className="flex items-center gap-8">
          <a
            href="#sobre"
            className="text-[13px] tracking-[0.16em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Sobre
          </a>
          <a
            href="#atendimentos"
            className="text-[13px] tracking-[0.16em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Atendimentos
          </a>
          <a
            href="#depoimentos"
            className="text-[13px] tracking-[0.16em] uppercase text-cream-dim hover:text-gold transition-colors"
          >
            Depoimentos
          </a>
        </div>
      )}

      <a
        href={`${WA_BASE}?text=${encodeURIComponent(
          "Olá, Sibéllÿ! Vi seu site e gostaria de agendar uma sessão."
        )}`}
        target="_blank"
        rel="noopener"
        className="inline-flex flex-none items-center justify-center whitespace-nowrap rounded-full border border-gold/50 bg-gold/[.07] px-3 py-2 text-[10px] leading-none tracking-[0.08em] uppercase text-cream transition-all duration-300 hover:bg-gold hover:text-ink hover:border-gold hover:shadow-[0_12px_40px_rgba(201,162,75,0.28)] sm:px-[22px] sm:py-3 sm:text-xs sm:tracking-[0.14em]"
      >
        <span className="sm:hidden">Agendar</span>
        <span className="hidden sm:inline">Agendar no WhatsApp</span>
      </a>
    </nav>
  );
}
