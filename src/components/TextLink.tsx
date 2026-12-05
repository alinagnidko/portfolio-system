export type TextLinkProps = {
  /** Видимий текст посилання. */
  children: string;
  /** Адреса: сторінка або `mailto:`. */
  href: string;
  /** Фон, на якому стоїть посилання: `dark` (темний фон сайту) або `paper` (світлий квиток). */
  surface?: "dark" | "paper";
};

const surfaces = {
  dark: "hover:text-accent focus-visible:outline-accent",
  paper: "hover:text-curtain focus-visible:outline-curtain",
};

/** Текстове посилання. Колір тексту й розмір бере від батьківського елемента. */
export function TextLink({ children, href, surface = "dark" }: TextLinkProps) {
  return (
    <a
      className={`min-w-0 rounded-control break-all transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${surfaces[surface]}`}
      href={href}
    >
      {children}
    </a>
  );
}
