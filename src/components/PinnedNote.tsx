export type PinnedNoteProps = {
  /** Перший рядок. */
  text: string;
  /** Другий рядок, червоним. */
  accent: string;
};

/** Маленька рукописна записка на скотчі. Де їй стояти, вирішує батьківський блок. */
export function PinnedNote({ text, accent }: PinnedNoteProps) {
  return (
    <p className="relative inline-block rotate-2 rounded-frame bg-paper-line px-3 py-2 text-center font-hand text-body leading-none whitespace-nowrap text-canvas drop-shadow-card nav:text-lead">
      <span className="absolute -top-2 left-1/3 h-3 w-1/3 bg-accent/75" aria-hidden="true" />
      <span className="block">{text}</span>
      <span className="block text-curtain">{accent}</span>
    </p>
  );
}
