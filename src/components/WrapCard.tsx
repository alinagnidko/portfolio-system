import { ClapperStick } from "./ClapperForm";

export type WrapCardProps = {
  /** Що сталося, звичайними словами. */
  message: string;
  /** Маленька мітка зверху дошки. */
  label?: string;
  /** Великий напис. */
  title?: string;
  /** Рукописний рядок під ним. */
  note?: string;
};

/** Хлопавка, що захлопується: кадр знято. Показується замість форми після надсилання. */
export function WrapCard({ message, label = "Scene 3 / 3 · Wrapped", title = "That’s a wrap!", note = "talk soon" }: WrapCardProps) {
  return (
    <div className="mx-auto w-full max-w-tagline text-center">
      {/* The sticks of the form, all lit and gold up to both edges; the upper one shuts once */}
      <div className="origin-bottom-left motion-safe:animate-clap" aria-hidden="true">
        <ClapperStick lit={11} flush />
      </div>
      <div className="mt-2" aria-hidden="true">
        <ClapperStick lit={11} flush />
      </div>
      <div className="mt-2 flex flex-col items-center gap-3 rounded-control border-2 border-accent bg-surface p-6">
        <p className="font-mono text-caption uppercase tracking-label text-ink-muted">{label}</p>
        <p className="font-display text-ticket font-bold uppercase text-balance text-accent">{title}</p>
        <p className="text-copy text-ink">{message}</p>
        <p className="-rotate-3 font-hand text-time font-bold text-ink">{note}</p>
      </div>
    </div>
  );
}
