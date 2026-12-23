"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { playScenes } from "./scenes";
import { playSpecials } from "./specials";

/**
 * Motion of one page: put it inside the <main> of the page. It finds the blocks of that page and
 * the footer, so the blocks themselves stay server components.
 */
export function Motion() {
  const marker = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const page = marker.current?.closest("main");
    if (!page) return;

    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      playScenes(page);
      playSpecials(page);
      // Pictures that come later move the blocks below them.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      return () => window.removeEventListener("load", refresh);
    });
  });

  return <span ref={marker} hidden />;
}
