import { gsap } from "@/lib/gsap";

/**
 * Tears the stub of a ticket off along its dashed line, then calls `done`. The stub is the piece
 * of paper next to the main part; the ticket around both gets data-torn for the torn edges.
 */
export function tearStub(stub: HTMLElement, done: () => void) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
  // A second press while it is tearing does nothing.
  if (gsap.isTweening(stub)) return;

  // On wide screens the stub is at the side and opens from the top; on narrow ones it is below
  // and opens from the left.
  const wide = window.matchMedia("(min-width: 64rem)").matches;
  const start = wide ? { rotation: 3.5 } : { rotation: -2.5 };
  const off = wide ? { x: 36, y: 14, rotation: 8 } : { x: 6, y: 20, rotation: -4 };

  gsap
    .timeline({ onComplete: done })
    .set(stub, { transformOrigin: wide ? "0% 100%" : "100% 0%" })
    .call(() => stub.parentElement?.setAttribute("data-torn", ""))
    // The paper gives way little by little from one end...
    .to(stub, { ...start, duration: 0.35, ease: "steps(5)" })
    // ...and then the stub comes off.
    .to(stub, { ...off, duration: 0.4, ease: "back.out(1.7)" }, "+=0.08")
    .to({}, { duration: 0.35 });
}

/** Puts the stub back, once the window over the page is closed. */
export function mendStub(stub: HTMLElement) {
  gsap.to(stub, {
    x: 0,
    y: 0,
    rotation: 0,
    duration: 0.55,
    ease: "power2.inOut",
    clearProps: "all",
    onComplete: () => stub.parentElement?.removeAttribute("data-torn"),
  });
}
