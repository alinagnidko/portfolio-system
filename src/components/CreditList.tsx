export type CreditListProps = {
  /** Рядки титрів: роль і один чи кілька рядків тексту. */
  items: { role: string; lines: string[] }[];
};

/** Список у вигляді фінальних титрів: роль ліворуч, текст праворуч; на вузькому екрані один під одним. */
export function CreditList({ items }: CreditListProps) {
  return (
    <dl className="flex w-full max-w-credits flex-col gap-8">
      {items.map((item) => (
        <div className="grid gap-x-8 gap-y-2 text-center nav:grid-cols-2 nav:text-left" key={item.role}>
          <dt className="font-mono text-body uppercase tracking-label text-accent nav:text-right">{item.role}</dt>
          <dd className="text-lead text-ink">
            {item.lines.map((line) => (
              <span className="block" key={line}>
                {line}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
