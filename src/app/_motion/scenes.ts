import { gsap, ScrollTrigger } from "@/lib/gsap";

type Scene = {
  /** What moves. */
  items: string;
  /** Where it comes from. */
  from: gsap.TweenVars;
  /** Seconds between one element and the next. */
  stagger?: number;
  /** Where it ends, when the styles alone cannot say. */
  to?: gsap.TweenVars;
  /** The block that starts the scene; without it, the first of the items. */
  block?: string;
};

const rise = { opacity: 0, y: 56 };
/** A title slides up from behind the edge of the frame. */
const frame = {
  from: { yPercent: 100, clipPath: "inset(-10% -10% 100% -10%)", duration: 0.9 },
  to: { yPercent: 0, clipPath: "inset(-10% -10% -10% -10%)" },
};
/** A card put on the table, a little askew. */
const deal = { opacity: 0, y: 72, rotation: -6 };
/** A ticket slapped onto the board and taped there: it drops, swings and settles. */
const pin = { opacity: 0, y: -48, scale: 1.18, rotation: -10, ease: "back.out(1.8)", duration: 0.7 };
/** A sign or a lamp switched on: it blinks before it stays lit. */
const lamp = { opacity: 0, ease: "rough({ strength: 2, points: 12, randomize: false })", duration: 1.2 };

// Each line is one scene. Speed, height and order are tuned here.
const scenes: Scene[] = [
  // Home
  { items: "#now-showing h2", ...frame },
  { items: "#now-showing h2 + p", from: rise },
  { items: "#now-showing li", from: deal, stagger: 0.18 },
  { items: "#showtimes h2", ...frame },
  { items: "#showtimes li", from: { opacity: 0, x: -64 }, stagger: 0.14 },
  { items: "#principle > div", from: { opacity: 0, scale: 0.92 } },
  { items: "#principle p > span", from: lamp, stagger: 0.35, block: "#principle" },
  { items: "#backstage img", from: { opacity: 0, scale: 1.08, duration: 1.2 } },
  { items: "#backstage h2", ...frame },
  { items: "#backstage h2 ~ *", from: rise, stagger: 0.12 },
  { items: ":is(#box-office, #ticket, #contact-form) h2", ...frame },

  // The ticket of the home, "About me" and contacts pages
  { items: ":is(#box-office, #ticket, #contact-form) > :not(dialog)", from: { opacity: 0, y: 64, rotation: 2 }, stagger: 0.15 },

  // /work
  { items: "#projects-title", ...frame },
  { items: "#projects-title ~ p", from: rise },
  { items: "section[aria-labelledby='projects-title'] li", from: deal, stagger: 0.16 },

  // About me: the first screen runs in like a film
  { items: "[data-intro] .film-perforations ~ div > *", from: { opacity: 0, x: 120 }, stagger: 0.2 },
  { items: "#off-screen h2", ...frame },
  { items: "#off-screen h2 + p", from: rise },
  { items: "#off-screen article", from: deal, stagger: 0.18 },
  { items: "#off-screen ul > li", from: pin, stagger: 0.24 },
  { items: "#process h2", ...frame },
  { items: "#process h2 + p", from: rise },
  { items: "#process ol > li", from: { opacity: 0, scale: 0.6, ease: "back.out(2)" }, stagger: 0.25 },
  { items: "#filmography h2", ...frame },
  { items: "#filmography li", from: { opacity: 0, y: 96 }, stagger: 0.22 },
  { items: "#credits h2", ...frame },
  { items: "#credits dl > div", from: { opacity: 0, y: 80 }, stagger: 0.25 },

  // Case page
  { items: "[id^='lights-'] h2", from: rise },
  { items: ".cf-spot", from: lamp },
  { items: ".cf-lead", from: rise },
  { items: ".cf-problems li", from: { opacity: 0, scale: 0.85 }, stagger: 0.3 },
  { items: ".cf-dressing header", from: rise },
  { items: ".cf-mirror", from: { opacity: 0, scale: 0.94 } },
  { items: ".cf-noteGoals, .cf-noteNeeds, .cf-quote", from: { opacity: 0, y: -48, scale: 1.08 }, stagger: 0.22 },
  { items: ".cf-cast", from: rise },
  { items: ".cf-path > *", from: { opacity: 0, x: 96 }, stagger: 0.15 },
  { items: ".cf-kitLabel", from: rise },
  { items: ".cf-kit h2", ...frame },
  { items: ".cf-swatches li", from: deal, stagger: 0.14 },
  { items: ".cf-fonts, .cf-samples", from: rise, stagger: 0.15 },
  { items: ".cf-bigScreen", from: { opacity: 0, filter: "brightness(3)", duration: 1.4 }, block: ".cf-premiere" },
  { items: ".cf-premiere h2", from: rise, block: ".cf-premiere" },
  { items: ".cf-credits > p, .cf-credits li", from: rise, stagger: 0.16 },

  // The case about this site
  { items: ".sf-why > *", from: rise, stagger: 0.14 },
  { items: ".sf-page", from: { opacity: 0, y: 72, rotation: -2 }, block: ".sf-idea" },
  { items: ".sf-page dl > div", from: rise, stagger: 0.3 },
  { items: ".sf-speaks > h2", ...frame },
  { items: ".sf-speaks li", from: deal, stagger: 0.18 },
  { items: ".sf-show", from: { opacity: 0, scale: 0.94 } },
  { items: ".sf-credits dl > div", from: rise, stagger: 0.18 },
  { items: ".sf-theEnd", from: { opacity: 0, scale: 1.4, duration: 1.2 } },
  { items: ".sf-end li", from: rise, stagger: 0.16 },
];

/**
 * The scroll position at which the top of the block reaches this share of the window height. It is
 * below zero for a block already there when the page opens, so its scene plays at once. A block at
 * the very end of the page, which cannot climb that high, plays when the page is scrolled down.
 */
function when(block: Element, share: number) {
  return () => {
    const position = block.getBoundingClientRect().top + window.scrollY - window.innerHeight * share;
    return Math.min(position, ScrollTrigger.maxScroll(window) - 1);
  };
}

/**
 * Sets up the scenes whose elements are on this page. Each plays once, when the scroll reaches it.
 * With `still` every scene is a plain fade, one element after another as before.
 */
export function playScenes(page: Element, still = false) {
  for (const { items, stagger, block, ...scene } of scenes) {
    const from: gsap.TweenVars = still ? { opacity: 0 } : scene.from;
    const to = still ? undefined : scene.to;
    const targets = Array.from(page.querySelectorAll<HTMLElement>(items));
    if (targets.length === 0) continue;

    const vars: gsap.TweenVars = {
      duration: from.duration ?? 0.8,
      ease: from.ease ?? "power3.out",
      stagger,
      // Gives the elements back to their styles, so hover and tilt work as before.
      clearProps: "transform,translate,rotate,scale,opacity,filter,clipPath",
      scrollTrigger: {
        trigger: (block && page.querySelector(block)) || targets[0],
        start: when((block && page.querySelector(block)) || targets[0], 0.85),
        once: true,
      },
    };
    if (to) gsap.fromTo(targets, from, { ...to, ...vars });
    else gsap.from(targets, { ...from, ...vars });
  }

  // The last frame of every page: "The end".
  const end = document.querySelector("footer > p");
  if (end) {
    gsap.from(end, {
      opacity: 0,
      scale: still ? 1 : 1.6,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: { trigger: end, start: when(end, 0.95), once: true },
    });
  }

}
