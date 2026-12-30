import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseFilm } from "../../../_work/CaseFilm";
import { Motion } from "../../../_motion/Motion";
import { readFilm } from "../../../_work/case-film-data";
import { SiteFilm } from "../../../_work/SiteFilm";
import { getPreviewWork } from "../../../_preview/preview";
import { getWork, getWorks, getWorkSlugs } from "../../../_work/work";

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
    <main className="screen-intro">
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

  // The cases that come after this one in the list, going round to the first.
  const works = await getWorks();
  const index = works.findIndex((item) => item.slug === slug);
  const after = [...works.slice(index + 1), ...works.slice(0, Math.max(index, 0))];
  // Every case shows all the other cases at the end. The one about this site has its own layout.
  const aboutSite = slug === "portfolio";
  const others = await Promise.all(
    after.map(async (item) => {
      const other = await getWork(item.slug);
      // The site itself has no palette in its text: its stub is the red of the curtains.
      const kit = other && item.slug !== "portfolio" ? readFilm(other.content, other.sizes).kit : undefined;
      const color = kit?.colors[0]?.value;
      return { slug: item.slug, title: item.title, color };
    }),
  );
  // The last tag says what kind of project it is, the ones before it name the screens.
  const screens = work.tags.length > 1 ? work.tags.slice(0, -1) : work.tags;

  const number = index >= 0 ? index + 1 : work.order;
  if (aboutSite) {
    return (
      <>
        <SiteFilm number={number} others={others} />
        <Motion />
      </>
    );
  }

  return (
    <>
      <CaseFilm
        number={number}
        title={work.title}
        role={work.role}
        screens={screens.join(" · ")}
        format={work.tags.length > 1 ? work.tags.at(-1) : undefined}
        cover={work.wideCover ?? work.cover ?? ""}
        coverAlt={work.coverAlt}
        content={work.content}
        sizes={work.sizes}
        others={others}
      />
      <Motion />
    </>
  );
}
