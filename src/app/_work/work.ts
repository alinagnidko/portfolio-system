import { createReader } from "@keystatic/core/reader";
import Markdoc from "@markdoc/markdoc";
import keystaticConfig from "../../../keystatic.config";
import { pictureSize, type PictureSize } from "./picture-size";

// Reads the cases that Keystatic saves in src/content/work. The files are read on the server
// when the site is built, so a case saved in the admin shows up after the next deploy.
const reader = createReader(process.cwd(), keystaticConfig);

// How the nodes of the case text are named when they are shown (see CaseText.tsx).
const markdocConfig = {
  nodes: {
    heading: { render: "Heading", attributes: { level: { type: Number } } },
    paragraph: { render: "Paragraph" },
    list: { render: "List", attributes: { ordered: { type: Boolean } } },
    blockquote: { render: "Quote" },
    image: { render: "Picture", attributes: { src: { type: String }, alt: { type: String } } },
  },
};

/** Slugs of all cases that are not drafts. */
export async function getWorkSlugs() {
  "use cache";
  const entries = await reader.collections.work.all();
  return entries.filter((entry) => !entry.entry.draft).map((entry) => entry.slug);
}

/** The cases for the lists: not drafts, in the order set in the admin (1 goes first). */
export async function getWorks() {
  "use cache";
  const entries = await reader.collections.work.all();
  return entries
    .filter((entry) => !entry.entry.draft)
    .sort((a, b) => a.entry.order - b.entry.order)
    .map(({ slug, entry }) => ({
      slug,
      title: entry.title,
      description: entry.shortDescription,
      cover: entry.cover ?? "",
      coverAlt: entry.coverAlt,
      // What kind of product it is, for example "Mobile app · Student workspace".
      label: entry.tags.join(" · "),
    }));
}

type WorkReader = typeof reader;

/** The sizes of the pictures in the text, so that the page can lay them out. */
async function readSizes(node: unknown, sizes: Record<string, PictureSize> = {}) {
  const { name, attributes, children } = (node ?? {}) as { name?: string; attributes?: { src?: string }; children?: unknown[] };
  if (name === "Picture" && attributes?.src) {
    const size = await pictureSize(attributes.src);
    if (size) sizes[attributes.src] = size;
  }
  for (const child of children ?? []) await readSizes(child, sizes);
  return sizes;
}

/** Reads one case and turns its text into a tree of tags. `drafts` says if a draft may be shown. */
export async function readWork(source: WorkReader, slug: string, drafts: boolean) {
  const entry = await source.collections.work.read(slug);
  if (!entry || (entry.draft && !drafts)) return null;

  const { node } = await entry.caseText();
  // The text can go through the cache, so it is turned into plain JSON here.
  const content = JSON.parse(JSON.stringify(Markdoc.transform(node as never, markdocConfig))) as unknown;
  return { ...entry, caseText: undefined, content, sizes: await readSizes(content) };
}

/** One case with its text, or `null` if there is no such case or it is a draft. */
export async function getWork(slug: string) {
  "use cache";
  return readWork(reader, slug, false);
}
