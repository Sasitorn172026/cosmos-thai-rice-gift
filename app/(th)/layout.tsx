import type { Viewport } from "next";
import { RootHtml, buildMetadata } from "@/components/root-html";
import { th } from "@/content/th";

export const metadata = buildMetadata(th);
export const viewport: Viewport = { themeColor: "#f2ebdd" };

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootHtml lang="th">{children}</RootHtml>;
}
