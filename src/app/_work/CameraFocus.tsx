"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * The viewfinder that finds focus each time it comes into view. Without scripts, or with reduced
 * motion, it is simply sharp.
 */
export function CameraFocus({ id, children }: { id: string; children: ReactNode }) {
  const finder = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = finder.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Out of focus again only when it has left the window, so it does not flicker on the edge.
        if (entry.intersectionRatio >= 0.6) box.dataset.focus = "on";
        else if (!entry.isIntersecting) box.dataset.focus = "off";
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="cf-camera" ref={finder} id={id} data-frame="Camera">
      {children}
    </div>
  );
}
