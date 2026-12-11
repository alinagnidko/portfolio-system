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
  /** Колір обкладинки. */
  tone?: "curtain" | "gold" | "indigo";
};

const tones = { curtain: "from-curtain-shade", gold: "from-poster-gold", indigo: "from-poster-indigo" };

/** Постер проєкту з променем прожектора. Це елемент списку: ставте його всередину `ul`. */
export function FilmPoster({ kind, title, text, credit, note, tone = "curtain" }: FilmPosterProps) {
  return (
    <li className="mx-auto flex w-full max-w-card flex-col items-center gap-3 border-2 border-accent bg-surface p-4 text-center">
      <p className="font-mono text-caption tracking-label text-accent">{kind}</p>
      <div className={`relative flex aspect-poster w-full items-end justify-center bg-linear-to-b to-surface p-6 ${tones[tone]}`}>
        <div className="spotlight absolute inset-0" aria-hidden="true" />
        <h3 className="relative text-balance font-serif text-ticket text-ink">{title}</h3>
      </div>
      <p className="text-copy text-ink">{text}</p>
      <p className="w-full border-t border-divider pt-3 font-display text-body font-bold uppercase tracking-brand text-ink-muted">
        {credit}
      </p>
      <p className="font-mono text-caption text-ink-muted">{note}</p>
    </li>
  );
}
