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
  tilt?: "left" | "right" | "none";
};

const tilts = { left: "-rotate-2", right: "rotate-2", none: "" };

/** Картка у вигляді хлопавки: смугаста планка, назва, картинка й підпис. */
export function ClapperCard({ scene, title, image, caption, tilt = "none" }: ClapperCardProps) {
  return (
    <article className={`mx-auto flex w-full max-w-card flex-col drop-shadow-card ${tilts[tilt]}`}>
      <div className="clapper-stripes-paper h-8 origin-bottom-left -rotate-3 rounded-control" aria-hidden="true" />
      <div className="mt-3 flex flex-1 flex-col items-center gap-3 rounded-sign border-2 border-accent bg-surface p-4 text-center short:gap-2 short:py-2">
        <p className="self-start font-mono text-caption tracking-label text-accent">{scene}</p>
        <h3 className="font-display text-heading font-bold uppercase text-accent">{title}</h3>
        <Image className="size-badge" src={image} alt="" />
        <p className="text-balance font-hand text-heading font-bold text-ink short:text-lead">{caption}</p>
      </div>
    </article>
  );
}
