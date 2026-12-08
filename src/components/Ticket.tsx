import { TextLink } from "./TextLink";

export type TicketRow = {
  /** Назва каналу. */
  label: string;
  /** Видима адреса. */
  text: string;
  /** Куди веде посилання. */
  href: string;
};

export type TicketProps = {
  /** Маленький червоний напис угорі. */
  eyebrow: string;
  /** Ім'я на квитку. */
  name: string;
  /** Рядки контактів. */
  rows: TicketRow[];
  /** Напис над великим словом на корінці. */
  stubLabel: string;
  /** Велике слово на корінці. */
  stubTitle: string;
  /** Пояснення під великим словом. */
  stubText: string;
  /** Текст кнопки на корінці. */
  actionLabel: string;
  /** Адреса кнопки на корінці. */
  actionHref?: string;
  /** Дія кнопки на корінці, якщо адреси немає. Лише з клієнтського компонента. */
  onAction?: () => void;
};

const bite = "absolute right-stub size-8 translate-x-1/2 rounded-full bg-canvas max-nav:hidden";

/** Квиток з відривним корешком. На вузькому екрані корінець переходить униз. */
export function Ticket({
  eyebrow,
  name,
  rows,
  stubLabel,
  stubTitle,
  stubText,
  actionLabel,
  actionHref,
  onAction,
}: TicketProps) {
  const action =
    "cursor-pointer rounded-control bg-canvas px-4 py-3 text-body font-semibold text-ink transition-colors hover:bg-curtain focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-curtain";

  return (
    <div className="relative mx-auto flex w-full max-w-box-office flex-col overflow-hidden rounded-ticket bg-ink text-canvas nav:flex-row">
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-6 phone:p-8">
        <p className="font-mono text-caption uppercase tracking-label text-curtain">{eyebrow}</p>
        <p className="font-serif text-ticket">{name}</p>
        <ul>
          {rows.map((row, index) => (
            <li
              className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-paper-line py-3 text-copy"
              key={row.label}
            >
              <span className="w-show-time font-mono text-caption text-paper-muted max-phone:hidden">
                ROW {index + 1}
              </span>
              <span className="w-show-time font-semibold">{row.label}</span>
              <TextLink href={row.href} surface="paper">
                {row.text}
              </TextLink>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 border-t-2 border-dashed border-canvas p-6 text-center nav:w-stub nav:shrink-0 nav:border-t-0 nav:border-l-2">
        <p className="font-mono text-caption uppercase tracking-label text-paper-muted">{stubLabel}</p>
        <p className="font-display text-ticket font-bold">{stubTitle}</p>
        <p className="text-caption text-paper-muted">{stubText}</p>
        {actionHref ? (
          <a className={action} href={actionHref}>
            {actionLabel}
          </a>
        ) : (
          <button className={action} type="button" onClick={onAction}>
            {actionLabel}
          </button>
        )}
      </div>
      {/* Round bites at both ends of the tear line */}
      <span className={`-top-4 ${bite}`} aria-hidden="true" />
      <span className={`-bottom-4 ${bite}`} aria-hidden="true" />
    </div>
  );
}
