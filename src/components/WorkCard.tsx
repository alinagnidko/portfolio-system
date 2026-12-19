import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Назва роботи. */
  title: string;
  /** Короткий опис: тип продукту й що в ньому зроблено, одне-два речення. */
  description: string;
  /** Обкладинка: картинка, імпортована з теки `src/assets`, або адреса картинки з `public` (так її віддає CMS). Обрізається до пропорції `aspect-cover`. */
  cover: StaticImageData | string;
  /** Опис обкладинки для екранного читача. Порожній, якщо картинка лише прикраса. */
  coverAlt?: string;
  /** Адреса сторінки роботи. */
  href: string;
};

const styles = {
  card: "group flex w-full flex-col rounded-card border border-line bg-surface transition-colors hover:border-accent focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  frame: "relative aspect-cover w-full overflow-hidden rounded-card",
  image:
    "size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105",
  body: "flex flex-col gap-2 p-4",
  title:
    "font-serif text-heading text-ink transition-colors group-hover:text-accent group-focus-visible:text-accent",
  description: "font-sans text-body text-ink-muted",
};

/** Картка роботи: обкладинка, назва й короткий опис. Уся картка є посиланням. */
export function WorkCard({ title, description, cover, coverAlt = "", href }: WorkCardProps) {
  return (
    <Link className={styles.card} href={href}>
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
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </Link>
  );
}
