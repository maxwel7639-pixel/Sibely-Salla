import type { Metadata } from "next";
import { Cormorant_Garamond, Karla } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const karla = Karla({
  variable: "--font-karla",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sibéllÿ Sãlla — Espaço Terapêutico",
  description:
    "Terapia integrativa e sistêmica 100% on-line com Sibéllÿ Sãlla. Constelação familiar, Mesa Quântica, IRT e Reiki para identificar a origem dos padrões que bloqueiam a sua vida.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${karla.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
