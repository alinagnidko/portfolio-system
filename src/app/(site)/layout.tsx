import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import { Footer } from "@/components/Footer";
import { behance, linkedin } from "../_home/contacts";
import { Header } from "../_home/Header";
import { PreviewBanner } from "../_preview/PreviewBanner";
import { fontVariables } from "../fonts";
import "../globals.css";

const title = "Alina Hnidko — UI/UX Designer";
const description =
  "I design websites and apps for product and service teams, so people reach their goal faster.";

// The tab icon (icon.svg, apple-icon.png) and the link preview picture (opengraph-image.png)
// are picked up by Next.js from the files next to this one.
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-system-xi-cyan.vercel.app"),
  title,
  description,
  openGraph: { type: "website", siteName: "Alina Hnidko", url: "/", title, description },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <Suspense fallback={null}>
          <PreviewBanner />
        </Suspense>
        <Header />
        {/* One page dissolves into the next; the timing is in globals.css */}
        <ViewTransition>{children}</ViewTransition>
        <div className="snap-end">
          <Footer credit="Designed and directed by Alina Hnidko" links={[behance, linkedin]} topHref="#top" year={2026} />
        </div>
      </body>
    </html>
  );
}
