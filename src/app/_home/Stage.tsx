"use client";

import Link from "next/link";
import { useEffect, useRef, type ReactNode } from "react";
import { startCurtains } from "./cloth-curtains";

/** The stage: curtains on both sides, drawn on a canvas, and the content between them. */
export function Stage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const probeRef = useRef<HTMLDivElement>(null);

  useEffect(() => startCurtains(stageRef.current, canvasRef.current, probeRef.current), []);

  // These two boxes tell the script how wide the open curtains are. They become
  // visible, as plain curtains, only when WebGL is not available.
  const curtain =
    "invisible absolute inset-y-0 w-curtain bg-curtain group-data-no-gl:visible max-nav:w-curtain-narrow";

  return (
    <div
      className="group relative flex min-h-stage flex-col items-center overflow-hidden px-curtain pt-stage-top pb-8 film-grain nav:justify-centermax-nav:px-curtain-narrow max-nav:pt-stage-top-narrow"
      ref={stageRef}
    >
      <canvas
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        ref={canvasRef}
        aria-hidden="true"
      />
      <div className={`left-0 ${curtain}`} ref={probeRef} aria-hidden="true" />
      <div className={`right-0 ${curtain}`} aria-hidden="true" />

      <div className="flex w-full flex-col items-center gap-6 px-2 motion-safe:animate-reveal motion-reduce:animate-fade phone:px-4">
        {children}
      </div>
    </div>
  );
}

/** The two lines under the poster: availability and the way down to the projects. */
export function StageStatus() {
  return (
    <p className="flex flex-col items-center gap-2 text-center font-mono text-body text-accent nav:flex-row">
      <span className="flex items-center gap-2">
        <svg className="size-2 shrink-0 fill-success" viewBox="0 0 8 8" aria-hidden="true">
          <circle cx="4" cy="4" r="4" />
        </svg>
        Open to full-time roles
      </span>
      <span className="mx-3 max-nav:hidden" aria-hidden="true">
        ·
      </span>
      <Link
        className="rounded-control transition-colors hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        href="#now-showing"
      >
        Now showing{" "}
        <span className="inline-block motion-safe:animate-cue" aria-hidden="true">
          ↓
        </span>
      </Link>
    </p>
  );
}
