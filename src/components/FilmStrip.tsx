import Link from "next/link";
import type { CSSProperties } from "react";

export type FilmStripItem = {
  /** Підпис у кадрі. */
  label: string;
  /** Адреса розділу. Без неї кадр неактивний і позначений «soon». */
  href?: string;
};

export type FilmStripProps = {
  /** Кадри згори вниз. */
  items: FilmStripItem[];
  /** Адреса розділу, де зараз перебуває відвідувач. */
  activeHref?: string;
  /** Зсув перфорації в пікселях: так плівка «рухається» під час прокрутки. */
  offset?: number;
};

const frame =
  "flex flex-1 flex-col items-center justify-center gap-2 rounded-sign text-center font-display text-caption uppercase tracking-brand transition-colors";

/** Вертикальна кіноплівка: меню, у якому кожен кадр веде до розділу. Займає всю висоту батька. */
export function FilmStrip({ items, activeHref, offset = 0 }: FilmStripProps) {
  const style = { "--film-offset": `${offset}px` } as CSSProperties;

  return (
    <nav className="flex h-full w-film gap-2 bg-surface px-2" style={style} aria-label="Sections">
      <span className="film-holes" aria-hidden="true" />
      <ul className="flex min-w-0 flex-1 flex-col gap-2 py-2">
        {items.map((item) => {
          const active = item.href !== undefined && item.href === activeHref;
          return (
            <li className="flex flex-1" key={item.label}>
              {item.href ? (
                <Link
                  className={`${frame} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${active ? "bg-accent text-canvas" : "bg-board text-ink hover:bg-line"}`}
                  href={item.href}
                  aria-current={active ? "location" : undefined}
                >
                  {item.label}
                </Link>
              ) : (
                <span className={`${frame} border border-dashed border-line text-ink-muted`}>
                  {item.label}
                  <span className="font-mono text-caption">soon</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <span className="film-holes" aria-hidden="true" />
    </nav>
  );
}
