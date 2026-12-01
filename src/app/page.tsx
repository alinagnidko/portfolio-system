import { Header } from "./_home/Header";
import { Stage, StageStatus } from "./_home/Stage";
import { Valance } from "./_home/Valance";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section aria-label="Introduction">
          <Valance />
          <Stage>
            {/* Poster in a double gold frame */}
            <div className="w-full max-w-poster border border-accent p-2">
              <div className="flex min-h-poster-height flex-col items-center justify-center border-2 border-accent bg-surface px-3 py-8 text-center phone:px-6">
                <p className="font-mono text-body tracking-label text-accent">PRESENTS</p>
                <h1 className="mt-3 font-serif text-display text-ink">Alina Hnidko</h1>
                <p className="mt-4 font-serif text-lead text-accent" aria-hidden="true">
                  — • —
                </p>
                <p className="mt-3 max-w-tagline text-balance text-body text-ink nav:text-lead">
                  I design websites and apps for product and service teams, so people reach their
                  goal faster.
                </p>
                <p className="mt-4 text-balance font-mono text-caption text-ink-muted nav:text-body">
                  UI/UX &amp; interaction designer · Bulgaria
                </p>
              </div>
            </div>
            <StageStatus />
          </Stage>
        </section>
      </main>
    </>
  );
}
