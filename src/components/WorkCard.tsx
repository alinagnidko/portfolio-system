import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

export type WorkCardProps = {
  /** Назва роботи. */
  title: string;
  /** Тип проєкту в рядку над обкладинкою, після слова «Feature», наприклад «Rental platform». */
  label?: string;
  /** Рядок «Genre»: коротко, що це за продукт. */
  genre: string;
  /** Рядок «Role»: що саме зроблено, наприклад «UX/UI». */
  role?: string;
  /** Рядок «Credits»: хто робив, наприклад «Designed solo». */
  credits?: string;
  /** Обкладинка: картинка, імпортована з теки `src/assets`, або адреса картинки з `public` (так її віддає CMS). Обрізається до пропорції `aspect-still`. */
  cover: StaticImageData | string;
  /** Опис обкладинки для екранного читача. Порожній, якщо картинка лише прикраса. */
  coverAlt?: string;
  /** Адреса сторінки роботи. */
  href: string;
};

const styles = {
  card: "group flex w-full flex-col gap-4 border border-divider bg-surface p-4 transition duration-200 ease-out hover:border-accent motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 active:border-accent motion-safe:active:translate-y-0 motion-safe:active:scale-98 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  label: "font-mono text-caption uppercase tracking-label text-accent xl:min-h-[2lh]",
  frame: "relative aspect-still w-full overflow-hidden",
  image:
    "size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105",
  title: "font-sans text-lead font-semibold text-ink transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent",
  row: "flex items-baseline justify-between gap-3 border-b border-divider py-2",
  term: "font-mono text-caption uppercase text-ink-muted",
  value: "text-right font-sans text-body text-ink",
  action: "mt-auto border border-accent py-3 text-center font-sans text-body font-semibold text-accent transition-colors duration-200 group-hover:bg-accent group-hover:text-canvas group-focus-visible:bg-accent group-focus-visible:text-canvas group-active:bg-accent-hover",
};

/** Картка роботи: тип проєкту, обкладинка, назва й три рядки про проєкт. Уся картка є посиланням. */
export function WorkCard({ title, label, genre, role, credits, cover, coverAlt = "", href }: WorkCardProps) {
  const details = [
    { term: "Genre", value: genre },
    { term: "Role", value: role },
    { term: "Credits", value: credits },
  ].filter((detail) => detail.value);

  return (
    <Link className={styles.card} href={href}>
      {label && <p className={styles.label}>Feature · {label}</p>}
      <div className={styles.frame}>
        <Image
          className={styles.image}
          src={cover}
          alt={coverAlt}
          sizes="(min-width: 1280px) 25vw, (min-width: 480px) 50vw, 100vw"
          // A picture given by its address has no known size, so it fills the frame.
          fill={typeof cover === "string"}
        />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <dl>
        {details.map((detail) => (
          <div className={styles.row} key={detail.term}>
            <dt className={styles.term}>{detail.term}</dt>
            <dd className={styles.value}>{detail.value}</dd>
          </div>
        ))}
      </dl>
      <span className={styles.action} aria-hidden="true">View case</span>
    </Link>
  );
}
