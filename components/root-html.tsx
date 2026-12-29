import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai_Looped, Prompt, Reenie_Beanie } from "next/font/google";
import type { Content } from "@/content/shared";
import "@/app/globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["thai", "latin"],
  weight: ["400", "500"],
});

const plex = IBM_Plex_Sans_Thai_Looped({
  variable: "--font-plex",
  subsets: ["thai", "latin"],
  weight: ["400", "600"],
});

const reenie = Reenie_Beanie({
  variable: "--font-reenie",
  subsets: ["latin"],
  weight: "400",
});

export function buildMetadata({ lang, meta }: Content): Metadata {
  return {
    metadataBase: new URL("https://cosmos-thai-rice-gift.vercel.app"),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: lang === "th" ? "/" : "/en",
      languages: { th: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: lang === "th" ? "th_TH" : "en_US",
      siteName: "Cosmos & Harmony × Khao Thammachad",
    },
    twitter: { card: "summary_large_image", title: meta.title, description: meta.description },
  };
}

export function RootHtml({ lang, children }: { lang: Content["lang"]; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${prompt.variable} ${plex.variable} ${reenie.variable}`}>
      <body>{children}</body>
    </html>
  );
}
