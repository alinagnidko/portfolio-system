import { WorkGrid } from "../_work/WorkGrid";
import { getWorks } from "../_work/work";

// How many cases the home page shows; all of them are on the /work page.
const shown = 4;
const numbers = ["No", "One", "Two", "Three", "Four"];

/** Now showing: the latest cases. */
export async function NowShowing() {
  const works = (await getWorks()).slice(0, shown);
  if (works.length === 0) return null;
  const solo = works.every((work) => work.credits === "Designed solo") ? " · all designed solo" : "";
  const count = `${numbers[works.length]} ${works.length === 1 ? "feature" : "features"}${solo}`;

  return (
    // Cards lie askew before they appear: their corners are cut at the edge of the window, so the page does not scroll sideways.
    <section className="anchor-section screen-block overflow-x-clip py-section" id="now-showing" aria-labelledby="now-showing-title">
      <div className="mx-auto flex w-full max-w-lineup flex-col gap-8 px-6 nav:px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-display text-title font-bold uppercase text-ink" id="now-showing-title">
            Now showing
          </h2>
          <p className="font-mono text-body text-ink-muted">{count}</p>
        </div>
        <WorkGrid works={works} />
      </div>
    </section>
  );
}
