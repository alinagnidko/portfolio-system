"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type PlayOnViewProps = {
  id: string;
  className: string;
  /** Name of the block for the film strip menu. */
  frame: string;
  /** The block is only a picture: screen readers pass it by. */
  decorative?: boolean;
  children: ReactNode;
};

/**
 * A block whose animation plays each time it comes into view: the styles watch data-play.
 * Without scripts, or with reduced motion, it simply stands still.
 */
export function PlayOnView({ id, className, frame, decorative = false, children }: PlayOnViewProps) {
  const block = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = block.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Ready again only when it has left the window, so it does not flicker on the edge.
        if (entry.intersectionRatio >= 0.6) box.dataset.play = "on";
        else if (!entry.isIntersecting) box.dataset.play = "off";
      },
      { threshold: [0, 0.6] },
    );
    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={className} ref={block} id={id} data-frame={frame} aria-hidden={decorative || undefined}>
      {children}
    </div>
  );
}
