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
  // The button is a small clapperboard: the open stick claps shut on hover and focus.
  const action =
    "group mt-6 flex cursor-pointer flex-col gap-0.5 rounded-control transition duration-200 ease-out motion-safe:active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-curtain";
  const clapper = (
    <>
      <span
        className="clapper-stripes-flip block h-3 w-full origin-bottom-left -rotate-9 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:rotate-0 motion-safe:group-focus-visible:rotate-0"
        aria-hidden="true"
      />
      <span className="clapper-stripes block h-2 w-full" aria-hidden="true" />
      <span className="block rounded-b-control bg-canvas px-4 py-3 font-display text-body font-medium uppercase tracking-label whitespace-nowrap text-ink transition-colors duration-200 group-hover:text-accent group-focus-visible:text-accent">
        {actionLabel}
      </span>
    </>
  );

  return (
    // Two pieces of paper side by side, so that the stub can be torn off (data-torn).
    <div className="group/ticket mx-auto flex w-full max-w-box-office flex-col text-canvas max-nav:overflow-x-clip nav:flex-row">
      <div className="ticket-main flex min-w-0 flex-1 flex-col gap-3 rounded-t-ticket bg-ink p-6 phone:p-8 nav:rounded-tr-none nav:rounded-l-ticket">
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
      <div className="ticket-stub relative flex flex-col items-center justify-center gap-3 rounded-b-ticket border-t-2 border-dashed border-canvas bg-ink p-6 text-center group-data-torn/ticket:border-transparent nav:w-stub nav:shrink-0 nav:rounded-bl-none nav:rounded-r-ticket nav:border-t-0 nav:border-l-2">
        <p className="font-mono text-caption uppercase tracking-label text-paper-muted">{stubLabel}</p>
        <p className="font-display text-ticket font-bold">{stubTitle}</p>
        <p className="text-caption text-paper-muted">{stubText}</p>
        {actionHref ? (
          <a className={action} href={actionHref}>
            {clapper}
          </a>
        ) : (
          <button className={action} type="button" onClick={onAction}>
            {clapper}
          </button>
        )}
      </div>
    </div>
  );
}
