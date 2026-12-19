import type { Metadata } from "next";
import { WorkGrid } from "../../_work/WorkGrid";
import { getWorks } from "../../_work/work";

export const metadata: Metadata = {
  title: "Work — Alina Hnidko",
  description: "UI/UX case studies: websites and apps designed from research to final screens.",
};

export default async function Work() {
  const works = await getWorks();

  return (
    <main className="pb-section">
      <section className="mx-auto flex w-full max-w-content flex-col gap-8 px-6 py-section nav:px-gutter" aria-labelledby="work-title">
        <div className="flex flex-col gap-2">
          <h1 className="font-display text-title font-bold uppercase text-ink" id="work-title">
            Work
          </h1>
          <p className="font-serif text-lead text-ink-muted">Cases from research to final screens.</p>
        </div>
        <WorkGrid works={works} />
      </section>
    </main>
  );
}
