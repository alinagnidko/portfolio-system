import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseText } from "../../../_work/CaseText";
import { getPreviewWork } from "../../../_preview/preview";
import { getWork, getWorks, getWorkSlugs } from "../../../_work/work";

export async function generateStaticParams() {
  return (await getWorkSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const work = await getWork((await params).slug);
  if (!work) return {};

  const image = work.ogImage ?? work.cover;
  return {
    title: `${work.title} — Alina Hnidko`,
    description: work.shortDescription,
    openGraph: { title: work.title, description: work.shortDescription, images: image ? [image] : undefined },
  };
}

export default function WorkPage({ params }: PageProps<"/projects/[slug]">) {
  // The page frame is ready at build time, the case itself is read inside Suspense.
  return (
    <main className="pb-section">
      <Suspense fallback={null}>
        <Case params={params} />
      </Suspense>
    </main>
  );
}

async function Case({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  // In the preview mode the case is read fresh, drafts included; visitors get the built version.
  const work = (await getPreviewWork(slug)) ?? (await getWork(slug));
  if (!work) notFound();

  const facts = [
    { label: "Role", value: work.role },
    { label: "Year", value: String(work.year) },
    ...(work.dates ? [{ label: "Dates", value: work.dates }] : []),
  ];

  // The case after this one in the list; after the last one comes the first.
  const works = await getWorks();
  const next = works[(works.findIndex((item) => item.slug === slug) + 1) % works.length];

  return (
    <>
      <article className="mx-auto flex w-full max-w-content flex-col gap-8 px-6 py-section nav:px-gutter">
        <Link className="w-fit rounded-control font-sans text-body text-ink-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" href="/projects">
          ← All works
        </Link>

        <header className="flex flex-col items-center gap-4 text-center">
          {work.tags.length > 0 && (
            <ul className="flex flex-wrap justify-center gap-2" aria-label="Tags">
              {work.tags.map((tag) => (
                <li key={tag} className="rounded-control border border-line px-3 py-1 font-mono text-caption uppercase tracking-label text-accent">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <h1 className="text-balance font-display text-display font-bold uppercase text-ink">{work.title}</h1>
          <p className="font-serif text-lead text-ink-muted">{work.shortDescription}</p>
          <dl className="flex flex-wrap justify-center gap-y-3 border-y border-divider py-3">
            {facts.map((fact) => (
              <div key={fact.label} className="px-6">
                <dt className="font-mono text-caption uppercase tracking-label text-ink-muted">{fact.label}</dt>
                <dd className="font-sans text-copy text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        {work.cover && (
          <div className="mx-auto flex w-full max-w-4xl flex-col gap-3 border-2 border-accent bg-surface p-3">
            <div className="film-sprockets text-accent" aria-hidden="true" />
            <Image className="h-auto w-full" src={work.cover} alt={work.coverAlt} width={808} height={632} sizes="(min-width: 1024px) 896px, 100vw" priority />
            <div className="film-sprockets text-accent" aria-hidden="true" />
          </div>
        )}

        <div className="mx-auto w-full max-w-5xl">
          <CaseText content={work.content} sizes={work.sizes} />
        </div>

        {next && next.slug !== slug && (
          <nav className="mx-auto w-full max-w-5xl border-t border-divider pt-8" aria-label="Next case">
            <Link className="group flex flex-col items-center gap-2 rounded-control text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" href={`/projects/${next.slug}`}>
              <span className="font-mono text-caption uppercase tracking-label text-accent">Next screening</span>
              <span className="font-serif text-ticket text-ink transition-colors group-hover:text-accent">{next.title} →</span>
              <span className="font-sans text-body text-ink-muted">{next.description}</span>
            </Link>
          </nav>
        )}
      </article>
    </>
  );
}
