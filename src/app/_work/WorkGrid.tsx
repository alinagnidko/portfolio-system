import { WorkCard } from "@/components/WorkCard";
import type { getWorks } from "./work";

/** A grid of case cards. Each card leads to the page of its case. */
export function WorkGrid({ works }: { works: Awaited<ReturnType<typeof getWorks>> }) {
  return (
    <ul className="grid grid-cols-1 gap-6 phone:grid-cols-2 lg:grid-cols-3">
      {works.map((work) => (
        <li key={work.slug} className="flex">
          <WorkCard
            href={`/projects/${work.slug}`}
            title={work.title}
            label={work.label}
            description={work.description}
            cover={work.cover}
            coverAlt={work.coverAlt}
          />
        </li>
      ))}
    </ul>
  );
}
