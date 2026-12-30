import Image from "next/image";
import Link from "next/link";
import "./site.css";

// The case about this site. It has its own layout (after the Figma frame "Case · The portfolio"),
// so its texts live here and not in Keystatic. The pictures are screenshots of the live site.

const shots = "/images/work/portfolio";

const script = [
  { question: "What do you do?", answer: "I design websites and apps." },
  { question: "Who is it for?", answer: "Product and service teams." },
  { question: "Why does it matter?", answer: "So people reach their goal faster." },
  { question: "Who made it?", answer: "My idea and design. Claude Code wrote the code, I checked it." },
];

const rooms = [
  { name: "Now showing", note: "the good stuff: my projects", image: "now-showing", size: [1280, 1008], tone: "sf-red" },
  { name: "Showtimes", note: "how I work, hour by hour", image: "showtimes", size: [1100, 866], tone: "sf-gold" },
  { name: "Backstage", note: "psst... that’s me", image: "backstage", size: [1100, 866], tone: "sf-cream" },
  { name: "Box office", note: "say hi, get a ticket", image: "box-office", size: [1100, 866], tone: "sf-red" },
];

const credits = [
  ["Directed by", "Alina Hnidko"],
  ["UX / UI design", "Alina Hnidko"],
  ["Designed in", "Figma"],
  ["Vibe coded with", "Claude Code"],
  ["Premiered on", "Vercel"],
  ["Now casting", "a full-time UX/UI role"],
];

export type SiteFilmProps = {
  number: number;
  /** The other cases, for the stubs at the end. */
  others: { slug: string; title: string; color?: string }[];
};

export function SiteFilm({ number, others }: SiteFilmProps) {
  return (
    <article className="sf-case">
      {/* data-intro: once it is scrolled past, the header leaves and the film strip appears at the side */}
      <header className="sf-opening" data-intro id={`opening-${number}`} data-frame="Opening">
        <div className="sf-ticket">
          <div className="sf-main">
            <Image
              src={`${shots}/hero-wide.png`}
              alt="The first screen of the portfolio site: red curtains around the name Alina Hnidko"
              width={2160}
              height={885}
              sizes="(min-width: 64rem) 55rem, 100vw"
              priority
            />
            <p className="sf-admit">Admit one · a case story</p>
            <h1>One ticket to my portfolio.</h1>
            <p className="sf-made">Designed in Figma, built by vibe coding · desktop &amp; mobile</p>
          </div>
          <div className="sf-stub" aria-hidden="true">
            <p>№ {String(number).padStart(2, "0")}</p>
            <p className="sf-stubTitle">The site</p>
            <p>
              Row 1 · seat 1<br />
              showtime: today
            </p>
          </div>
        </div>
        <p className="sf-hint" aria-hidden="true">Tear along the story ↓</p>
      </header>

      <section className="sf-why screen-block"id={`why-${number}`} data-frame="Why a cinema" aria-labelledby="why-title">
        <h2 id="why-title">Why a cinema?</h2>
        <p>I don’t just know films, series and cartoons. I love them and rewatch them again and again. So my portfolio had to be a cinema.</p>
        <ul>
          <li>One more episode</li>
          <li>Popcorn required</li>
          <li>No spoilers</li>
        </ul>
      </section>

      <section className="sf-idea" id={`idea-${number}`} data-frame="The idea" aria-labelledby="idea-title">
        <h2 className="sf-label" id="idea-title">The idea</h2>
        <div className="sf-page">
          <p className="sf-slug">
            <span>INT. PORTFOLIO — FIRST VISIT</span>
            <span aria-hidden="true">1.</span>
          </p>
          <p className="sf-direction">The lights go down. A visitor has a few questions before the film starts.</p>
          <dl>
            {script.map(({ question, answer }) => (
              <div key={question}>
                <dt>Visitor</dt>
                <dd>{question}</dd>
                <dt>Alina</dt>
                <dd>
                  <mark>{answer}</mark>
                </dd>
              </div>
            ))}
          </dl>
          <p className="sf-cut">CUT TO: NOW SHOWING.</p>
        </div>
      </section>

      <section className="sf-speaks" id={`speaks-${number}`} data-frame="The language" aria-labelledby="speaks-title">
        <h2 id="speaks-title">My site speaks cinema.</h2>
        <p>so you don’t just scroll, you go to the movies</p>
        <ul>
          {rooms.map((room) => (
            <li key={room.name}>
              <div className={`sf-room ${room.tone}`}>
                <Image
                  src={`${shots}/${room.image}.png`}
                  alt={`The “${room.name}” part of the site`}
                  width={room.size[0]}
                  height={room.size[1]}
                  sizes="18rem"
                />
                <h3>{room.name}</h3>
                <p>{room.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sf-premiere" id={`premiere-${number}`} data-frame="Premiere" aria-label="Premiere">
        <div className="sf-show">
          <Image
            className="sf-big"
            src={`${shots}/hero-big.png`}
            alt="The home page of the site on a desktop screen"
            width={2160}
            height={1257}
            sizes="(min-width: 64rem) 57rem, 100vw"
          />
          <div className="sf-side">
            <h2 className="sf-label">Premiere</h2>
            <Image src={`${shots}/hero-mobile.png`} alt="The home page of the site on a phone" width={780} height={1688} sizes="10rem" />
            <Link href="/">Visit the live site →</Link>
          </div>
        </div>
      </section>

      <section className="sf-credits" id={`credits-${number}`} data-frame="End credits" aria-labelledby="end-credits-title">
        <h2 className="sf-label" id="end-credits-title">End credits</h2>
        <dl>
          {credits.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <nav className="sf-end" id={`next-${number}`} data-frame="Next shows" aria-label="Other cases">
        <p className="sf-theEnd">The end</p>
        <p>keep your stub for the next show</p>
        <ul>
          {others.map((other) => (
            <li key={other.slug}>
              {/* The color comes from the other case, so it cannot be a token of the site. */}
              <Link href={`/work/${other.slug}`} style={{ backgroundColor: other.color ?? "var(--color-curtain)" }}>
                <strong>{other.title}</strong>
                <span>Next show</span>
                <b aria-hidden="true">→</b>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
