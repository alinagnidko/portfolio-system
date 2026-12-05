export type SectionTitleProps = {
  /** Текст заголовка. Великими літерами його робить сам компонент. */
  children: string;
  /** Ідентифікатор для `aria-labelledby` блоку. */
  id?: string;
};

/** Великий заголовок блоку сторінки. Рівень `h2`. */
export function SectionTitle({ children, id }: SectionTitleProps) {
  return (
    <h2 className="font-display text-title font-bold uppercase text-ink" id={id}>
      {children}
    </h2>
  );
}
