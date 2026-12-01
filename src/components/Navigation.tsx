"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FocusEvent } from "react";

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
  { label: "Now showing", href: "#now-showing" },
  { label: "Showtimes", href: "#showtimes" },
  { label: "Backstage", href: "#backstage" },
  { label: "Resume", href: "#resume" },
  { label: "Box office", href: "#box-office" },
];

const styles = {
  nav: "flex justify-end nav:justify-center",
  toggle:
    "rounded-control border border-accent p-3 text-accent transition-colors hover:bg-accent hover:text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent nav:hidden",
  toggleIcon: "size-6 fill-none stroke-current",
  list: "flex-col gap-3 max-nav:absolute max-nav:inset-x-0 max-nav:top-full max-nav:z-10 max-nav:mt-2 max-nav:border-b-4 max-nav:border-accent max-nav:bg-surface max-nav:p-4 nav:flex nav:flex-row nav:gap-6",
  listOpen: "flex",
  listClosed: "hidden",
  link: "group relative flex items-center justify-between gap-4 rounded-control border font-serif text-lead whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent max-nav:px-4 max-nav:py-3 nav:border-0 nav:py-2 nav:font-display nav:text-body nav:uppercase nav:tracking-label nav:after:absolute nav:after:inset-x-0 nav:after:bottom-0 nav:after:h-px nav:after:origin-left nav:after:bg-accent nav:after:transition-transform",
  linkIdle:
    "border-accent text-ink hover:bg-ink hover:text-canvas nav:after:scale-x-0 nav:hover:bg-transparent nav:hover:text-accent nav:hover:after:scale-x-100 nav:focus-visible:text-accent",
  linkActive:
    "border-accent bg-accent text-canvas nav:bg-transparent nav:text-accent nav:after:scale-x-100",
  scene:
    "border-l border-dashed border-current pl-4 font-mono text-caption uppercase tracking-label nav:hidden",
  sceneIdle: "text-accent group-hover:text-curtain",
};

function ToggleIcon({ open }: { open: boolean }) {
  return (
    <svg className={styles.toggleIcon} viewBox="0 0 24 24" strokeWidth="2" aria-hidden="true">
      <path d={open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"} strokeLinecap="round" />
    </svg>
  );
}

/** Меню сайту. На вузькому екрані згортається в кнопку й відкривається поверх сторінки. */
export function Navigation({ items = siteItems, activeHref }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }
    function onPointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    }
    // On a wide screen the button is hidden, so the "open" state is reset.
    function onResize() {
      if (toggleRef.current?.offsetParent === null) setOpen(false);
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Close the menu when keyboard focus moves on to the page behind it.
  function onBlur(event: FocusEvent) {
    if (event.relatedTarget && !navRef.current?.contains(event.relatedTarget)) setOpen(false);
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
        onClick={() => setOpen(!open)}
      >
        <ToggleIcon open={open} />
      </button>
      <ul className={`${styles.list} ${open ? styles.listOpen : styles.listClosed}`} id={listId}>
        {items.map((item, index) => {
          const active = item.href === activeHref;
          return (
            <li key={item.href}>
              <Link
                className={`${styles.link} ${active ? styles.linkActive : styles.linkIdle}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                <span>{item.label}</span>
                <span className={`${styles.scene} ${active ? "" : styles.sceneIdle}`} aria-hidden="true">
                  Scene {String(index + 1).padStart(2, "0")}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
