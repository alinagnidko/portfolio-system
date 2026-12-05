export type MarqueeProps = {
  /** Рядки фрази на вивісці, по порядку. */
  lines: string[];
  /** Виділяти останній рядок червоним. */
  highlightLast?: boolean;
};

/** Вивіска з лампочками: одна коротка фраза великими літерами. */
export function Marquee({ lines, highlightLast = true }: MarqueeProps) {
  return (
    <div className="mx-auto flex w-full max-w-sign flex-col gap-4 rounded-sign bg-board p-4 phone:p-6">
      <div className="marquee-bulbs" aria-hidden="true" />
      <p className="flex flex-col items-center bg-paper px-4 py-8 text-center font-display text-quote font-bold uppercase text-canvas">
        {lines.map((line, index) => (
          <span
            className={highlightLast && index === lines.length - 1 ? "text-curtain" : undefined}
            key={`${index}-${line}`}
          >
            {line}{" "}
          </span>
        ))}
      </p>
      <div className="marquee-bulbs" aria-hidden="true" />
    </div>
  );
}
