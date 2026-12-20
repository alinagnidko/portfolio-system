"use client";

import { useEffect } from "react";

const blocks = ".screen-intro, .screen-block, .cf-case > *";

/**
 * Wide screens: one turn of the wheel shows the next block whole, like the next frame of a film.
 * A block taller than the window is read in steps, down to its bottom. The keyboard, the scrollbar
 * and narrow screens scroll as usual.
 */
export function BlockSteps() {
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    // A touchpad keeps sending events after the fingers have left: they belong to the same move.
    let until = 0;
    let last = 0;

    /** Whether something under the pointer has its own scrolling. */
    function scrollsItself(target: EventTarget | null) {
      for (let element = target as Element | null; element && element !== document.body; element = element.parentElement) {
        if (element.scrollHeight > element.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(element).overflowY)) return true;
      }
      return false;
    }

    /** The places where the page rests. */
    function stops() {
      const height = window.innerHeight;
      const end = document.documentElement.scrollHeight - height;
      const places = [0, end];
      for (const block of document.querySelectorAll<HTMLElement>(blocks)) {
        const box = block.getBoundingClientRect();
        if (box.height < 100) continue;
        const top = box.top + window.scrollY - parseFloat(getComputedStyle(block).marginTop);
        places.push(top);
        if (box.height > height + 8) places.push(top + box.height - height);
      }
      const sorted = places.map((place) => Math.round(Math.min(Math.max(place, 0), end))).sort((a, b) => a - b);
      // Places a few lines apart, like the top of the page and the first block under the header, are one.
      return sorted.filter((place, index) => index === 0 || place - sorted[index - 1] > 90);
    }

    function turn(event: WheelEvent) {
      if (!wide.matches || event.ctrlKey || event.defaultPrevented) return;
      if (!event.deltaY || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (document.querySelector("dialog[open]") || scrollsItself(event.target)) return;
      event.preventDefault();

      const now = event.timeStamp;
      const quiet = now - last > 120;
      last = now;
      if (now < until || (!quiet && now < until + 600)) return;

      const down = event.deltaY > 0;
      const here = window.scrollY;
      const places = stops();
      const found = down ? places.find((place) => place > here + 8) : places.findLast((place) => place < here - 8);
      if (found === undefined) return;

      until = now + 500;
      const height = window.innerHeight;
      const top = down ? Math.min(found, here + height) : Math.max(found, here - height);
      window.scrollTo({ top, behavior: calm.matches ? "auto" : "smooth" });
    }

    window.addEventListener("wheel", turn, { passive: false });
    return () => window.removeEventListener("wheel", turn);
  }, []);

  return null;
}
