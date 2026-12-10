"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type FocusEvent } from "react";

export type NavigationItem = {
  label: string;
  href: string;
};

export type NavigationProps = {
  /** Пункти меню: підпис і адреса. */
  items?: NavigationItem[];
  /** Адреса активного пункту: розділу, де зараз перебуває відвідувач. */
  activeHref?: string;
};

const siteItems: NavigationItem[] = [
  { label: "Now showing", href: "/#now-showing" },
  { label: "Showtimes", href: "/#showtimes" },
  { label: "Backstage", href: "/#backstage" },
  { label: "Resume", href: "/#resume" },
  { label: "Box office", href: "/#box-office" },
];

/** How long a chosen ticket stays highlighted before the menu closes, in milliseconds. */
const CLOSE_DELAY = 120;

const styles = {
  nav: "flex justify-end nav:justify-center",
  toggle:
    "group relative h-burger w-burger-width shrink-0 rounded-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent phone:h-burger-tall nav:hidden",
  toggleTicket:
    "absolute inset-0 rounded-control border border-accent ticket-notches ticket-notches-small transition-colors group-hover:bg-accent/10",
  toggleLine:
    "absolute inset-0 m-auto h-0.5 w-burger-line rounded-frame bg-accent transition-all duration-300 ease-out motion-reduce:transition-none",
  list: "flex flex-col gap-3 max-nav:absolute max-nav:inset-x-0 max-nav:top-full max-nav:z-10 max-nav:border-t max-nav:border-b-4 max-nav:border-t-accent/35 max-nav:border-b-accent max-nav:bg-surface max-nav:px-6 max-nav:pt-4 max-nav:pb-6 max-nav:shadow-menu max-nav:transition-all max-nav:duration-300 max-nav:ease-out motion-reduce:transition-none nav:flex-row nav:gap-6",
  listOpen: "max-nav:visible max-nav:translate-y-0 max-nav:opacity-100",
  listClosed: "max-nav:invisible max-nav:-translate-y-3 max-nav:opacity-0",
  itemOpen: "max-nav:ticket-delay motion-safe:max-nav:animate-ticket",
  link: "group relative block rounded-control whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent nav:py-2 nav:font-display nav:text-body nav:uppercase nav:tracking-label nav:transition-colors nav:after:absolute nav:after:inset-x-0 nav:after:bottom-0 nav:after:h-px nav:after:origin-left nav:after:bg-accent nav:after:transition-transform",
  linkIdle:
    "nav:text-ink nav:hover:text-accent nav:hover:after:scale-x-100 nav:focus-visible:text-accent nav:after:scale-x-0",
  linkActive: "nav:text-accent nav:after:scale-x-100",
  ticket:
    "flex items-center justify-between gap-4 max-nav:relative max-nav:h-ticket max-nav:rounded-control max-nav:border max-nav:border-accent max-nav:pr-4 max-nav:pl-6 max-nav:ticket-notches max-nav:transition-all",
  ticketIdle:
    "max-nav:text-ink max-nav:group-hover:bg-ink max-nav:group-hover:text-canvas max-nav:group-focus-visible:bg-ink max-nav:group-focus-visible:text-canvas max-nav:group-active:bg-ink max-nav:group-active:text-canvas motion-safe:max-nav:group-hover:-translate-y-0.5",
  ticketActive: "max-nav:bg-accent max-nav:text-canvas",
  ticketPicked: "max-nav:bg-ink max-nav:text-canvas motion-safe:max-nav:-translate-y-0.5",
  title: "max-nav:font-serif max-nav:text-lead max-nav:font-medium",
  scene:
    "flex h-ticket-stub items-center border-l-2 border-dashed pl-6 font-mono text-caption uppercase tracking-label transition-colors nav:hidden",
  sceneIdle:
    "border-accent/55 text-accent group-hover:border-ink-muted group-hover:text-curtain group-focus-visible:border-ink-muted group-focus-visible:text-curtain",
  sceneActive: "border-canvas/55",
  scenePicked: "border-ink-muted text-curtain",
};

/** Three lines that turn into a cross. */
function ToggleIcon({ open }: { open: boolean }) {
  return (
    <>
      <span className={`${styles.toggleLine} ${open ? "rotate-45" : "-translate-y-burger-gap"}`} />
      <span className={`${styles.toggleLine} ${open ? "opacity-0" : "opacity-100"}`} />
      <span className={`${styles.toggleLine} ${open ? "-rotate-45" : "translate-y-burger-gap"}`} />
    </>
  );
}

/** Меню сайту. На вузькому екрані згортається в кнопку й відкривається поверх сторінки. */
export function Navigation({ items = siteItems, activeHref }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [picked, setPicked] = useState<string>();
  const closeTimer = useRef<number>(undefined);

  const close = useCallback(() => {
    window.clearTimeout(closeTimer.current);
    setPicked(undefined);
    setOpen(false);
  }, []);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // The chosen ticket stays highlighted for a moment, so a tap is clearly seen.
  function pick(href: string) {
    if (!open) return;
    window.clearTimeout(closeTimer.current);
    setPicked(href);
    closeTimer.current = window.setTimeout(close, CLOSE_DELAY);
  }

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      toggleRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) close();
    }
    // On a wide screen the button is hidden, so the "open" state is reset.
    function onResize() {
      if (toggleRef.current?.offsetParent === null) close();
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  // Close the menu when keyboard focus moves on to the page behind it.
  function onBlur(event: FocusEvent) {
    if (event.relatedTarget && !navRef.current?.contains(event.relatedTarget)) close();
  }

  return (
    <nav className={styles.nav} aria-label="Main" ref={navRef} onBlur={onBlur}>
      <button
        className={styles.toggle}
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? close() : setOpen(true))}
      >
        <span className={styles.toggleTicket} aria-hidden="true" />
        <span aria-hidden="true">
          <ToggleIcon open={open} />
        </span>
      </button>
      <ul className={`${styles.list} ${open ? styles.listOpen : styles.listClosed}`} id={listId}>
        {items.map((item, index) => {
          const active = item.href === activeHref;
          const chosen = item.href === picked;
          const ticketState = chosen ? "ticketPicked" : active ? "ticketActive" : "ticketIdle";
          const sceneState = chosen ? "scenePicked" : active ? "sceneActive" : "sceneIdle";
          return (
            <li
              className={open ? styles.itemOpen : undefined}
              key={item.href}
              style={{ "--order": index } as CSSProperties}
            >
              <Link
                className={`${styles.link} ${active ? styles.linkActive : styles.linkIdle}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => pick(item.href)}
              >
                {/* On narrow screens this inner block is drawn as a cinema ticket. */}
                <span className={`${styles.ticket} ${styles[ticketState]}`}>
                  <span className={styles.title}>{item.label}</span>
                  <span
                    className={`${styles.scene} ${styles[sceneState]}`}
                    aria-hidden="true"
                  >
                    Scene {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
