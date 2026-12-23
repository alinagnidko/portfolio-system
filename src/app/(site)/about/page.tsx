import type { Metadata } from "next";
import { AboutCredits } from "@/components/sections/AboutCredits";
import { AboutFilmography } from "@/components/sections/AboutFilmography";
import { AboutHero } from "@/components/sections/AboutHero";
import { AboutOffScreen } from "@/components/sections/AboutOffScreen";
import { AboutProcess } from "@/components/sections/AboutProcess";
import { AboutTicket } from "@/components/sections/AboutTicket";
import { Motion } from "../../_motion/Motion";

export const metadata: Metadata = {
  title: "About me — Alina Hnidko",
  description: "UI/UX designer based in Bulgaria, ready to relocate: behind the scenes, how I work, projects and contacts.",
};

export default function About() {
  return (
    <main>
      <AboutHero />
      <AboutOffScreen />
      <AboutProcess />
      <AboutFilmography />
      <AboutCredits />
      <AboutTicket />
      <Motion />
    </main>
  );
}
