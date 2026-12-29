import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Thai_Looped, Prompt, Reenie_Beanie } from "next/font/google";
import "./globals.css";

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

const title = "Thai Rice Gift Set ของขวัญจากข้าวไทย | Cosmos & Harmony × ข้าวธรรมชาติ";
const description =
  "ชุดของขวัญข้าวไทย มีข้าวกล้องหอมมะลิ 105 จากเชียงราย สบู่ข้าว 4 สายพันธุ์ ครีมบำรุงมือ และน้ำมันบำรุงผิวข้าวก่ำ ห่อด้วยผ้าที่ใช้ซ้ำได้";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "th_TH",
    siteName: "Cosmos & Harmony × ข้าวธรรมชาติ",
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#f2ebdd" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th" className={`${prompt.variable} ${plex.variable} ${reenie.variable}`}>
      <body>{children}</body>
    </html>
  );
}
