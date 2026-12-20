import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Назва роботи. */
  title: string;
  /** Дрібний рядок над назвою: платформа й галузь. */
  label?: string;
  /** Короткий опис: тип продукту й що в ньому зроблено, одне-два речення. */
  description: string;
  /** Обкладинка: картинка, імпортована з теки `src/assets`, або адреса картинки з `public` (так її віддає CMS). Обрізається до пропорції `aspect-still`. */
  cover: StaticImageData | string;
  /** Опис обкладинки для екранного читача. Порожній, якщо картинка лише прикраса. */
  coverAlt?: string;
  /** Адреса сторінки роботи. */
  href: string;
};

const styles = {
  card: "group flex w-full flex-col rounded-card border border-line bg-surface p-2 transition hover:border-accent motion-safe:hover:-translate-y-1 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  frame: "relative aspect-still w-full overflow-hidden rounded-card",
  image:
    "size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105",
  body: "flex flex-1 flex-col gap-2 px-2 pt-4 pb-2",
  label: "font-mono text-caption uppercase tracking-label text-accent",
  action: "mt-auto border-t border-divider pt-3 font-display text-body font-bold uppercase tracking-brand text-ink-muted transition-colors group-hover:text-accent",
  title:
    "font-serif text-heading text-ink transition-colors group-hover:text-accent group-focus-visible:text-accent",
  description: "font-sans text-body text-ink-muted",
};

/** Картка роботи: обкладинка, назва й короткий опис. Уся картка є посиланням. */
export function WorkCard({ title, label, description, cover, coverAlt = "", href }: WorkCardProps) {
  return (
    <Link className={styles.card} href={href}>
      <div className="film-sprockets mb-2 text-line" aria-hidden="true" />
      <div className={styles.frame}>
        <Image
          className={styles.image}
          src={cover}
          alt={coverAlt}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          // A picture given by its address has no known size, so it fills the frame.
          fill={typeof cover === "string"}
        />
      </div>
      <div className={styles.body}>
        {label && <p className={styles.label}>{label}</p>}
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <p className={styles.action} aria-hidden="true">View case →</p>
      </div>
    </Link>
  );
}
