export type PhotoPlaceholderProps = {
  /** Підпис усередині рамки. */
  label?: string;
};

/** Місце під портрет, поки фото немає. */
export function PhotoPlaceholder({ label = "photo coming soon" }: PhotoPlaceholderProps) {
  return (
    <div className="flex aspect-portrait w-full max-w-photo shrink-0 items-center justify-center border border-dashed border-accent bg-board font-mono text-caption text-ink-muted">
      {label}
    </div>
  );
}
