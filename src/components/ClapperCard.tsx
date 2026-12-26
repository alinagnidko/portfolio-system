import Image, { type StaticImageData } from "next/image";

export type ClapperCardProps = {
  /** Мітка сцени зверху. */
  scene: string;
  /** Назва великими літерами. */
  title: string;
  /** Кругла картинка. Це прикраса: зміст передають назва й підпис. */
  image: StaticImageData;
  /** Рукописний підпис. */
  caption: string;
  /** Нахил картки. */
  tilt?: "left" | "right" | "steep" | "none";
  /** Кегль назви на широкому екрані. */
  size?: "sm" | "md" | "lg";
};

const titles = { sm: "wide:max-w-[12ch] wide:text-card-sm", md: "wide:text-card", lg: "wide:text-card-lg" };
const tilts = { left: "-rotate-2", right: "rotate-2", steep: "rotate-4", none: "" };

/** Картка у вигляді хлопавки: смугаста планка, назва, картинка й підпис. */
export function ClapperCard({ scene, title, image, caption, tilt = "none", size = "md" }: ClapperCardProps) {
  return (
    <article className={`mx-auto flex w-full max-w-card flex-col wide:max-w-clapper-card drop-shadow-card ${tilts[tilt]}`}>
      <div className="clapper-stripes-paper h-8 origin-bottom-left -rotate-3 rounded-control wide:h-11" aria-hidden="true" />
      <div className="mt-3 flex flex-1 flex-col items-center gap-3 rounded-sign border-2 border-accent bg-surface p-4 text-center short:gap-2 short:py-2 wide:mt-2 wide:min-h-85 wide:gap-0 wide:px-0 wide:pt-3.5 wide:pb-3">
        <p className="self-start font-mono text-caption tracking-label text-accent wide:px-5 wide:text-scene">{scene}</p>
        <div className="wide:flex wide:h-21 wide:items-center wide:justify-center">
          <h3 className={`text-balance font-display text-heading font-bold uppercase text-accent ${titles[size]}`}>{title}</h3>
        </div>
        <Image className="size-badge wide:size-scene-badge" src={image} alt="" />
        <p className={`text-balance font-hand text-heading font-bold text-ink short:text-lead ${size === "lg" ? "wide:mt-5 wide:text-hand-lg" : "wide:mt-1 wide:max-w-[17rem] wide:text-hand"}`}>{caption}</p>
      </div>
    </article>
  );
}
