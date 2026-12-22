import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getSettings } from "@/lib/content";
import { portfolioUrl } from "@/lib/social-metadata";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return { metadataBase: new URL(portfolioUrl), title: settings.seoTitle, description: settings.seoDescription };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
