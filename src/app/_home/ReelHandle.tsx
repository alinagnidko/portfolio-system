"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";

type ReelHandleProps = {
  /** How far down the page the visitor is, from 0 to 1. */
  progress: number;
  /** Called on a click without dragging. */
  onOpen: () => void;
};

/** A press that moves less than this, in pixels, counts as a click. */
const DRAG_START = 4;

/**
 * A film reel that works as a scroll slider at the right edge: it travels down with the page and
 * turns, and it can be dragged to scroll. A click opens the film strip menu.
 */
export function ReelHandle({ progress, onOpen }: ReelHandleProps) {
  const drag = useRef({ startY: 0, active: false, moved: false });

  function start(event: PointerEvent<HTMLButtonElement>) {
    drag.current = { startY: event.clientY, active: true, moved: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const state = drag.current;
    if (!state.active) return;
    if (!state.moved && Math.abs(event.clientY - state.startY) < DRAG_START) return;
    state.moved = true;

    const page = document.documentElement;
    const size = event.currentTarget.offsetHeight;
    const share = (event.clientY - size / 2) / (window.innerHeight - size);
    // Snapping would pull against the hand, so it is off while dragging.
    page.style.scrollSnapType = "none";
    window.scrollTo({
      top: Math.min(1, Math.max(0, share)) * (page.scrollHeight - window.innerHeight),
      behavior: "instant",
    });
  }

  function end() {
    drag.current.active = false;
    document.documentElement.style.scrollSnapType = "";
  }

  return (
    <button
      className="reel-slider flex cursor-grab touch-none items-center rounded-full text-accent transition-colors select-none hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:cursor-grabbing"
      style={{ "--reel-progress": progress } as CSSProperties}
      type="button"
      aria-label="Page position: drag to scroll, click for the section menu"
      onPointerDown={start}
      onPointerMove={move}
      onPointerUp={end}
      onPointerCancel={end}
      onClick={() => {
        if (!drag.current.moved) onOpen();
      }}
    >
      {/* Arrow towards the page */}
      <svg className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="2.5" aria-hidden="true">
        <path d="M10.5 2.5 5 8l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {/* The reel turns as the page moves */}
      <svg className="reel-turn size-reel drop-shadow-valance" viewBox="0 0 40 40" aria-hidden="true">
        <circle className="fill-current" cx="20" cy="20" r="19" />
        <g className="fill-canvas">
          <circle cx="20" cy="9.5" r="5" />
          <circle cx="30" cy="16.8" r="5" />
          <circle cx="26.2" cy="28.5" r="5" />
          <circle cx="13.8" cy="28.5" r="5" />
          <circle cx="10" cy="16.8" r="5" />
          <circle cx="20" cy="20" r="2.5" />
        </g>
      </svg>
    </button>
  );
}
