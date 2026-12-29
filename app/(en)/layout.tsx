import type { Viewport } from "next";
import { RootHtml, buildMetadata } from "@/components/root-html";
import { en } from "@/content/en";

export const metadata = buildMetadata(en);
export const viewport: Viewport = { themeColor: "#f2ebdd" };

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootHtml lang="en">{children}</RootHtml>;
}
