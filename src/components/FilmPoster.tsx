import Image, { type StaticImageData } from "next/image";

export type FilmPosterProps = {
  /** Тип проєкту над обкладинкою. */
  kind: string;
  /** Назва на обкладинці. */
  title: string;
  /** Короткий опис під обкладинкою. */
  text: string;
  /** Рядок про авторство. */
  credit: string;
  /** Дрібна примітка під рядком. */
  note: string;
  /** Портрет героя на обкладинці, імпорт з `src/assets`. Без нього — колір з променем прожектора. */
  photo?: StaticImageData;
  /** Колір обкладинки без портрета. */
  tone?: "curtain" | "gold" | "indigo";
};

const tones = { curtain: "from-curtain-shade", gold: "from-poster-gold", indigo: "from-poster-indigo" };

/** Постер проєкту з променем прожектора. Це елемент списку: ставте його всередину `ul`. */
export function FilmPoster({ kind, title, text, credit, note, photo, tone = "curtain" }: FilmPosterProps) {
  return (
    <li className="mx-auto flex w-full max-w-poster-card flex-col items-center gap-3 border-2 border-accent bg-surface p-4 text-center">
      <p className="font-mono text-caption tracking-label text-accent">{kind}</p>
      <div className={`relative flex aspect-poster w-full items-end justify-center overflow-hidden bg-linear-to-b to-surface p-4 ${tones[tone]}`}>
        {photo ? (
          <>
            {/* The name under the poster says who the film is about, so the portrait is decoration */}
            <Image className="object-cover object-top" src={photo} alt="" fill sizes="(min-width: 64rem) 23rem, 90vw" />
            {/* Darkness under the title, so that it can be read on any photo */}
            <div className="absolute inset-0 bg-linear-to-t from-surface from-15% via-surface/80 via-35% to-transparent to-65%" aria-hidden="true" />
          </>
        ) : (
          <div className="spotlight absolute inset-0" aria-hidden="true" />
        )}
        <h3 className="relative text-balance font-serif text-heading font-semibold text-ink">{title}</h3>
      </div>
      <p className="text-copy text-ink">{text}</p>
      <p className="w-full border-t border-divider pt-3 font-display text-caption font-semibold uppercase tracking-brand text-ink">
        {credit}
      </p>
      <p className="font-mono text-body text-ink-muted">{note}</p>
    </li>
  );
}
