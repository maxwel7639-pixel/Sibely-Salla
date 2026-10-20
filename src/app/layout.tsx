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

const siteUrl = "https://sibely-salla.vercel.app";
const title = "Sibéllÿ Sãlla — Espaço Terapêutico";
const description =
  "Terapia integrativa e sistêmica 100% on-line com Sibéllÿ Sãlla. Constelação familiar, Mesa Quântica, IRT e Reiki para identificar a origem dos padrões que bloqueiam a sua vida.";
const ogDescription = "Terapia integrativa e sistêmica 100% on-line";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description: ogDescription,
    url: siteUrl,
    siteName: "Sibéllÿ Sãlla",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Sibéllÿ Sãlla — Terapeuta Integrativa e Sistêmica",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: ogDescription,
    images: ["/og-image.jpg"],
  },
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
