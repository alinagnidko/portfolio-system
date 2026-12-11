import Image, { type StaticImageData } from "next/image";

export type PunchlineProps = {
  /** Слово перед закресленим. */
  before: string;
  /** Закреслене слово. */
  struck: string;
  /** Рукописне слово замість закресленого. */
  replacement: string;
  /** Кінець фрази, з нового рядка. */
  after: string;
  /** Картинка праворуч. Це прикраса. */
  image?: StaticImageData;
};

/** Фраза з виправленням від руки: одне слово закреслене, над ним нове. */
export function Punchline({ before, struck, replacement, after, image }: PunchlineProps) {
  return (
    <div className="relative w-full">
      {/* Read aloud as one corrected sentence */}
      <p className="sr-only">
        {before} {replacement} {after}
      </p>
      <div aria-hidden="true">
        <p className="-rotate-3 pl-8 font-hand text-ticket font-bold text-ink">{replacement}</p>
        <p className="font-serif text-time text-accent">
          {before} <s className="text-ink-muted">{struck}</s>
          <br />
          {after}
        </p>
        {image && <Image className="absolute -top-4 right-0 h-auto w-1/3 max-w-badge" src={image} alt="" />}
      </div>
    </div>
  );
}
