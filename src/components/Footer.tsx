"use client";

import type { MouseEvent } from "react";
import { Button } from "./Button";
import { TextLink } from "./TextLink";

export type FooterProps = {
  /** Великий напис. */
  title?: string;
  /** Рядок про авторство. */
  credit: string;
  /** Посилання в один ряд. */
  links: { text: string; href: string }[];
  /** Вмикає кнопку «Back to top»: вона прокручує поточну сторінку нагору. Адреса потрібна лише без скриптів. */
  topHref?: string;
  /** Рік. */
  year: number;
};

/**
 * Scrolls the current page up. A link alone does nothing on a second click, when the address
 * already ends with its anchor.
 */
function toTop(event: MouseEvent) {
  event.preventDefault();
  window.scrollTo({ top: 0 });
}

/** Футер сторінки, оформлений як фінальні титри. */
export function Footer({ title = "The end", credit, links, topHref, year }: FooterProps) {
  return (
    <footer className="flex flex-col items-center gap-3 bg-surface px-4 py-8 text-center font-mono text-caption text-ink-muted">
      <p className="font-display text-ticket font-bold uppercase tracking-label text-accent">{title}</p>
      <p>{credit}</p>
      <ul className="flex flex-wrap justify-center gap-6">
        {links.map((link) => (
          <li key={link.href}>
            <TextLink href={link.href}>{link.text}</TextLink>
          </li>
        ))}
      </ul>
      {topHref && (
        <Button href={topHref} variant="secondary" icon={false} onClick={toTop}>
          Back to top ↑
        </Button>
      )}
      <p>© {year}</p>
    </footer>
  );
}
