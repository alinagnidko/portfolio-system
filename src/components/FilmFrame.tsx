import type { ReactNode } from "react";

export type FilmFrameProps = {
  /** Мітка кадру зверху. */
  label: string;
  /** Вміст кадру. */
  children: ReactNode;
};

/** Кадр широкої кіноплівки: темна плашка з міткою. Ставте його всередину `FilmBand`. */
export function FilmFrame({ label, children }: FilmFrameProps) {
  return (
    <div className="flex flex-col items-start justify-center gap-3 rounded-control bg-surface p-6 nav:col-span-2">
      <p className="font-mono text-caption tracking-label text-accent">{label}</p>
      {children}
    </div>
  );
}
