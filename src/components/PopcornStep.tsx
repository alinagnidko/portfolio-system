import Image, { type StaticImageData } from "next/image";

export type PopcornStepProps = {
  /** Малюнок етапу. Це прикраса: зміст передають підписи. */
  image: StaticImageData;
  /** Рукописна фраза. */
  caption: string;
  /** Номер і назва етапу. */
  label: string;
};

/** Етап роботи з малюнком попкорну. Це елемент списку: ставте його всередину `ol`. */
export function PopcornStep({ image, caption, label }: PopcornStepProps) {
  return (
    <li className="row-span-3 grid grid-rows-subgrid justify-items-center gap-3 text-center">
      <Image className="h-auto w-full max-w-art" src={image} alt="" />
      <p className="font-hand text-time font-bold text-ink">{caption}</p>
      <p className="font-mono text-body uppercase text-accent">{label}</p>
    </li>
  );
}
