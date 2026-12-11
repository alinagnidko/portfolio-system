import { ScheduleRow } from "@/components/ScheduleRow";
import { SectionTitle } from "@/components/SectionTitle";

const shows = [
  { time: "10:00", title: "Research", text: "Competitors, personas, user needs" },
  { time: "12:30", title: "User flows", text: "The shortest path to the user’s goal" },
  { time: "15:00", title: "Wireframes", text: "Structure first, in simple black and white" },
  { time: "17:30", title: "UI design", text: "UI kit and final screens" },
  { time: "20:00", title: "Adaptation", text: "Layouts for different devices" },
];

/** How I work: the design process, laid out as a cinema schedule. */
export function Showtimes() {
  return (
    <section className="anchor-section screen-block bg-stage py-section" id="showtimes" aria-labelledby="showtimes-title">
      <div className="mx-auto flex w-full max-w-content flex-col gap-6 px-6 nav:px-gutter">
        <SectionTitle id="showtimes-title">Showtimes · How I work</SectionTitle>
        {/* An ordered list: the times show the order of the steps. */}
        <ol>
          {shows.map((show) => (
            <ScheduleRow key={show.title} {...show} />
          ))}
        </ol>
      </div>
    </section>
  );
}
