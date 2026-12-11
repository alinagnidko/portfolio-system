export type ContactListProps = {
  /** Канали зв'язку: назва, видима адреса й посилання. */
  items: { label: string; text: string; href: string }[];
};

/** Список каналів зв'язку: назва, адреса й стрілка. Увесь рядок є посиланням. */
export function ContactList({ items }: ContactListProps) {
  return (
    <ul className="w-full border-t border-divider">
      {items.map((item) => (
        <li className="border-b border-divider" key={item.label}>
          <a
            className="group flex items-center justify-between gap-4 rounded-control py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent short:py-2"
            href={item.href}
          >
            <span className="flex min-w-0 flex-col">
              <span className="font-mono text-caption uppercase tracking-label text-accent">{item.label}</span>
              <span className="text-copy break-all text-ink transition-colors group-hover:text-accent">{item.text}</span>
            </span>
            <span className="text-accent motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
