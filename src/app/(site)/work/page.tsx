import type { Metadata } from "next";
import Image from "next/image";
import hall from "@/assets/projects/hall.jpg";
import { LineupCard } from "@/components/LineupCard";
import { Motion } from "../../_motion/Motion";
import { getLineup } from "../../_work/work";

export const metadata: Metadata = {
  title: "Now showing — Alina Hnidko",
  description: "UI/UX case studies: websites and apps designed from research to final screens.",
};

const numbers = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];

// The lamps on the side walls of the hall: two narrow strips of the same photo, fading into the page.
const sides = [
  { side: "left-0", picture: "-left-48", fade: "bg-linear-to-l" },
  { side: "right-0", picture: "-right-48", fade: "bg-linear-to-r" },
];

export default async function Projects() {
  const works = await getLineup();
  const count = `${numbers[works.length] ?? works.length} ${works.length === 1 ? "film" : "films"}`;

  return (
    // Cards lie askew before they appear: overflow-x-clip keeps their corners from widening the page.
    <main className="screen-intro relative overflow-x-clip pb-section">
      {sides.map(({ side, picture, fade }) => (
        <div className={`pointer-events-none absolute inset-y-0 max-h-hall w-44 overflow-hidden opacity-55 max-nav:hidden ${side}`} aria-hidden="true" key={side}>
          <Image className={`absolute -top-3 h-hall-photo w-hall-photo-wide max-w-none ${picture}`} src={hall} alt="" sizes="1830px" />
          <div className={`absolute inset-0 from-canvas to-transparent to-60% ${fade}`} />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-canvas from-40% to-transparent" />
        </div>
      ))}
      <section className="relative mx-auto flex w-full max-w-lineup flex-col gap-6 px-6 pt-6 pb-section nav:px-gutter" aria-labelledby="projects-title">
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="font-mono text-body uppercase tracking-label text-accent">Tonight’s lineup</p>
          <h1 className="font-serif text-marquee text-ink nav:text-title" id="projects-title">
            Now showing
          </h1>
          <p className="text-lead text-ink-muted">{count}. Pick your seat.</p>
        </div>
        <ul className="grid grid-cols-1 gap-8 phone:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-6">
          {works.map((work, index) => (
            <li className="flex" key={work.slug} data-frame={work.title} data-frame-href={`/work/${work.slug}`}>
              <LineupCard
                number={index + 1}
                title={work.title}
                tagline={work.tagline}
                role={work.role}
                screens={work.screens}
                format={work.format}
                cover={work.cover}
                coverAlt={work.coverAlt}
                href={`/work/${work.slug}`}
              />
            </li>
          ))}
        </ul>
      </section>
      <Motion />
    </main>
  );
}
