import type { ReactNode } from "react";

export type FilmBandProps = {
  /** Кадри плівки. Від `breakpoint-nav` вони стоять у сітці з семи колонок, на вужчому екрані один під одним. */
  children: ReactNode;
};

/** Широка похила кіноплівка з отворами зверху й знизу. */
export function FilmBand({ children }: FilmBandProps) {
  return (
    // The band is wider than the page, so that its slanted ends are not seen.
    <div className="-mx-4 -rotate-1 bg-board px-4 py-4 nav:-rotate-2">
      <div className="film-perforations" aria-hidden="true" />
      <div className="grid gap-4 px-4 py-4 nav:grid-cols-7">{children}</div>
      <div className="film-perforations" aria-hidden="true" />
    </div>
  );
}
