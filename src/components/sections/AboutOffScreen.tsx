import Image from "next/image";
import castle from "@/assets/about/badge-castle.svg";
import cup from "@/assets/about/badge-cup.svg";
import letter from "@/assets/about/badge-letter.svg";
import route from "@/assets/about/route.svg";
import { ClapperCard } from "@/components/ClapperCard";
import { SectionTitle } from "@/components/SectionTitle";
import { TravelTicket } from "@/components/TravelTicket";

const scenes = [
  { scene: "SCENE 1 · TAKE 1", title: "Accio, letter!", image: letter, caption: "still waiting for my Hogwarts letter", tilt: "right" },
  { scene: "SCENE 2 · ON LOCATION", title: "Nevermore", image: castle, caption: "Romania. I’ve been there!", tilt: "left" },
  { scene: "SCENE 3 · FLASHBACK", title: "Based on a true story", image: cup, caption: "coffee orders taught me what people need", tilt: "right" },
] as const;

const trips = [
  { place: "Paris", note: "2027", tilt: "right" },
  { place: "London", note: "Harry Potter studio tour", tilt: "left" },
  { place: "Disneyland", note: "Paris and Shanghai", tilt: "right" },
  { place: "Studio Ghibli", note: "a dream stop", tilt: "left" },
] as const;

/** Behind the scenes: three facts as clapperboards and the places still to visit. */
export function AboutOffScreen() {
  return (
    <section id="off-screen" className="anchor-section screen-block py-8" aria-labelledby="off-screen-title">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 short:gap-3 nav:px-gutter">
        <SectionTitle id="off-screen-title" subtitle="behind the scenes of me">
          Off screen
        </SectionTitle>
        {/* Room above the cards: their open sticks tilt upwards */}
        <div className="grid w-full gap-8 pt-3 nav:grid-cols-3">
          {scenes.map((scene) => (
            <ClapperCard key={scene.title} {...scene} />
          ))}
        </div>
        <div className="flex w-full flex-col gap-4 short:gap-2">
          <p className="font-hand text-ticket font-bold text-ink short:text-heading">to be continued...</p>
          <div className="relative">
            {/* The dotted route with a paper plane runs behind the tickets */}
            <Image className="absolute inset-x-0 -top-8 hidden h-auto w-full nav:block" src={route} alt="" />
            <ul className="relative grid gap-6 px-3 phone:grid-cols-2 nav:grid-cols-4 nav:gap-8">
              {trips.map((trip) => (
                <TravelTicket key={trip.place} {...trip} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
