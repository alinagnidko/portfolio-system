import { TextLink } from "./TextLink";

export type FooterProps = {
  /** Великий напис. */
  title?: string;
  /** Рядок про авторство. */
  credit: string;
  /** Посилання в один ряд. */
  links: { text: string; href: string }[];
  /** Рік. */
  year: number;
};

/** Футер сторінки, оформлений як фінальні титри. */
export function Footer({ title = "The end", credit, links, year }: FooterProps) {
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
      <p>© {year}</p>
    </footer>
  );
}
