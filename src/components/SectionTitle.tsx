export type SectionTitleProps = {
  /** Текст заголовка. Великими літерами його робить сам компонент. */
  children: string;
  /** Ідентифікатор для `aria-labelledby` блоку. */
  id?: string;
  /** Підзаголовок під заголовком. */
  subtitle?: string;
  /** Вигляд підзаголовка: `hand` (рукописний) або `serif`. */
  subtitleFont?: "hand" | "serif";
  /** `scene`: більші заголовок і підзаголовок на широкому екрані (блок «Off screen»). */
  size?: "default" | "scene";
};

const subtitles = { hand: "font-hand text-time font-bold", serif: "font-serif text-lead" };

/** Великий заголовок блоку сторінки. Рівень `h2`. */
export function SectionTitle({ children, id, subtitle, subtitleFont = "hand", size = "default" }: SectionTitleProps) {
  const title = (
    <h2 className={`font-display text-title font-bold uppercase text-ink ${size === "scene" ? "wide:text-scene-title" : ""}`} id={id}>
      {children}
    </h2>
  );
  if (!subtitle) return title;

  return (
    <div className="text-center">
      {title}
      <p className={`text-accent ${subtitles[subtitleFont]} ${size === "scene" ? "wide:-mt-4 wide:text-scene-subtitle" : ""}`}>{subtitle}</p>
    </div>
  );
}
