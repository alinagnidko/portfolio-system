import { WorkCard } from "@/components/WorkCard";
import type { getWorks } from "./work";

/** A grid of case cards. Each card leads to the page of its case. */
export function WorkGrid({ works }: { works: Awaited<ReturnType<typeof getWorks>> }) {
  return (
    <ul className="grid w-full grid-cols-1 gap-8 phone:grid-cols-2 lg:grid-cols-4 lg:gap-4 xl:gap-6">
      {works.map((work) => (
        <li key={work.slug} className="flex">
          <WorkCard
            href={`/work/${work.slug}`}
            title={work.title}
            label={work.label}
            genre={work.description}
            role={work.role}
            credits={work.credits}
            cover={work.cover}
            coverAlt={work.coverAlt}
          />
        </li>
      ))}
    </ul>
  );
}
