import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseText } from "../../../_work/CaseText";
import { getPreviewWork } from "../../../_preview/preview";
import { getWork, getWorkSlugs } from "../../../_work/work";

export async function generateStaticParams() {
  return (await getWorkSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const work = await getWork((await params).slug);
  if (!work) return {};

  const image = work.ogImage ?? work.cover;
  return {
    title: `${work.title} — Alina Hnidko`,
    description: work.shortDescription,
    openGraph: { title: work.title, description: work.shortDescription, images: image ? [image] : undefined },
  };
}

export default function WorkPage({ params }: PageProps<"/work/[slug]">) {
  // The page frame is ready at build time, the case itself is read inside Suspense.
  return (
    <main className="pb-section">
      <Suspense fallback={null}>
        <Case params={params} />
      </Suspense>
    </main>
  );
}

async function Case({ params }: { params: PageProps<"/work/[slug]">["params"] }) {
  const { slug } = await params;
  // In the preview mode the case is read fresh, drafts included; visitors get the built version.
  const work = (await getPreviewWork(slug)) ?? (await getWork(slug));
  if (!work) notFound();

  const facts = [
    { label: "Role", value: work.role },
    { label: "Year", value: String(work.year) },
    ...(work.dates ? [{ label: "Dates", value: work.dates }] : []),
  ];

  return (
    <>
      <article className="mx-auto flex w-full max-w-content flex-col gap-8 px-6 py-section nav:px-gutter">
        <Link className="w-fit rounded-control font-sans text-body text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" href="/work">
          ← All works
        </Link>

        <header className="flex flex-col gap-4">
          <h1 className="font-display text-display font-bold uppercase text-ink">{work.title}</h1>
          <p className="font-serif text-lead text-ink-muted">{work.shortDescription}</p>
          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-sans text-caption uppercase text-ink-muted">{fact.label}</dt>
                <dd className="font-sans text-copy text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {work.tags.length > 0 && (
            <ul className="flex flex-wrap gap-2" aria-label="Tags">
              {work.tags.map((tag) => (
                <li key={tag} className="rounded-control border border-line px-3 py-1 font-sans text-caption text-ink-muted">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>

        {work.cover && (
          <Image
            className="h-auto w-full rounded-card border border-line"
            src={work.cover}
            alt={work.coverAlt}
            width={0}
            height={0}
            sizes="(min-width: 1024px) 960px, 100vw"
            priority
          />
        )}

        <div className="mx-auto w-full max-w-3xl">
          <CaseText content={work.content} />
        </div>
      </article>
    </>
  );
}
