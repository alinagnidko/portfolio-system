import { RouteMap } from "@/app/_motion/RouteMap";
import castle from "@/assets/about/badge-castle.svg";
import cup from "@/assets/about/badge-cup.svg";
import letter from "@/assets/about/badge-letter.svg";
import { ClapperCard } from "@/components/ClapperCard";
import { SectionTitle } from "@/components/SectionTitle";
import { TravelTicket } from "@/components/TravelTicket";

const scenes = [
  { scene: "SCENE 1 · TAKE 1", title: "Accio, letter!", image: letter, caption: "still waiting for my Hogwarts letter", tilt: "steep" },
  { scene: "SCENE 2 · ON LOCATION", title: "Nevermore", size: "lg", image: castle, caption: "Romania. I’ve been there!", tilt: "left" },
  { scene: "SCENE 3 · FLASHBACK", title: "Based on a true story", size: "sm", image: cup, caption: "coffee orders taught me what people need", tilt: "right" },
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
    <section id="off-screen" className="anchor-section screen-block py-8 wide:py-0" aria-labelledby="off-screen-title">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 short:gap-8 nav:px-gutter wide:min-h-215 wide:gap-0 wide:px-0 wide:pt-8.5 frame-fill">
        <SectionTitle id="off-screen-title" subtitle="behind the scenes of me" size="scene">
          Off screen
        </SectionTitle>
        {/* Room above the cards: their open sticks tilt upwards */}
        <div className="grid w-full gap-8 pt-6 nav:grid-cols-3 wide:max-w-scenes wide:gap-16 wide:pt-14 wide:*:relative wide:[&>:nth-child(1)]:-left-2.5 wide:[&>:nth-child(2)]:-top-4.5 wide:[&>:nth-child(2)]:left-1.5 wide:[&>:nth-child(3)]:-top-1.5 wide:[&>:nth-child(3)]:-left-2">
          {scenes.map((scene) => (
            <ClapperCard key={scene.title} {...scene} />
          ))}
        </div>
        {/* On wide screens the note shares a band with the route, above the tickets */}
        <div className="relative flex w-full flex-col gap-4 nav:pt-8 wide:mt-3.25 wide:pt-13">
          <p className="font-hand text-ticket font-bold text-ink short:text-heading nav:text-heading nav:absolute nav:top-0 nav:left-0 wide:left-27.5 wide:text-continued">
            to be continued...
          </p>
          {/* The dotted route with a paper plane: the tickets leave room for the plane on the right */}
          <RouteMap className="absolute inset-x-0 top-0 hidden h-auto w-full nav:block" />
          <ul className="relative grid gap-6 px-3 phone:grid-cols-2 nav:mx-auto nav:mt-3 nav:w-5/6 nav:grid-cols-4 nav:gap-8 wide:w-full wide:max-w-trips wide:-left-2.5 wide:gap-12.75 wide:px-0 wide:[&>:nth-child(even)]:-top-1 wide:[&>:nth-child(n+3)]:-left-2.5">
            {trips.map((trip) => (
              <TravelTicket key={trip.place} {...trip} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
