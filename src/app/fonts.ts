import { Caveat, IBM_Plex_Mono, Manrope, Oswald, Playfair_Display } from "next/font/google";

// `subsets` sets what is loaded in advance. The site is in English; other letters, Cyrillic
// included, are still downloaded when a page has them.
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-plex-mono",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

/** Classes that define the font variables. Used by the site layout and by Storybook. */
export const fontVariables = [manrope, playfair, oswald, plexMono, caveat]
  .map((font) => font.variable)
  .join(" ");
