"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { FilmStrip } from "@/components/FilmStrip";
import { Navigation } from "@/components/Navigation";
import { ReelHandle } from "./ReelHandle";

// The side strip shows the blocks of the current page.
// "Now showing" leads to the page with all projects.
const homeFrames = [
  { label: "Opening", href: "/#top" },
  { label: "Now showing", href: "/work" },
  { label: "Showtimes", href: "/#showtimes" },
  { label: "Backstage", href: "/#backstage" },
  { label: "Résumé", href: "/#resume" },
  { label: "Box office", href: "/#box-office" },
];

// Every frame stays on its page; "Opening" is the first screen.
const aboutFrames = [
  { label: "Opening", href: "/about#top" },
  { label: "Off screen", href: "/about#off-screen" },
  { label: "How I work", href: "/about#process" },
  { label: "Filmography", href: "/about#filmography" },
  { label: "Credits", href: "/about#credits" },
  { label: "Box office", href: "/about#ticket" },
];

type Frame = { label: string; href: string };

/**
 * The blocks of a project page, marked there with `data-frame`: the name on the frame, and either
 * an `id` to scroll to or `data-frame-href` with another page to open.
 */
function readFrames(pathname: string) {
  return Array.from(document.querySelectorAll<HTMLElement>("[data-frame]"))
    .filter((block) => block.getClientRects().length > 0)
    .map((block) => ({
      block,
      label: block.dataset.frame ?? "",
      href: block.dataset.frameHref ?? `${pathname}#${block.id}`,
      here: !block.dataset.frameHref,
    }));
}

/** "Book a talk" leads to the contacts of the current page; other pages use the home page. */
const talkTargets: Record<string, string> = { "/about": "/about#ticket", "/contact": "/contact#contact-form" };

/** The block a frame stands for, if it is on this page. */
function blockSelector(href?: string) {
  if (!href) return null;
  const hash = href.indexOf("#");
  return hash === -1 ? null : href.slice(hash);
}

/**
 * The element on the page that is shown. Next.js keeps the page just left in the document, hidden,
 * so a plain query could find a block of that page.
 */
function onScreen(selector: string) {
  return Array.from(document.querySelectorAll(selector)).find((element) => element.getClientRects().length > 0) ?? null;
}

/** Where the visitor is: past the first screen or not, and in which block. */
function useScrollPosition(pathname: string) {
  const [position, setPosition] = useState<{ past: boolean; active?: string; offset: number; progress: number; found: Frame[] }>({
    found: [],
    past: false,
    offset: 0,
    progress: 0,
  });

  useEffect(() => {
    const frames = pathname === "/about" ? aboutFrames : homeFrames;
    let frame = 0;
    function update() {
      const intro = onScreen("[data-intro]");
      const past = intro ? intro.getBoundingClientRect().bottom < window.innerHeight / 2 : false;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // "Resume" is a button inside Backstage, not a block of its own.
      const reached = (block: Element) => block.getBoundingClientRect().top <= window.innerHeight / 2;
      const marked = pathname.startsWith("/work") ? readFrames(pathname) : [];
      let active: string | undefined;
      if (marked.length > 0) {
        const here = marked.filter((item) => item.here);
        const passed = here.filter((item) => reached(item.block));
        active = atEnd && passed.length > 0 ? here.at(-1)?.href : passed.at(-1)?.href;
      } else {
        const passed = frames.filter((item) => item.href !== "/#resume").filter((item) => {
          const selector = blockSelector(item.href);
          const block = selector ? onScreen(selector) : null;
          return block !== null && reached(block);
        });
        // A page without these blocks has no active item, even at its end.
        active = atEnd && passed.length > 0 ? frames.at(-1)?.href : passed.at(-1)?.href;
      }
      const found = marked.map(({ label, href }) => ({ label, href }));
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const length = document.documentElement.scrollHeight - window.innerHeight;
      const progress = length > 0 ? Math.min(1, Math.max(0, window.scrollY / length)) : 0;
      setPosition({ found, past, active, progress, offset: still ? 0 : -Math.round(window.scrollY / 4) });
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }

    schedule();
    // The blocks of a page can arrive after its address has changed.
    const changes = new MutationObserver(schedule);
    changes.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      changes.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    // The header outlives a change of page, so the position is read again after one.
  }, [pathname]);

  return position;
}

/**
 * Site header. It stays at the top; on wide screens it leaves after the first screen, and a film
 * strip takes over: only its holes show, with a film reel as the scroll slider, at the right edge until clicked.
 */
export function Header({ path }: { path?: string }) {
  const route = usePathname();
  const pathname = path ?? route;
  const { past, active, offset, progress, found } = useScrollPosition(pathname);
  const onAbout = pathname === "/about";
  const onWork = pathname.startsWith("/work");
  // The list of projects is about one screen high, so the strip is there from the start.
  const strip = past || pathname === "/work";
  // The header shows which page this is: "Opening" is the home page
  const page =
    pathname === "/"
      ? "/#top"
      : pathname === "/about" || pathname === "/contact"
        ? pathname
        : onWork
          ? "/work"
          : undefined;
  // The strip opens on a click or a tap only, so that it does not jump out near the scrollbar.
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        className={`sticky top-0 z-30 bg-canvas transition-all duration-300 motion-reduce:transition-none ${past ? "nav:invisible nav:-translate-y-full" : ""}`}
      >
        <div className="mx-auto flex w-full max-w-content items-center gap-2 px-4 py-2 phone:gap-3 phone:px-6 nav:gap-6 nav:px-gutter">
          <Link
            className="mr-auto flex flex-col rounded-control whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent nav:flex-1"
            href="/#top"
          >
            <span className="font-mono text-caption tracking-label text-accent max-phone:tracking-brand">DESIGN FILM STUDIO</span>
            <span className="font-display text-lead tracking-brand text-ink nav:text-heading">
              ALINA HNIDKO
            </span>
          </Link>
          <div className="max-nav:order-last">
            <Navigation activeHref={page} />
          </div>
          <div className="flex justify-end max-tiny:hidden nav:flex-1">
            <Button href={talkTargets[pathname] ?? "/#box-office"}>Book a talk</Button>
          </div>
        </div>
      </header>
      <div
        className={`fixed top-0 right-0 bottom-0 z-30 transition-all duration-300 motion-reduce:transition-none max-nav:hidden ${strip ? "visible film-drawer" : "invisible translate-x-full"}`}
        data-open={open || undefined}
        onClick={(event) => setOpen(!(event.target as Element).closest("a"))}
        onMouseLeave={() => setOpen(false)}
      >
        <FilmStrip items={onAbout ? aboutFrames : onWork && found.length > 0 ? found : homeFrames} activeHref={active} offset={offset} />
      </div>
      {/* Below the strip in the stacking order: the open strip covers it */}
      <div className={`max-nav:hidden ${strip ? "visible" : "invisible"}`}>
        <ReelHandle progress={progress} onOpen={() => setOpen(true)} />
      </div>
    </>
  );
}
