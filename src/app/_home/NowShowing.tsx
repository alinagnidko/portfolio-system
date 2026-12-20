import { Button } from "@/components/Button";
import { SectionTitle } from "@/components/SectionTitle";
import { WorkGrid } from "../_work/WorkGrid";
import { getWorks } from "../_work/work";

// How many cases the home page shows; all of them are on the /projects page.
const shown = 3;

/** Now showing: the latest cases, with a way to all of them. */
export async function NowShowing() {
  const works = (await getWorks()).slice(0, shown);
  if (works.length === 0) return null;

  return (
    <section className="anchor-section screen-block py-section" id="now-showing" aria-labelledby="now-showing-title">
      <div className="mx-auto flex w-full max-w-content flex-col items-center gap-8 px-6 nav:px-gutter">
        <SectionTitle id="now-showing-title" subtitle="Latest cases">
          Now showing
        </SectionTitle>
        <WorkGrid works={works} />
        <Button href="/projects" variant="secondary">
          All works
        </Button>
      </div>
    </section>
  );
}
