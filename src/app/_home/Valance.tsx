"use client";

import { useEffect, useRef } from "react";
import { startValance } from "./cloth-valance";

/** The drape across the top of the stage, drawn as cloth on a canvas. */
export function Valance() {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => startValance(boxRef.current, canvasRef.current), []);

  return (
    <div
      className="relative z-10 h-valance data-no-gl:border-b-4 data-no-gl:border-accent data-no-gl:bg-curtain max-nav:h-valance-narrow"
      ref={boxRef}
      aria-hidden="true"
    >
      <canvas
        className="pointer-events-none absolute top-0 left-0 h-valance-canvas w-full drop-shadow-valance max-nav:h-valance-canvas-narrow"
        ref={canvasRef}
      />
    </div>
  );
}
