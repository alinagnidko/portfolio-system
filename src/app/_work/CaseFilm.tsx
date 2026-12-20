import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import beam from "@/assets/case/beam.svg";
import edge from "@/assets/case/edge.svg";
import room from "@/assets/case/room.jpg";
import hall from "@/assets/projects/hall.jpg";
import { CaseText } from "./CaseText";
import { readFilm, type Film } from "./case-film-data";
import "./case.css";
import { PathStrip } from "./PathStrip";
import { PlayOnView } from "./PlayOnView";
import type { PictureSize } from "./picture-size";

export type CaseFilmProps = {
  number: number;
  title: string;
  role: string;
  screens: string;
  format?: string;
  cover: string;
  coverAlt: string;
  content: unknown;
  sizes: Record<string, PictureSize>;
  /** The other cases, for the tickets at the end. */
  others: { slug: string; title: string; description: string; color?: string }[];
};

/** Dark or cream, whichever is read better on the color. */
function inkOn(color: string) {
  const [red, green, blue] = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
  return red * 0.299 + green * 0.587 + blue * 0.114 > 140 ? "var(--color-canvas)" : "var(--color-ink)";
}

function Opening({ props, film }: { props: CaseFilmProps; film: Film }) {
  const details = [
    ["Role", props.role],
    ["Screens", props.screens],
    ["Format", props.format],
  ].filter(([, value]) => value);

  return (
    <header className="cf-opening" data-intro id={`opening-${props.number}`} data-frame="Opening">
      {(["left", "right"] as const).map((side) => (
        <div className={`cf-side ${side === "left" ? "cf-sideLeft" : "cf-sideRight"}`} aria-hidden="true" key={side}>
          <Image src={hall} alt="" sizes="1830px" />
        </div>
      ))}
      <div className="cf-hero">
        <div className="cf-screen">
          <div className="cf-curve">
            <Image src={props.cover} alt={props.coverAlt} fill sizes="(min-width: 64rem) 82vw, 100vw" priority />
          </div>
          <Image className="cf-edge" src={edge} alt="" />
        </div>
        <div className="cf-intro">
          <p className="cf-eyebrow">Now showing · a UX/UI case study by Alina Hnidko</p>
          <h1 className="cf-srOnly">{props.title}</h1>
          <p className="cf-tagline">{film.tagline ?? props.title}</p>
        </div>
        <div className="cf-ticket">
          <dl>
            {details.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p aria-hidden="true">
            <strong>Admit one</strong>
            <span>№ {String(props.number).padStart(2, "0")}</span>
          </p>
        </div>
        <p className="cf-scrollHint" aria-hidden="true">Scroll to start the film ↓</p>
      </div>
    </header>
  );
}

function Lights({ problem, number }: { problem: NonNullable<Film["problem"]>; number: number }) {
  return (
    <section className="cf-lights" id={`lights-${number}`} data-frame="Lights">
      <h2 className="cf-act">Act I · the problem</h2>
      <div className="cf-spot" aria-hidden="true">
        <p>Lights</p>
      </div>
      <p className="cf-lead">{problem.lead}</p>
      <ol className="cf-problems">
        {problem.items.map((item, index) => (
          <li key={item.label}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.label}</h3>
            <p>{item.text}.</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function DressingRoom({ persona, number }: { persona: NonNullable<Film["persona"]>; number: number }) {
  const [age, job, ...about] = persona.about;

  return (
    <section className="cf-dressing" id={`dressing-${number}`} data-frame="Dressing room">
      <Image className="cf-room" src={room} alt="" sizes="100vw" />
      <header>
        <p>The dressing room</p>
        <h2>{persona.title.toLowerCase()}</h2>
      </header>
      <div className="cf-mirror">
        <Image src={persona.photo.src} alt={persona.photo.alt} fill sizes="(min-width: 64rem) 30vw, 90vw" />
        <p>{persona.name} ★</p>
      </div>
      {persona.notes.slice(0, 2).map((note, index) => (
        <div className={index === 0 ? "cf-noteGoals" : "cf-noteNeeds"} key={note.title}>
          <h3>{note.title}</h3>
          <ul>
            {note.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
      {persona.quote && <blockquote className="cf-quote">{persona.quote}</blockquote>}
      <div className="cf-cast">
        <p>Cast · age {age}</p>
        <strong>{job}</strong>
        <span>{about.join(", ")}</span>
      </div>
    </section>
  );
}

function Camera({ number }: { number: number }) {
  return (
    <PlayOnView className="cf-camera" id={`camera-${number}`} frame="Camera">
      <span className="cf-rec" aria-hidden="true">REC</span>
      <span className="cf-time" aria-hidden="true">00:02:14</span>
      <h2 className="cf-act">Act II · the process</h2>
      <p className="cf-cameraWord" aria-hidden="true">Camera</p>
      <p className="cf-settings" aria-hidden="true">
        <span>ISO 800</span>
        <span>f/2.8</span>
        <span>1/50</span>
        <span>24 FPS</span>
        <span>AF · locked</span>
      </p>
    </PlayOnView>
  );
}

function Sketch({ sketch, number }: { sketch: NonNullable<Film["sketch"]>; number: number }) {
  return (
    <section className="cf-sketch" id={`sketch-${number}`} data-frame="Sketch">
      <h2 className="cf-title">{sketch.title}</h2>
      <div className="cf-halves">
        {sketch.pictures.map((picture) => (
          <figure key={picture.src}>
            <div className="cf-panel">
              {/* A close up of the top left corner, so that the words can be read */}
              <Image src={picture.src} alt={picture.alt} width={picture.size?.width ?? 1440} height={picture.size?.height ?? 1800} sizes="(min-width: 64rem) 70vw, 160vw" />
            </div>
            <figcaption>{picture.alt.replace(":", " ·")}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Kit({ kit, name, number }: { kit: NonNullable<Film["kit"]>; name: string; number: number }) {
  const value = (color: string) => kit.colors.find((item) => item.name.toLowerCase() === color)?.value;
  const main = value("main") ?? kit.colors[0].value;
  const fonts = [
    { term: "Starring", font: kit.heading, use: "for headings" },
    { term: "With", font: kit.text, use: "for text" },
  ].filter((item) => item.font);

  return (
    <section className="cf-kit" id={`kit-${number}`} data-frame="UI kit">
      <p className="cf-kitLabel">{kit.title}</p>
      <h2>Costumes and props</h2>
      {/* The colors come from the case itself, so they cannot be tokens of the site. */}
      <ul className="cf-swatches">
        {kit.colors.map((color, index) => (
          <li key={color.name} style={{ backgroundColor: color.value, color: inkOn(color.value) }}>
            <span>Admit one · {color.name}</span>
            <strong>{color.value}</strong>
            <span>
              {name} · seat {String(index + 1).padStart(2, "0")}
            </span>
          </li>
        ))}
      </ul>
      {fonts.length > 0 && (
        <div className="cf-fonts">
          <p style={{ color: value("dark") ?? main }} aria-hidden="true">Aa</p>
          {fonts.map((item) => (
            <dl key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.font}</dd>
              <dd>{item.use}</dd>
            </dl>
          ))}
        </div>
      )}
      {/* Samples of the buttons of the product, not buttons of this site */}
      <p className="cf-samples" style={{ "--sample": main, "--sample-ink": inkOn(main) } as CSSProperties}>
        {kit.buttons.map((button) => (
          <span key={button}>{button}</span>
        ))}
      </p>
    </section>
  );
}

function Action({ number }: { number: number }) {
  const cells = [
    ["Scene", "III"],
    ["Take", "1"],
    ["Roll", "Premiere"],
  ];

  return (
    <PlayOnView className="cf-action" id={`action-${number}`} frame="Action!" decorative>
      <div className="cf-clapper">
        <span className="cf-stick" />
        <div className="cf-board">
          <p>Action!</p>
          <dl>
            {cells.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </PlayOnView>
  );
}

function Premiere({ film, props }: { film: Film; props: CaseFilmProps }) {
  // A wide screenshot of the product, or else the cover of the case.
  const shot = [film.sketch?.pictures[1], film.path?.screens[0]].find((picture) => (picture?.size?.width ?? 0) >= 1000);

  return (
    <section className="cf-premiere" id={`premiere-${props.number}`} data-frame="Premiere">
      <Image className="cf-hall" src={hall} alt="" sizes="130vw" />
      <Image className="cf-beam" src={beam} alt="" />
      <div className="cf-bigScreen">
        <Image src={shot?.src ?? props.cover} alt={shot?.alt ?? props.coverAlt} fill sizes="(min-width: 64rem) 70vw, 100vw" />
      </div>
      <h2>Now on the big screen</h2>
    </section>
  );
}

/** The page of a case, told as a film. */
export function CaseFilm(props: CaseFilmProps) {
  const film = readFilm(props.content, props.sizes);

  return (
    <article className="cf-case">
      <Opening props={props} film={film} />
      {film.problem && <Lights problem={film.problem} number={props.number} />}
      {film.persona && <DressingRoom persona={film.persona} number={props.number} />}
      {film.path && (
        <>
          <Camera number={props.number} />
          <section className="cf-path" id={`path-${props.number}`} data-frame="The path">
            <h2 className="cf-title">{film.path.title}</h2>
            <PathStrip screens={film.path.screens} />
          </section>
        </>
      )}
      {film.sketch && <Sketch sketch={film.sketch} number={props.number} />}
      {film.rest.length > 0 && (
        <div className="mx-auto w-full max-w-5xl px-6 py-section">
          <CaseText content={{ children: film.rest }} sizes={props.sizes} />
        </div>
      )}
      {film.kit && <Kit kit={film.kit} name={props.title.split(" ").slice(0, 2).join(" ")} number={props.number} />}
      <Action number={props.number} />
      <Premiere film={film} props={props} />
      {props.others.length > 0 && (
        <nav className="cf-credits" aria-label="Other cases" id={`next-${props.number}`} data-frame="Next shows">
          <p>Stay for the post-credits scene</p>
          <ul>
            {props.others.map((other, index) => (
              <li key={other.slug}>
                <Link href={`/work/${other.slug}`}>
                  <span>
                    <small>Admit one · {index === 0 ? "next show" : "late show"}</small>
                    <strong>{other.title}</strong>
                    <span>{other.description}</span>
                  </span>
                  <span
                    style={{ backgroundColor: other.color ?? "var(--color-accent)", color: other.color ? inkOn(other.color) : "var(--color-canvas)" }}
                    aria-hidden="true"
                  >
                    <small>Showtime</small>
                    <b>Now →</b>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </article>
  );
}
