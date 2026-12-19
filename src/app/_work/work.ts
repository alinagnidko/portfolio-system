import { createReader } from "@keystatic/core/reader";
import Markdoc from "@markdoc/markdoc";
import keystaticConfig from "../../../keystatic.config";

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

/** One case with its text, or `null` if there is no such case or it is a draft. */
export async function getWork(slug: string) {
  "use cache";
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;

  const { node } = await entry.caseText();
  // The text goes through the cache as plain JSON, so it is turned into a tree of tags here.
  const content = JSON.parse(JSON.stringify(Markdoc.transform(node as never, markdocConfig))) as unknown;
  return { ...entry, caseText: undefined, content };
}
