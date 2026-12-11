import Image from "next/image";
import { resume } from "@/app/_home/contacts";
import photo from "@/assets/about/photo.jpg";
import rocket from "@/assets/about/rocket.svg";
import { FilmBand } from "@/components/FilmBand";
import { FilmFrame } from "@/components/FilmFrame";
import { PinnedNote } from "@/components/PinnedNote";
import { Punchline } from "@/components/Punchline";
import { TicketButton } from "@/components/TicketButton";

/**
 * First screen of "About me": a film strip with the name, the photo and the pitch. `data-intro`
 * lets the header hand over to the side film strip once this block is scrolled past.
 */
export function AboutHero() {
  return (
    <section className="overflow-hidden bg-surface py-section short:py-2 nav:flex nav:min-h-below-header nav:flex-col nav:justify-center" aria-labelledby="about-title" data-intro>
      <FilmBand>
        <FilmFrame label="SCENE 1">
          <p className="font-mono text-body tracking-label text-accent">UI/UX DESIGNER</p>
          <h1 className="font-serif text-name text-ink" id="about-title">
            Alina Hnidko
          </h1>
          <span className="h-1 w-1/4 bg-accent" aria-hidden="true" />
          <Punchline before="To" struck="infinity" replacement="usability" after="and beyond!" image={rocket} />
        </FilmFrame>

        {/* The frame keeps its ratio, and the note sits on the picture itself, so it stays on the seat */}
        <div className="relative aspect-film-photo w-full self-center overflow-hidden rounded-control nav:col-span-3">
          <div className="absolute inset-x-0 -top-1/4">
            <Image
              className="h-auto w-full"
              src={photo}
              alt="Alina Hnidko in a red cinema seat with a bucket of popcorn"
              sizes="(min-width: 64rem) 45vw, 100vw"
              preload
            />
            <div className="absolute top-7/20 right-1/20">
              <PinnedNote text="saved for" accent="your team" />
            </div>
          </div>
        </div>

        <FilmFrame label="SCENE 2">
          <p className="font-serif text-heading text-ink">
            I know films by heart. Now I design screens, frame by frame.
          </p>
          <TicketButton tag="PDF" href={resume} download>
            Get my résumé
          </TicketButton>
          <p className="font-mono text-body text-ink">
            <span className="text-success" aria-hidden="true">
              ●{" "}
            </span>
            open to full-time roles
            <br />
            Bulgaria · ready to relocate
          </p>
        </FilmFrame>
      </FilmBand>
    </section>
  );
}
