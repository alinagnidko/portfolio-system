import Link from "next/link";
import { useId } from "react";

export type TicketButtonProps = {
  /** Текст кнопки. */
  children: string;
  /** Напис на корінці, наприклад формат файлу. */
  tag: string;
  /** Адреса. Без неї кнопка вимкнена. */
  href?: string;
  /** `href` веде на файл, який треба завантажити. */
  download?: boolean;
  /** Пояснення під вимкненою кнопкою. */
  disabledReason?: string;
};

const shape =
  "relative inline-flex items-center gap-3 rounded-sign bg-accent px-6 py-3 font-sans text-copy font-bold whitespace-nowrap text-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
// Hover, keyboard focus and press of a ticket that leads somewhere
const live =
  "transition duration-200 ease-out hover:bg-accent-hover focus-visible:bg-accent-hover motion-safe:active:scale-95";
const bite = "absolute top-1/2 size-4 -translate-y-1/2 rounded-full bg-surface";

/** Кнопка у вигляді квитка з корінцем. Ставте на фон `surface`: вирізи мають його колір. */
export function TicketButton({ children, tag, href, download = false, disabledReason = "This action is not available yet." }: TicketButtonProps) {
  const reasonId = useId();
  const content = (
    <>
      <span className={`-left-2 ${bite}`} aria-hidden="true" />
      <span>{children}</span>
      <span className="border-l border-dashed border-canvas pl-3 font-mono text-caption">{tag}</span>
      <span className={`-right-2 ${bite}`} aria-hidden="true" />
    </>
  );

  return (
    <span className="inline-flex flex-col items-start gap-2">
      {href && download ? (
        <a className={`${shape} ${live}`} href={href} download>
          {content}
        </a>
      ) : href ? (
        <Link className={`${shape} ${live}`} href={href}>
          {content}
        </Link>
      ) : (
        <button className={`${shape} cursor-not-allowed opacity-60`} type="button" aria-disabled="true" aria-describedby={reasonId}>
          {content}
        </button>
      )}
      {!href && (
        <span id={reasonId} className="font-sans text-caption text-ink-muted">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
