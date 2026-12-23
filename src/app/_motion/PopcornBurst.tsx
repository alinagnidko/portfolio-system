"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const pieces = Array.from({ length: 18 }, (_, index) => index);

/** Popcorn flies out when a message has been sent. Decoration only. */
export function PopcornBurst() {
  const root = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<SVGElement>("svg", root.current).forEach((piece, index) => {
          // Spread evenly from left to right, each with its own height.
          const x = gsap.utils.mapRange(0, pieces.length - 1, -200, 200, index) + gsap.utils.random(-20, 20);
          const up = gsap.utils.random(-190, -80);
          gsap
            .timeline({ delay: 0.55 + gsap.utils.random(0, 0.15) })
            .set(piece, { opacity: 1 })
            .to(piece, { x, rotation: gsap.utils.random(-240, 240), duration: 1.5, ease: "power1.out" }, 0)
            .to(piece, { y: up, duration: 0.6, ease: "power2.out" }, 0)
            .to(piece, { y: up + 260, duration: 0.9, ease: "power2.in" }, 0.6)
            .to(piece, { opacity: 0, duration: 0.3 }, 1.2);
        });
      });
    },
    { scope: root },
  );

  return (
    <span className="pointer-events-none absolute left-1/2 top-1/3 z-10" ref={root} aria-hidden="true">
      {pieces.map((piece) => (
        <svg className="absolute -left-3 -top-3 size-6 opacity-0" key={piece} viewBox="0 0 24 24">
          <g className={piece % 3 === 0 ? "fill-accent" : "fill-ink"}>
            <circle cx="8" cy="9" r="6" />
            <circle cx="16" cy="9" r="5" />
            <circle cx="12" cy="16" r="6" />
          </g>
        </svg>
      ))}
    </span>
  );
}
