import Link from "next/link";
import "./stubs.css";

export type Show = { slug: string; title: string; color?: string };

export function ShowStubs({ shows }: { shows: Show[] }) {
  return (
    <ul className="stubs">
      {shows.map((show) => (
        <li key={show.slug}>
          {/* The color comes from the other case, so it cannot be a token of the site. */}
          <Link href={`/work/${show.slug}`} style={{ backgroundColor: show.color ?? "var(--color-curtain)" }}>
            <strong>{show.title}</strong>
            <span>Next show</span>
            <b aria-hidden="true">→</b>
          </Link>
        </li>
      ))}
    </ul>
  );
}
