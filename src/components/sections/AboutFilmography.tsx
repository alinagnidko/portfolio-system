import dental from "@/assets/posters/dental.png";
import studyspace from "@/assets/posters/studyspace.png";
import toolshare from "@/assets/posters/toolshare.png";
import { FilmPoster } from "@/components/FilmPoster";
import { SectionTitle } from "@/components/SectionTitle";

// The posters are not links yet: the case pages do not exist.
const films = [
  { kind: "WEBSITE REDESIGN", title: "Ali’s Premium Dental Care", text: "Dental clinic website", tone: "curtain", photo: dental },
  { kind: "WEB PLATFORM", title: "ToolShare", text: "Peer-to-peer tool rental", tone: "gold", photo: toolshare },
  { kind: "MOBILE APP", title: "StudySpace", text: "A space for students", tone: "indigo", photo: studyspace },
] as const;

/** The three projects, drawn as film posters. */
export function AboutFilmography() {
  return (
    <section id="filmography" className="anchor-section screen-block py-8" aria-labelledby="filmography-title">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 short:gap-3 nav:px-gutter">
        <SectionTitle id="filmography-title">Filmography</SectionTitle>
        <ul className="grid w-full gap-8 nav:grid-cols-3">
          {films.map((film) => (
            <FilmPoster key={film.title} {...film} credit="A study project by Alina Hnidko" note="designed solo" />
          ))}
        </ul>
      </div>
    </section>
  );
}
