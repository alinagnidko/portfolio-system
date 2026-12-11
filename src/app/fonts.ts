import { Caveat, IBM_Plex_Mono, Manrope, Oswald, Playfair_Display } from "next/font/google";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
});

const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  variable: "--font-oswald",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "cyrillic"],
  weight: "400",
  variable: "--font-plex-mono",
});

const caveat = Caveat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-caveat",
});

/** Classes that define the font variables. Used by the site layout and by Storybook. */
export const fontVariables = [manrope, playfair, oswald, plexMono, caveat]
  .map((font) => font.variable)
  .join(" ");
