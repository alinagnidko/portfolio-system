import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";

/** Effects made for one particular block each. Called together with the scenes. */
export function playSpecials(page: Element, still = false) {
  // Letters only appear, so this one stays when less motion is asked for.
  typeTagline(page);
  if (still) return;
  correctPunchline(page);
  typeScript(page);
  flyPlane(page);
  chaseBulbs(page);
}

/** The page of the script is typed line by line, with a caret, when it comes into view. */
function typeScript(page: Element) {
  const sheet = page.querySelector(".sf-page");
  if (!sheet) return;

  let caret: Element | undefined;
  const moveCaret = (next?: Element) => {
    caret?.classList.remove("sf-caret");
    next?.classList.add("sf-caret");
    caret = next;
  };
  const typing = gsap.timeline({
    scrollTrigger: { trigger: sheet, start: "top 60%", once: true },
    onComplete: () => moveCaret(),
  });

  sheet.querySelectorAll<HTMLElement>(".sf-slug > span:first-child, .sf-direction, dt, dd, .sf-cut").forEach((line) => {
    const { chars } = SplitText.create(line, { type: "words,chars" });
    // The marker of an answer is drawn behind the line while it is typed, up to the last letter.
    const mark = line.querySelector("mark");
    const color = mark ? getComputedStyle(mark).backgroundColor : "";
    if (mark) {
      gsap.set(mark, { backgroundColor: "transparent" });
      gsap.set(line, { backgroundImage: "none", backgroundRepeat: "no-repeat" });
    }
    typing.from(
      chars,
      {
        opacity: 0,
        duration: 0.01,
        stagger: {
          each: 0.015,
          onStart(this: gsap.core.Tween) {
            const letter = this.targets<Element>()[0];
            moveCaret(letter);
            if (mark?.contains(letter)) paintMarker(line, mark, letter, color);
          },
        },
      },
      // A short breath before the next line, as on a typewriter.
      "+=0.06",
    );
    // Typed: the marker goes back to the styles, so it follows the window again.
    if (mark) {
      typing.call(() => {
        line.style.backgroundImage = "none";
        mark.style.backgroundColor = "";
      });
    }
  });
}

/** Covers the marked text up to this letter: the rows above in full, its own row as far as the letter. */
function paintMarker(line: HTMLElement, mark: Element, letter: Element, color: string) {
  const box = line.getBoundingClientRect();
  const last = letter.getBoundingClientRect();
  const middle = last.top + last.height / 2;
  const rows = Array.from(mark.getClientRects()).filter((row) => row.top < middle);

  line.style.backgroundImage = rows.map(() => `linear-gradient(${color}, ${color})`).join();
  line.style.backgroundSize = rows
    .map((row) => `${row.bottom < middle ? row.width : last.right - row.left}px ${row.height}px`)
    .join();
  line.style.backgroundPosition = rows.map((row) => `${row.left - box.left}px ${row.top - box.top}px`).join();
}

/** The slogan of a case appears letter by letter, like a title card. */
function typeTagline(page: Element) {
  const tagline = page.querySelector(".cf-tagline");
  if (!tagline) return;

  SplitText.create(tagline, {
    type: "words,chars",
    // Splits again when the font arrives or the window changes.
    autoSplit: true,
    onSplit: (split) => gsap.from(split.chars, { opacity: 0, duration: 0.05, stagger: 0.05, delay: 0.4 }),
  });
}

/** "About me": "infinity" is struck out on screen, then "usability" is written above it. */
function correctPunchline(page: Element) {
  const struck = page.querySelector<HTMLElement>("[data-intro] s");
  const written = struck?.closest("p")?.previousElementSibling;
  if (!struck || !written) return;

  // The line of <s> is swapped for one that can be drawn.
  gsap.set(struck, {
    textDecorationLine: "none",
    backgroundImage: "linear-gradient(currentColor, currentColor)",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "0% 58%",
  });
  gsap
    .timeline({ delay: 1.4 })
    .fromTo(struck, { backgroundSize: "0% 3px" }, { backgroundSize: "100% 3px", duration: 0.6, ease: "power2.inOut" })
    .fromTo(
      written,
      { clipPath: "inset(-20% 100% -20% 0%)" },
      { clipPath: "inset(-20% 0% -20% 0%)", duration: 0.9, ease: "none", clearProps: "clipPath" },
      "+=0.15",
    );
}

/** The paper plane flies along the dotted route as the page scrolls and stays where it lands. */
function flyPlane(page: Element) {
  const plane = page.querySelector("[data-route-plane]");
  const route = page.querySelector("[data-route]");
  if (!plane || !route) return;

  gsap.fromTo(
    plane,
    { x: 290, y: 70 },
    {
      // Points of the dotted line, in the units of the drawing; the last one is where the plane rests.
      motionPath: {
        path: [
          { x: 290, y: 70 },
          { x: 425, y: 27 },
          { x: 660, y: 69 },
          { x: 940, y: 21 },
          { x: 1215, y: 77 },
          { x: 1377, y: 30 },
        ],
        curviness: 1.25,
        // The drawn plane already looks up and to the right.
        autoRotate: 47,
      },
      ease: "none",
      immediateRender: true,
      // Landed: the scroll lets go of the plane, so scrolling back does not fly it away again.
      onComplete() {
        (this as unknown as gsap.core.Tween).scrollTrigger?.kill(false, true);
      },
      scrollTrigger: { trigger: route, start: "top 90%", end: "clamp(top 30%)", scrub: 0.5 },
    },
  );
}

/** The bulbs of the sign run in a chase for a few seconds each time the sign comes into view. */
function chaseBulbs(page: Element) {
  const bulbs = page.querySelectorAll<HTMLElement>(".marquee-bulbs");
  // Without a graphics card every frame is drawn by the processor, see _home/graphics.js.
  if (bulbs.length === 0 || document.querySelector("[data-no-gpu]")) return;

  // Every third bulb is bright. The tiles must be exactly 2rem for the mask to fit them.
  gsap.set(bulbs, {
    backgroundRepeat: "repeat-x",
    maskImage: "linear-gradient(90deg, #000 0 33.333%, rgb(0 0 0 / 0.3) 0)",
    maskSize: "6rem 100%",
  });
  const chase = gsap.fromTo(
    bulbs,
    { maskPosition: "0rem 0%" },
    // Stops by itself within five seconds, so it does not distract from reading.
    { maskPosition: "6rem 0%", duration: 0.75, ease: "steps(3)", repeat: 5, paused: true },
  );
  ScrollTrigger.create({
    trigger: bulbs[0],
    start: "top 90%",
    onEnter: () => chase.restart(),
    onEnterBack: () => chase.restart(),
  });
}
