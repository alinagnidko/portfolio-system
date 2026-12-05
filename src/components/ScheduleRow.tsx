export type ScheduleRowProps = {
  /** Час «сеансу». */
  time: string;
  /** Назва етапу. */
  title: string;
  /** Короткий опис, одне речення. */
  text: string;
};

/** Рядок розкладу. Це елемент списку: ставте його всередину `ol` або `ul`. */
export function ScheduleRow({ time, title, text }: ScheduleRowProps) {
  return (
    <li className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-divider py-4 nav:flex-nowrap short:py-2">
      <p className="w-show-time font-display text-time font-medium text-accent">{time}</p>
      <h3 className="order-1 w-full font-sans text-heading font-semibold text-ink nav:order-none nav:w-show-title">
        {title}
      </h3>
      <p className="order-2 w-full text-copy text-ink-muted nav:order-none nav:flex-1">{text}</p>
    </li>
  );
}
