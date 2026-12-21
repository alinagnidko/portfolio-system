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

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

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
      // The last tag says what kind of project it is.
      label: entry.tags.at(-1),
      // "UX/UI, designed solo" is the role and then who did it.
      role: entry.role.split(",")[0].trim(),
      credits: capitalize(entry.role.split(",").slice(1).join(",").trim()),
    }));
}

type Node = { name?: string; attributes?: { level?: number }; children?: unknown[] };

/** The slogan of a case: the first big heading in its text with nothing under it. */
function taglineOf(content: unknown) {
  const nodes = ((content as Node | null)?.children ?? []) as (Node | undefined)[];
  const isTitle = (node?: Node) => node?.name === "Heading" && node.attributes?.level === 2;
  const slogan = nodes.find((node, index) => isTitle(node) && (index === nodes.length - 1 || isTitle(nodes[index + 1])));
  return slogan?.children?.filter((child) => typeof child === "string").join("");
}

/** The cases for the /work page, with what is written on their tickets. */
export async function getLineup() {
  "use cache";
  const works = await getWorks();
  return Promise.all(
    works.map(async (work) => {
      const entry = await readWork(reader, work.slug, false);
      const tags = entry?.tags ?? [];
      // The last tag says what kind of project it is, the ones before it name the screens.
      const screens = tags.length > 1 ? tags.slice(0, -1) : tags;
      return {
        slug: work.slug,
        title: work.title,
        cover: entry?.wideCover ?? work.cover,
        coverAlt: work.coverAlt,
        role: entry?.role ?? "",
        screens: screens.join(" · "),
        format: tags.length > 1 ? tags.at(-1) : undefined,
        tagline: taglineOf(entry?.content),
      };
    }),
  );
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
