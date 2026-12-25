import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import notch from "@/assets/projects/notch.svg";
import tearLine from "@/assets/projects/tear-line.svg";

export type LineupCardProps = {
  /** Номер фільму в афіші, починаючи з 1. */
  number: number;
  /** Назва роботи. */
  title: string;
  /** Слоган кейсу під назвою. */
  tagline?: string;
  /** Що саме зроблено в проєкті. */
  role: string;
  /** Для яких екранів, наприклад «Desktop · Mobile». */
  screens?: string;
  /** Тип проєкту, наприклад «Rental platform». */
  format?: string;
  /** Широка обкладинка: імпорт з `src/assets` або адреса з `public`. */
  cover: StaticImageData | string;
  /** Опис обкладинки для екранного читача. */
  coverAlt?: string;
  /** Адреса сторінки кейсу. */
  href: string;
};

const styles = {
  card: "group relative flex w-full flex-col overflow-hidden rounded-stub border border-accent/30 bg-seat transition duration-200 ease-out hover:border-accent motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1 active:border-accent motion-safe:active:translate-y-0 motion-safe:active:scale-98 focus-visible:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  cover: "relative aspect-banner w-full overflow-hidden",
  body: "flex flex-1 flex-col gap-3 px-6 pt-6 pb-6 nav:gap-2 nav:pt-4 nav:pb-4",
  number: "font-mono text-body uppercase tracking-label text-accent",
  admit: "font-mono text-caption uppercase tracking-label text-ink-muted",
  title: "min-h-20 font-display text-ticket leading-10 font-semibold uppercase text-ink nav:min-h-8 nav:text-heading nav:leading-8",
  tagline: "min-h-14 font-serif text-lead leading-7 text-accent nav:min-h-7",
  term: "w-20 shrink-0 font-mono text-caption uppercase tracking-label text-ink-muted",
  value: "font-sans text-copy font-medium text-ink",
  action: "mt-auto block rounded-control bg-accent px-6 py-3 text-center font-sans text-body font-bold uppercase tracking-brand text-canvas transition-colors duration-200 group-hover:bg-accent-hover group-focus-visible:bg-accent-hover group-active:bg-accent",
};

/** Картка кейсу у вигляді квитка на сторінці проєктів. Уся картка є посиланням. */
export function LineupCard({ number, title, tagline, role, screens, format, cover, coverAlt = "", href }: LineupCardProps) {
  const details = [
    { term: "Role", value: role },
    { term: "Screens", value: screens },
    { term: "Format", value: format },
  ].filter((detail) => detail.value);

  return (
    <Link className={styles.card} href={href}>
      <div className={styles.cover}>
        <Image className="object-cover" src={cover} alt={coverAlt} fill sizes="(min-width: 1024px) 33vw, (min-width: 480px) 50vw, 100vw" />
      </div>
      <div className={styles.body}>
        <p className="flex items-center justify-between" aria-hidden="true">
          <span className={styles.number}>№ {String(number).padStart(2, "0")}</span>
          <span className={styles.admit}>Admit one</span>
        </p>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.tagline}>{tagline}</p>
        {/* The tear line of the ticket, with a bite at each edge of the card */}
        <div className="relative" aria-hidden="true">
          <Image className="h-px w-full" src={tearLine} alt="" />
          <Image className="absolute -top-3 -left-10 max-w-none" src={notch} alt="" />
          <Image className="absolute -top-3 -right-10 max-w-none" src={notch} alt="" />
        </div>
        <dl className="mb-1 flex flex-col gap-2">
          {details.map((detail) => (
            <div className="flex items-baseline gap-3" key={detail.term}>
              <dt className={styles.term}>{detail.term}</dt>
              <dd className={styles.value}>{detail.value}</dd>
            </div>
          ))}
        </dl>
        <span className={styles.action} aria-hidden="true">Open case →</span>
      </div>
    </Link>
  );
}
